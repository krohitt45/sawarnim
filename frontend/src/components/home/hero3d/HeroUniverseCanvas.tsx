import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  TECH_UNIVERSE_NODES,
  type TechId,
} from './techUniverseData';
import {
  buildCentralCore,
  buildDedicatedExperience,
  buildUniverseNodeObject,
  type Animated3DModule,
} from './tech3DScenes';

interface ProjectedLabel {
  id: TechId;
  x: number;
  y: number;
  visible: boolean;
}

interface HeroUniverseCanvasProps {
  selectedTech: TechId | null;
  hoveredTech: TechId | null;
  onSelectTech: (id: TechId) => void;
  onHoverTech: (id: TechId | null) => void;
  prefersReducedMotion: boolean | null;
}

export function HeroUniverseCanvas({
  selectedTech,
  hoveredTech,
  onSelectTech,
  onHoverTech,
  prefersReducedMotion,
}: HeroUniverseCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<TechId | null>(selectedTech);
  const hoveredRef = useRef<TechId | null>(hoveredTech);
  const onSelectRef = useRef(onSelectTech);
  const onHoverRef = useRef(onHoverTech);

  const [webglError, setWebglError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);

  selectedRef.current = selectedTech;
  hoveredRef.current = hoveredTech;
  onSelectRef.current = onSelectTech;
  onHoverRef.current = onHoverTech;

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

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const isSmallScreen = width < 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    const defaultCameraZ = isSmallScreen ? 9.4 : 7.8;
    camera.position.set(0, 0, defaultCameraZ);

    // Ambient & futuristic colored lighting
    const ambient = new THREE.AmbientLight(0x93c5fd, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3.4, 18);
    cyanLight.position.set(-4, 3, 4);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x7c3aed, 3.2, 18);
    violetLight.position.set(4, -3, 3);
    scene.add(violetLight);

    // Universe root group (receives subtle parallax)
    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    // Background particle field
    const particleCount = isSmallScreen ? 90 : 180;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    universeGroup.add(particles);

    // Central AI/STEM Core
    const centralCore = buildCentralCore();
    universeGroup.add(centralCore.group);

    // 7 Interactive Technology Objects + Connection Paths + Pulse Particles
    interface NodeRuntime {
      id: TechId;
      group: THREE.Group;
      basePos: THREE.Vector3;
      line: THREE.Line;
      pulse: THREE.Mesh;
      currentScale: number;
    }

    const nodeRuntimes: NodeRuntime[] = [];
    const hitTargets: THREE.Object3D[] = [];

    TECH_UNIVERSE_NODES.forEach((cfg) => {
      const obj = buildUniverseNodeObject(cfg.id, cfg.accentHex, cfg.emissiveHex);
      const basePos = new THREE.Vector3(...cfg.position);
      obj.position.copy(basePos);
      universeGroup.add(obj);

      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          hitTargets.push(child);
        }
      });

      // Glowing connection path to central core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        basePos.clone(),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: cfg.accentHex,
        transparent: true,
        opacity: 0.36,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      universeGroup.add(line);

      // Traveling signal pulse along path
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 8, 8),
        new THREE.MeshBasicMaterial({ color: cfg.accentHex })
      );
      universeGroup.add(pulse);

      nodeRuntimes.push({
        id: cfg.id,
        group: obj,
        basePos,
        line,
        pulse,
        currentScale: 1,
      });
    });

    // Dedicated 3D Experience container (shown when a tech object is clicked)
    const experienceHolder = new THREE.Group();
    experienceHolder.scale.setScalar(0.001);
    experienceHolder.visible = false;
    scene.add(experienceHolder);

    let activeExperienceId: TechId | null = null;
    let activeExperienceModule: Animated3DModule | null = null;
    let experienceScale = 0.001;

    // Pointer & Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    const pointerNdc = new THREE.Vector2(-99, -99);
    let pointerDownPos = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      pointerNdc.set(nx, ny);

      if (selectedRef.current) {
        renderer.domElement.style.cursor = 'default';
        if (hoveredRef.current !== null) onHoverRef.current(null);
        return;
      }

      raycaster.setFromCamera(pointerNdc, camera);
      const intersects = raycaster.intersectObjects(hitTargets, false);
      const hitId = (intersects[0]?.object?.userData?.techId as TechId | undefined) ?? null;

      renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
      if (hoveredRef.current !== hitId) {
        onHoverRef.current(hitId);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (selectedRef.current) return;
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 10) return;

      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const intersects = raycaster.intersectObjects(hitTargets, false);
      const hitId = intersects[0]?.object?.userData?.techId as TechId | undefined;
      if (hitId) {
        onSelectRef.current(hitId);
      }
    };

    const handlePointerLeave = () => {
      pointer.set(0, 0);
      pointerNdc.set(-99, -99);
      renderer.domElement.style.cursor = 'default';
      if (hoveredRef.current !== null) onHoverRef.current(null);
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    // ResizeObserver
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

    // Animation loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let labelTick = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const sel = selectedRef.current;
      const hov = hoveredRef.current;
      const motionMult = prefersReducedMotion ? 0.15 : 1;

      // Sync dedicated 3D experience lifecycle
      if (sel !== activeExperienceId) {
        if (activeExperienceModule) {
          experienceHolder.remove(activeExperienceModule.group);
          activeExperienceModule = null;
        }
        activeExperienceId = sel;
        if (sel) {
          activeExperienceModule = buildDedicatedExperience(sel);
          experienceHolder.add(activeExperienceModule.group);
          experienceHolder.visible = true;
          experienceScale = 0.15;
        }
      }

      // Smooth camera zoom & parallax
      const targetCamZ = sel ? (isSmallScreen ? 6.4 : 5.15) : defaultCameraZ;
      const targetCamX = sel ? 0 : pointer.x * 0.42 * motionMult;
      const targetCamY = sel ? 0.12 : pointer.y * 0.28 * motionMult;

      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.08);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.07);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.07);
      camera.lookAt(0, 0, 0);

      // Animated lighting
      cyanLight.position.x = -4 + Math.sin(elapsed * 0.7) * 0.8;
      violetLight.position.y = -3 + Math.cos(elapsed * 0.6) * 0.8;

      // Particles drift
      particles.rotation.y = elapsed * 0.03 * motionMult;

      // Central core transition (recedes into background when a tech is selected)
      centralCore.update(elapsed * motionMult, delta);
      const coreTargetScale = sel ? 0.36 : 1;
      const coreTargetZ = sel ? -3.4 : 0;
      centralCore.group.scale.lerp(
        tempVec.set(coreTargetScale, coreTargetScale, coreTargetScale),
        0.09
      );
      centralCore.group.position.z = THREE.MathUtils.lerp(
        centralCore.group.position.z,
        coreTargetZ,
        0.09
      );

      // 7 Tech nodes transitions
      nodeRuntimes.forEach((node, idx) => {
        const isSelected = sel === node.id;
        const isHovered = !sel && hov === node.id;

        const floatY = Math.sin(elapsed * 1.45 + idx * 0.9) * 0.12 * motionMult;
        const floatX = Math.cos(elapsed * 1.1 + idx * 1.3) * 0.06 * motionMult;

        let targetX = node.basePos.x + floatX;
        let targetY = node.basePos.y + floatY;
        let targetZ = node.basePos.z;
        let targetScale = isHovered ? 1.26 : 1;

        if (sel) {
          if (isSelected) {
            targetX = 0;
            targetY = 0;
            targetZ = 1.6;
            targetScale = 0.05; // smoothly hands off to expanded 3D scene
          } else {
            targetX = node.basePos.x * 1.35;
            targetY = node.basePos.y * 1.35;
            targetZ = -4.2;
            targetScale = 0.32;
          }
        }

        node.group.position.x = THREE.MathUtils.lerp(node.group.position.x, targetX, 0.1);
        node.group.position.y = THREE.MathUtils.lerp(node.group.position.y, targetY, 0.1);
        node.group.position.z = THREE.MathUtils.lerp(node.group.position.z, targetZ, 0.1);

        node.currentScale = THREE.MathUtils.lerp(node.currentScale, targetScale, 0.12);
        node.group.scale.setScalar(node.currentScale);

        node.group.rotation.y += (isHovered ? 0.025 : 0.008) * motionMult;
        node.group.rotation.x = Math.sin(elapsed * 0.9 + idx) * 0.14 * motionMult;

        // Update connection line & pulse visibility
        const lineMat = node.line.material as THREE.LineBasicMaterial;
        lineMat.opacity = THREE.MathUtils.lerp(
          lineMat.opacity,
          sel ? 0.06 : isHovered ? 0.85 : 0.34,
          0.1
        );
        node.pulse.visible = !sel;
        if (!sel) {
          const t = (elapsed * 0.45 + idx * 0.17) % 1;
          node.pulse.position.lerpVectors(centralCore.group.position, node.group.position, t);
        }
      });

      // Dedicated 3D experience scale & update
      if (sel && activeExperienceModule) {
        experienceScale = THREE.MathUtils.lerp(experienceScale, 1, 0.1);
        experienceHolder.scale.setScalar(experienceScale);
        experienceHolder.rotation.y = THREE.MathUtils.lerp(
          experienceHolder.rotation.y,
          pointer.x * 0.25 * motionMult,
          0.08
        );
        experienceHolder.rotation.x = THREE.MathUtils.lerp(
          experienceHolder.rotation.x,
          -pointer.y * 0.15 * motionMult,
          0.08
        );
        activeExperienceModule.update(elapsed * motionMult, delta);
      } else if (experienceHolder.visible) {
        experienceScale = THREE.MathUtils.lerp(experienceScale, 0.001, 0.16);
        experienceHolder.scale.setScalar(experienceScale);
        if (experienceScale < 0.02) {
          experienceHolder.visible = false;
        }
      }

      renderer.render(scene, camera);

      // Update projected 2D HTML labels every 2 frames when in universe mode
      labelTick++;
      if (labelTick % 2 === 0) {
        if (sel) {
          setLabels((prev) => (prev.length ? [] : prev));
        } else {
          const cw = container.clientWidth || width;
          const ch = container.clientHeight || height;
          const nextLabels: ProjectedLabel[] = nodeRuntimes.map((n) => {
            tempVec.copy(n.group.position);
            tempVec.y -= 0.62;
            tempVec.project(camera);
            return {
              id: n.id,
              x: (tempVec.x * 0.5 + 0.5) * cw,
              y: (-tempVec.y * 0.5 + 0.5) * ch,
              visible: tempVec.z < 1,
            };
          });
          setLabels(nextLabels);
        }
      }
    };

    setIsReady(true);
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  if (webglError) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#0A1E5E]/70 p-6 text-center text-white backdrop-blur-md">
        <p className="text-sm font-semibold text-[#67E8F9]">Interactive STEM Technologies</p>
        <p className="mt-1 text-xs text-blue-100/80">
          Select any technology below to explore its curriculum.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {TECH_UNIVERSE_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectTech(node.id)}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              {node.shortLabel}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#22D3EE] border-t-transparent" />
        </div>
      )}

      {/* Three.js WebGL Mount */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Projected Interactive Labels in Universe Mode */}
      {!selectedTech &&
        labels.map((lbl) => {
          const cfg = TECH_UNIVERSE_NODES.find((t) => t.id === lbl.id);
          if (!cfg || !lbl.visible) return null;
          const isHov = hoveredTech === lbl.id;
          return (
            <button
              key={lbl.id}
              type="button"
              onClick={() => onSelectTech(lbl.id)}
              onMouseEnter={() => onHoverTech(lbl.id)}
              onMouseLeave={() => onHoverTech(null)}
              style={{
                left: `${lbl.x}px`,
                top: `${lbl.y}px`,
                borderColor: isHov ? cfg.color : 'rgba(255,255,255,0.22)',
                boxShadow: isHov ? `0 0 18px ${cfg.color}88` : undefined,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border bg-[#071645]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md transition-transform duration-200 hover:scale-110"
            >
              <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                style={{ backgroundColor: cfg.color }}
              />
              {cfg.shortLabel}
            </button>
          );
        })}
    </div>
  );
}
