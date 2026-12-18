import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroRobotCanvasProps {
  prefersReducedMotion: boolean | null;
}

export function HeroRobotCanvas({ prefersReducedMotion }: HeroRobotCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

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

    // Studio Futuristic Lighting (Violet, Cyan, Blue, White Rim)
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

    // Materials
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

    // Root Robot Assembly
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // --- HEAD GROUP ---
    const headGroup = new THREE.Group();
    headGroup.position.y = 0.55;
    robotRoot.add(headGroup);

    // Outer Sleek Helmet Shell
    const helmetGeo = new THREE.SphereGeometry(0.92, 36, 36);
    helmetGeo.scale(1.04, 0.94, 1.08);
    const helmet = new THREE.Mesh(helmetGeo, ceramicWhite);
    headGroup.add(helmet);

    // Top Crest Accent
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 1.25), darkTitanium);
    crest.position.set(0, 0.82, -0.05);
    headGroup.add(crest);

    const crestLine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.1), violetGlow);
    crestLine.position.set(0, 0.94, -0.05);
    headGroup.add(crestLine);

    // Glossy Dark Visor Shield
    const visorGeo = new THREE.SphereGeometry(0.84, 32, 24, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.28, Math.PI * 0.42);
    visorGeo.scale(1.05, 0.92, 1.12);
    const visor = new THREE.Mesh(visorGeo, darkTitanium);
    visor.rotation.y = Math.PI / 2;
    visor.position.z = 0.07;
    headGroup.add(visor);

    // Glowing Cyan Cyber Eyes (Inside Visor)
    const eyeGeo = new THREE.CapsuleGeometry(0.075, 0.14, 8, 16);
    const leftEye = new THREE.Mesh(eyeGeo, cyanGlow);
    leftEye.rotation.z = Math.PI / 2;
    leftEye.position.set(-0.3, 0.04, 0.93);

    const rightEye = new THREE.Mesh(eyeGeo, cyanGlow);
    rightEye.rotation.z = Math.PI / 2;
    rightEye.position.set(0.3, 0.04, 0.93);
    headGroup.add(leftEye, rightEye);

    // Side Ear Pods / Sensors
    [-1, 1].forEach((side) => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.18, 24), brushedSilver);
      pod.rotation.z = Math.PI / 2;
      pod.position.set(side * 0.98, 0, 0);
      headGroup.add(pod);

      const podRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 12, 32), cyanGlow);
      podRing.rotation.y = Math.PI / 2;
      podRing.position.set(side * 1.07, 0, 0);
      headGroup.add(podRing);

      // Sleek Antenna
      const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.42, 10), brushedSilver);
      antStem.position.set(side * 1.04, 0.32, -0.05);
      antStem.rotation.z = -side * 0.18;
      headGroup.add(antStem);

      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), violetGlow);
      antTip.position.set(side * 1.08, 0.53, -0.05);
      headGroup.add(antTip);
    });

    // --- NECK & UPPER TORSO ---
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

    // Glowing Chest Core Reactor
    const chestHousing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 14, 36), darkTitanium);
    chestHousing.position.set(0, -0.88, 0.68);
    robotRoot.add(chestHousing);

    const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), cyanGlow);
    chestCore.position.set(0, -0.88, 0.66);
    robotRoot.add(chestCore);

    // --- FUTURISTIC ORBITAL RINGS AROUND ROBOT ---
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

    // Orbiting Tech Satellites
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

    // Subtle Star/Particle Dust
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

    // Mouse Parallax
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);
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

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mult = prefersReducedMotion ? 0.15 : 1;

      // Floating robot hover (extra slow & graceful)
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

      // Subtle curious head tilt
      headGroup.rotation.y = Math.sin(t * 0.3) * 0.1 * mult + pointer.x * 0.15 * mult;
      headGroup.rotation.z = Math.sin(t * 0.25) * 0.035 * mult;

      // Eye blink & core pulse
      const blinkWave = Math.sin(t * 0.55);
      const eyeScaleY = blinkWave > 0.97 ? 0.15 : 1;
      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, eyeScaleY, 0.25);
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, eyeScaleY, 0.25);

      const corePulse = 1 + Math.sin(t * 1.2) * 0.08;
      chestCore.scale.setScalar(corePulse);

      // Rings & orbiters (extra slow rotation)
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
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#7C3AED] to-[#06B6D4] opacity-75 blur-2xl" />
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full select-none" />;
}
