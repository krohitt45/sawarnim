import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import * as THREE from 'three';
import { Mic, MicOff, Send, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { askSwarnimRobot } from '../../../lib/robotGeminiChat';

interface HeroRobotCanvasProps {
  prefersReducedMotion: boolean | null;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const FIRST_GREETING =
  'Welcome to Swarnim Tech. How can I help you? You can ask me anything about Swarnim Tech.';

const QUICK_PROMPTS = [
  'Programs for Class 8?',
  'Robotics & AI?',
  'How to book a demo?',
  'School Robotics Labs?',
];

function pickFemaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const highQualityFemale =
    /aria online|jenny online|neerja|natural.*female|google uk english female|google us english|microsoft zira|microsoft heera|samantha|victoria|karen/i;
  const fallbackFemale = /female|aria|jenny|zira|susan|hazel|eva|linda|catherine/i;
  return (
    voices.find((v) => /en/i.test(v.lang) && highQualityFemale.test(v.name)) ??
    voices.find((v) => /en/i.test(v.lang) && fallbackFemale.test(v.name)) ??
    voices.find((v) => fallbackFemale.test(v.name)) ??
    voices.find((v) => /en/i.test(v.lang))
  );
}

export function HeroRobotCanvas({ prefersReducedMotion }: HeroRobotCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const chestBtnRef = useRef<HTMLButtonElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [liveCaption, setLiveCaption] = useState<string>(FIRST_GREETING);
  const [chatOpen, setChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', text: FIRST_GREETING },
  ]);

  const isSpeakingRef = useRef(true);
  const isMutedRef = useRef(false);
  const hasSpokenOnceRef = useRef(false);
  const hasWelcomedRef = useRef(false);
  const conversationActiveRef = useRef(true);
  const speechIdRef = useRef(0);
  const speakDelayTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const startListeningRef = useRef<() => void>(() => {});

  isSpeakingRef.current = isSpeaking;
  isMutedRef.current = isMuted;

  const speakText = useCallback((text: string) => {
    if (isMutedRef.current) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const currentSpeechId = ++speechIdRef.current;
    if (speakDelayTimerRef.current !== null) {
      window.clearTimeout(speakDelayTimerRef.current);
      speakDelayTimerRef.current = null;
    }

    const startUtterance = () => {
      if (isMutedRef.current || currentSpeechId !== speechIdRef.current) return;
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const cleanText = text.replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        // Native rate=1 & pitch=1 avoid vocoder vibration/stuttering on Windows/Chrome
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        const preferred = pickFemaleVoice(window.speechSynthesis.getVoices());
        if (preferred) utterance.voice = preferred;

        utterance.onstart = () => {
          if (currentSpeechId !== speechIdRef.current) return;
          hasSpokenOnceRef.current = true;
          hasWelcomedRef.current = true;
          if (!isMutedRef.current) setIsSpeaking(true);
        };
        utterance.onend = () => {
          if (currentSpeechId !== speechIdRef.current) return;
          setIsSpeaking(false);
          // Automatically re-enter continuous listening mode after robot finishes speaking
          if (conversationActiveRef.current && !isMutedRef.current) {
            window.setTimeout(() => {
              if (conversationActiveRef.current && !isMutedRef.current) {
                startListeningRef.current();
              }
            }, 220);
          }
        };
        utterance.onerror = () => {
          if (currentSpeechId !== speechIdRef.current) return;
          setIsSpeaking(false);
        };

        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
      }
    };

    const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (wasBusy) {
      window.speechSynthesis.cancel();
      // Chrome drops new utterances if speak() is called in the exact same tick as cancel()
      speakDelayTimerRef.current = window.setTimeout(startUtterance, 80);
    } else {
      startUtterance();
    }
  }, []);

  const toggleSpeak = useCallback(() => {
    if (!isMutedRef.current && (isSpeakingRef.current || conversationActiveRef.current || window.speechSynthesis?.speaking)) {
      // Close both speaking & continuous listening mode
      isMutedRef.current = true;
      conversationActiveRef.current = false;
      speechIdRef.current += 1;
      setIsMuted(true);
      setIsSpeaking(false);
      setIsListening(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    // Re-open voice & continuous listening mode
    isMutedRef.current = false;
    conversationActiveRef.current = true;
    setIsMuted(false);
    if (hasWelcomedRef.current) {
      // Already welcomed earlier — go directly to listening mode without repeating welcome
      startListeningRef.current();
    } else {
      speakText(FIRST_GREETING);
    }
  }, [speakText]);

  const handleSendQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed || isThinking) return;

      // Stop any ongoing greeting while fetching the new answer
      speechIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);

      setInputValue('');
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      ]);
      setIsThinking(true);

      const { answer } = await askSwarnimRobot(trimmed);
      setLiveCaption(answer);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: answer },
      ]);
      setIsThinking(false);

      if (!isMutedRef.current) {
        speakText(answer);
      }
    },
    [isThinking, speakText]
  );

  const startListening = useCallback(() => {
    if (isMutedRef.current || !conversationActiveRef.current) return;
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: ((e: { error?: string }) => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: ((e: { error?: string }) => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      setChatOpen(true);
      setLiveCaption('Voice mic is not supported in this browser — type your question in chat.');
      return;
    }

    // Stop any current speech before opening mic
    speechIdRef.current += 1;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      let gotResult = false;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();
        gotResult = true;
        setIsListening(false);
        if (transcript) {
          setLiveCaption(`You: "${transcript}"`);
          void handleSendQuestion(transcript);
        }
      };
      recognition.onerror = (ev) => {
        setIsListening(false);
        // If user stayed silent (no-speech) and conversation is still active, keep listening
        if (ev?.error === 'no-speech' && conversationActiveRef.current && !isMutedRef.current) {
          window.setTimeout(() => startListeningRef.current(), 250);
        }
      };
      recognition.onend = () => {
        setIsListening(false);
        // If mic ended without a result (e.g. silence timeout) while still in conversation, re-arm mic
        if (
          !gotResult &&
          conversationActiveRef.current &&
          !isMutedRef.current &&
          !isSpeakingRef.current
        ) {
          window.setTimeout(() => startListeningRef.current(), 300);
        }
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      setLiveCaption('Listening... Ask anything about Swarnim Tech');
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }, [handleSendQuestion]);

  startListeningRef.current = startListening;

  const toggleVoiceInput = useCallback(() => {
    if (isListening || conversationActiveRef.current) {
      // Clicking while listening pauses listening; chest icon also closes everything
      conversationActiveRef.current = false;
      setIsListening(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      return;
    }

    isMutedRef.current = false;
    setIsMuted(false);
    conversationActiveRef.current = true;
    startListening();
  }, [isListening, startListening]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSendQuestion(inputValue);
  };

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isThinking, chatOpen]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.getVoices();
    const onVoicesChanged = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged);

    // Speak welcome greeting automatically after robot entrance; unlock on first user interaction if blocked
    const startTimer = window.setTimeout(() => {
      if (!isMutedRef.current) speakText(FIRST_GREETING);
    }, 1800);

    const unlockAudio = () => {
      if (!isMutedRef.current && !hasSpokenOnceRef.current && !window.speechSynthesis.speaking) {
        speakText(FIRST_GREETING);
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    return () => {
      window.clearTimeout(startTimer);
      if (speakDelayTimerRef.current !== null) window.clearTimeout(speakDelayTimerRef.current);
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged);
      window.speechSynthesis.cancel();
    };
  }, [speakText]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;
    const isSmall = width < 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, isSmall ? 6.4 : 5.4);

    // Studio Futuristic Lighting
    const ambient = new THREE.AmbientLight(0xc4b5fd, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, 4.5, 16);
    cyanRim.position.set(-3.5, 1.8, 3.2);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0xa855f7, 4.5, 16);
    violetRim.position.set(3.5, -1.5, 3.0);
    scene.add(violetRim);

    const blueBack = new THREE.PointLight(0x3b82f6, 3.5, 14);
    blueBack.position.set(0, 2.5, -3.5);
    scene.add(blueBack);

    const ceramicWhite = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.35,
      roughness: 0.18,
    });
    const darkTitanium = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.25,
    });
    const brushedSilver = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const cyanGlow = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.8,
      roughness: 0.15,
    });
    const violetGlow = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });

    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    const headGroup = new THREE.Group();
    headGroup.position.y = 0.55;
    robotRoot.add(headGroup);

    const helmetGeo = new THREE.SphereGeometry(0.92, 36, 36);
    helmetGeo.scale(1.04, 0.94, 1.08);
    const helmet = new THREE.Mesh(helmetGeo, ceramicWhite);
    headGroup.add(helmet);

    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 1.25), darkTitanium);
    crest.position.set(0, 0.82, -0.05);
    headGroup.add(crest);

    const crestLine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.1), violetGlow);
    crestLine.position.set(0, 0.94, -0.05);
    headGroup.add(crestLine);

    const visorGeo = new THREE.SphereGeometry(
      0.84,
      32,
      24,
      -Math.PI * 0.36,
      Math.PI * 0.72,
      Math.PI * 0.28,
      Math.PI * 0.42
    );
    visorGeo.scale(1.05, 0.92, 1.12);
    const visor = new THREE.Mesh(visorGeo, darkTitanium);
    visor.rotation.y = Math.PI / 2;
    visor.position.z = 0.07;
    headGroup.add(visor);

    const eyeGeo = new THREE.CapsuleGeometry(0.075, 0.14, 8, 16);
    const leftEye = new THREE.Mesh(eyeGeo, cyanGlow);
    leftEye.rotation.z = Math.PI / 2;
    leftEye.position.set(-0.3, 0.12, 0.94);

    const rightEye = new THREE.Mesh(eyeGeo, cyanGlow);
    rightEye.rotation.z = Math.PI / 2;
    rightEye.position.set(0.3, 0.12, 0.94);
    headGroup.add(leftEye, rightEye);

    // --- SCULPTED 3D MOUTH WITH WIDE SKY-BLUE STRIP ---
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, -0.24, 0.93);
    headGroup.add(mouthGroup);

    const mouthInnerGlow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.028, 0.17, 8, 16),
      cyanGlow
    );
    mouthInnerGlow.rotation.z = Math.PI / 2;
    mouthInnerGlow.position.z = 0.025;
    mouthGroup.add(mouthInnerGlow);

    const lipMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.55,
      roughness: 0.18,
    });

    const upperLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.022, 14, 32, Math.PI * 0.44),
      lipMat
    );
    upperLip.rotation.z = Math.PI * 0.28;
    upperLip.position.set(0, -0.175, 0.045);

    const lowerLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.024, 14, 32, Math.PI * 0.44),
      lipMat
    );
    lowerLip.rotation.z = Math.PI * 1.28;
    lowerLip.position.set(0, 0.165, 0.045);

    mouthGroup.add(upperLip, lowerLip);

    [-1, 1].forEach((side) => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.18, 24), brushedSilver);
      pod.rotation.z = Math.PI / 2;
      pod.position.set(side * 0.98, 0, 0);
      headGroup.add(pod);

      const podRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 12, 32), cyanGlow);
      podRing.rotation.y = Math.PI / 2;
      podRing.position.set(side * 1.07, 0, 0);
      headGroup.add(podRing);

      const antStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.035, 0.42, 10),
        brushedSilver
      );
      antStem.position.set(side * 1.04, 0.32, -0.05);
      antStem.rotation.z = -side * 0.18;
      headGroup.add(antStem);

      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), violetGlow);
      antTip.position.set(side * 1.08, 0.53, -0.05);
      headGroup.add(antTip);
    });

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.42, 20), darkTitanium);
    neck.position.y = -0.38;
    robotRoot.add(neck);

    const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.028, 12, 36), cyanGlow);
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = -0.36;
    robotRoot.add(neckRing);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.62, 0.95, 28), ceramicWhite);
    torso.scale.set(1.25, 1, 0.78);
    torso.position.y = -0.95;
    robotRoot.add(torso);

    const chestHousing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 14, 36), darkTitanium);
    chestHousing.position.set(0, -0.88, 0.68);
    robotRoot.add(chestHousing);

    const chestCoreMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.8,
      roughness: 0.15,
    });
    const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), chestCoreMat);
    chestCore.position.set(0, -0.88, 0.66);
    robotRoot.add(chestCore);

    const chestHit = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    chestHit.position.set(0, -0.88, 0.68);
    chestHit.userData.isSpeechButton = true;
    robotRoot.add(chestHit);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.018, 14, 96),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
    );
    ring1.rotation.set(1.15, 0.3, 0);
    robotRoot.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.015, 14, 96),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.6 })
    );
    ring2.rotation.set(-0.95, -0.4, 0);
    robotRoot.add(ring2);

    const orbiters: { mesh: THREE.Mesh; radius: number; speed: number; offset: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.08, 0),
        i % 2 === 0 ? cyanGlow : violetGlow
      );
      orbiters.push({
        mesh: orb,
        radius: 1.85 + (i % 2) * 0.25,
        speed: 0.7 + i * 0.15,
        offset: (i * Math.PI) / 2,
      });
      robotRoot.add(orb);
    }

    const particleCount = isSmall ? 60 : 120;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.035, transparent: true, opacity: 0.55 })
    );
    scene.add(particles);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    const pointer = { x: 0, y: 0 };
    let isChestHovered = false;
    let downPos = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.x = nx;
      pointer.y = ny;
      pointerNdc.set(nx, ny);

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(chestHit, false);
      isChestHovered = hits.length > 0;
      renderer.domElement.style.cursor = isChestHovered ? 'pointer' : 'default';
    };
    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 10) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      if (raycaster.intersectObject(chestHit, false).length > 0) {
        toggleSpeak();
      }
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
      isChestHovered = false;
      renderer.domElement.style.cursor = 'default';
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    const chestWorldPos = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mult = prefersReducedMotion ? 0.15 : 1;
      const speaking = isSpeakingRef.current;

      robotRoot.position.y = Math.sin(t * 0.42) * 0.09 * mult;
      robotRoot.rotation.y = THREE.MathUtils.lerp(
        robotRoot.rotation.y,
        pointer.x * 0.28 * mult + Math.sin(t * 0.22) * 0.07 * mult,
        0.035
      );
      robotRoot.rotation.x = THREE.MathUtils.lerp(
        robotRoot.rotation.x,
        -pointer.y * 0.12 * mult,
        0.035
      );

      headGroup.rotation.y = Math.sin(t * 0.3) * 0.1 * mult + pointer.x * 0.15 * mult;
      headGroup.rotation.z =
        Math.sin(t * (speaking ? 2.2 : 0.25)) * (speaking ? 0.06 : 0.035) * mult;

      const blinkWave = Math.sin(t * 0.55);
      const eyeScaleY = blinkWave > 0.97 ? 0.15 : 1;
      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, eyeScaleY, 0.25);
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, eyeScaleY, 0.25);

      const hoverScale = isChestHovered ? 1.15 : 1;
      const corePulse =
        (1 + Math.sin(t * (speaking ? 4.5 : 1.2)) * (speaking ? 0.14 : 0.08)) * hoverScale;
      chestCore.scale.setScalar(corePulse);
      chestHousing.scale.setScalar(THREE.MathUtils.lerp(chestHousing.scale.x, hoverScale, 0.2));
      chestCoreMat.emissive.setHex(speaking ? 0x10b981 : 0x06b6d4);
      chestCoreMat.emissiveIntensity = speaking ? 2.4 : isChestHovered ? 2.1 : 1.4;

      const speechWave = speaking
        ? 0.012 + Math.abs(Math.sin(t * 10.5)) * 0.045 + Math.abs(Math.sin(t * 16)) * 0.018
        : 0;
      upperLip.position.y = THREE.MathUtils.lerp(upperLip.position.y, -0.175 + speechWave * 0.32, 0.35);
      lowerLip.position.y = THREE.MathUtils.lerp(lowerLip.position.y, 0.165 - speechWave * 1.15, 0.35);
      mouthInnerGlow.scale.x = THREE.MathUtils.lerp(
        mouthInnerGlow.scale.x,
        speaking ? 1.05 + speechWave * 14 : 0.65,
        0.35
      );

      ring1.rotation.z = t * 0.12 * mult;
      ring2.rotation.z = -t * 0.1 * mult;

      orbiters.forEach((o, idx) => {
        const a = t * o.speed * 0.28 * mult + o.offset;
        o.mesh.position.set(
          Math.cos(a) * o.radius,
          Math.sin(a * 1.1 + idx) * 0.46,
          Math.sin(a) * o.radius
        );
        o.mesh.rotation.y = t * 0.3 + idx;
      });

      particles.rotation.y = t * 0.03 * mult;

      renderer.render(scene, camera);

      // Update speaker icon overlay position directly via DOM ref (zero React re-renders)
      if (chestBtnRef.current) {
        chestCore.getWorldPosition(chestWorldPos);
        chestWorldPos.project(camera);
        const cw = container.clientWidth || width;
        const ch = container.clientHeight || height;
        const x = (chestWorldPos.x * 0.5 + 0.5) * cw;
        const y = (-chestWorldPos.y * 0.5 + 0.5) * ch;
        chestBtnRef.current.style.left = `${x}px`;
        chestBtnRef.current.style.top = `${y}px`;
        chestBtnRef.current.style.opacity = chestWorldPos.z < 1 ? '1' : '0';
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, toggleSpeak]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#7C3AED] to-[#06B6D4] opacity-75 blur-2xl" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      <div ref={mountRef} className="h-full w-full" />

      {/* Speaker Sign Directly Over Chest Circle Button */}
      <button
        ref={chestBtnRef}
        type="button"
        onClick={toggleSpeak}
        aria-label={!isMuted ? 'Mute robot voice' : 'Unmute robot voice'}
        title={!isMuted ? 'Click to mute robot' : 'Click to hear robot speak'}
        style={{ left: '50%', top: '65%', opacity: 0 }}
        className="absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#06204A] transition-transform duration-200 hover:scale-110"
      >
        {!isMuted ? (
          <Volume2 className="h-4 w-4 animate-pulse text-[#06204A]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#06204A]/85" aria-hidden="true" />
        )}
      </button>

      {/* Live Voice Status / Caption + Direct Voice Mic & Chat Controls */}
      {!chatOpen && (
        <div className="pointer-events-none absolute inset-x-2 bottom-1 z-20 flex flex-col items-end gap-2">
          {(isListening || isThinking) && (
            <div className="pointer-events-auto max-w-xs rounded-2xl border border-[#22D3EE]/35 bg-[#060E2E]/90 px-3.5 py-2 text-[11px] text-[#E0F2FE] shadow-lg backdrop-blur-md">
              {isListening ? '🎙️ Listening... Speak now' : '✨ Thinking...'}
              {liveCaption && !isListening && (
                <p className="mt-0.5 line-clamp-2 text-[10px] text-[#94A3B8]">{liveCaption}</p>
              )}
            </div>
          )}

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-md transition hover:scale-105 ${
                isListening
                  ? 'border-[#F43F5E] bg-[#F43F5E]/25 text-white animate-pulse'
                  : 'border-[#A855F7]/50 bg-[#071645]/85 text-[#E9D5FF] hover:border-[#C084FC] hover:bg-[#1E1052]'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-3.5 w-3.5 text-[#FDA4AF]" aria-hidden="true" />
                  <span>Listening...</span>
                </>
              ) : (
                <>
                  <Mic className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  <span>Talk to Robot</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Gemini RAG AI Chatbot Drawer */}
      {chatOpen && (
        <div className="absolute inset-x-2 bottom-1 z-30 flex max-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#060E2E]/92 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:left-auto sm:right-2 sm:w-[360px]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wide text-white">
                Swarnim Tech AI Assistant
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleSpeak}
                aria-label={!isMuted ? 'Mute voice' : 'Unmute voice'}
                className="cursor-pointer rounded-full p-1 text-[#94A3B8] transition hover:bg-white/10 hover:text-white"
              >
                {!isMuted ? <Volume2 className="h-3.5 w-3.5 text-[#22D3EE]" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat"
                className="cursor-pointer rounded-full p-1 text-[#94A3B8] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={chatScrollRef} className="flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#2563EB] px-3 py-2 text-white'
                    : 'mr-auto max-w-[90%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3 py-2 text-[#E2E8F0]'
                }
              >
                {msg.text}
              </div>
            ))}
            {isThinking && (
              <div className="mr-auto inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 text-[11px] text-[#67E8F9]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]" />
                Thinking...
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void handleSendQuestion(q)}
                className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-[#BAE6FD] transition hover:border-[#22D3EE] hover:bg-white/10"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 p-2.5">
            <button
              type="button"
              onClick={toggleVoiceInput}
              aria-label={isListening ? 'Stop listening' : 'Speak question'}
              title={isListening ? 'Listening...' : 'Speak your question'}
              className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                isListening
                  ? 'border-[#F43F5E] bg-[#F43F5E]/25 text-[#FDA4AF] animate-pulse'
                  : 'border-white/15 bg-white/[0.06] text-[#C084FC] hover:border-[#C084FC] hover:bg-white/10'
              }`}
            >
              {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={isListening ? 'Listening... speak now' : 'Ask anything about Swarnim Tech...'}
              className="flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white placeholder-[#94A3B8] outline-none focus:border-[#22D3EE]"
            />
            <button
              type="submit"
              disabled={isThinking || !inputValue.trim()}
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white transition hover:brightness-110 disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
