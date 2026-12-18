import * as THREE from 'three';
import type { TechId } from './techUniverseData';

export interface Animated3DModule {
  group: THREE.Group;
  update: (elapsed: number, delta: number) => void;
}

function createCodeTexture(
  title: string,
  lines: { text: string; color: string }[],
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07122E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top bar
    ctx.fillStyle = '#0F214D';
    ctx.fillRect(0, 0, canvas.width, 38);

    // Traffic dots
    ['#F43F5E', '#F59E0B', '#10B981'].forEach((dotColor, idx) => {
      ctx.fillStyle = dotColor;
      ctx.beginPath();
      ctx.arc(22 + idx * 18, 19, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(title, 86, 24);

    // Accent border
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

    // Code lines
    ctx.font = '18px monospace';
    lines.forEach((line, idx) => {
      ctx.fillStyle = '#475569';
      ctx.fillText(String(idx + 1).padStart(2, '0'), 18, 72 + idx * 32);
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 54, 72 + idx * 32);
    });
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function buildCentralCore(): Animated3DModule {
  const group = new THREE.Group();

  // Inner glowing energy sphere
  const coreGeo = new THREE.SphereGeometry(0.62, 32, 32);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.35,
    roughness: 0.15,
    metalness: 0.3,
  });
  const coreSphere = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreSphere);

  // Outer faceted wireframe icosahedron
  const shellGeo = new THREE.IcosahedronGeometry(0.86, 1);
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    emissive: 0x2563eb,
    emissiveIntensity: 0.75,
    wireframe: true,
    transparent: true,
    opacity: 0.72,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  group.add(shell);

  // Three tilted holographic torus rings
  const ringConfigs = [
    { radius: 1.25, tube: 0.022, color: 0x22d3ee, rx: 0.55, ry: 0.25 },
    { radius: 1.48, tube: 0.018, color: 0x8b5cf6, rx: -0.65, ry: 0.4 },
    { radius: 1.72, tube: 0.014, color: 0x3b82f6, rx: 1.15, ry: -0.3 },
  ];
  const rings: THREE.Mesh[] = [];
  ringConfigs.forEach((cfg) => {
    const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 80);
    const ringMat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.color,
      emissiveIntensity: 1.1,
      roughness: 0.2,
      metalness: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.set(cfg.rx, cfg.ry, 0);
    rings.push(ring);
    group.add(ring);
  });

  // Orbiting mini core particles
  const orbiters: { mesh: THREE.Mesh; radius: number; speed: number; offset: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const orbGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const orbMat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0x67e8f9 : 0xc084fc,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orbiters.push({
      mesh: orb,
      radius: 1.18 + (i % 3) * 0.24,
      speed: 0.8 + i * 0.14,
      offset: (i * Math.PI) / 3,
    });
    group.add(orb);
  }

  return {
    group,
    update: (elapsed: number) => {
      const pulse = 1 + Math.sin(elapsed * 2.4) * 0.06;
      coreSphere.scale.setScalar(pulse);
      shell.rotation.y = elapsed * 0.38;
      shell.rotation.x = Math.sin(elapsed * 0.5) * 0.22;

      rings[0].rotation.z = elapsed * 0.55;
      rings[1].rotation.z = -elapsed * 0.42;
      rings[2].rotation.y = elapsed * 0.35;

      orbiters.forEach((o, idx) => {
        const angle = elapsed * o.speed + o.offset;
        o.mesh.position.set(
          Math.cos(angle) * o.radius,
          Math.sin(angle * 1.3 + idx) * 0.45,
          Math.sin(angle) * o.radius
        );
      });
    },
  };
}

export function buildUniverseNodeObject(
  id: TechId,
  accentHex: number,
  emissiveHex: number
): THREE.Group {
  const group = new THREE.Group();

  const mainMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: emissiveHex,
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.65,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.38,
  });

  const haloGeo = new THREE.TorusGeometry(0.56, 0.018, 12, 48);
  const haloMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.72,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.rotation.x = Math.PI / 2.4;
  group.add(halo);

  // Invisible hit-target sphere for effortless raycasting
  const hitGeo = new THREE.SphereGeometry(0.68, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const hitMesh = new THREE.Mesh(hitGeo, hitMat);
  hitMesh.userData.techId = id;
  group.add(hitMesh);

  switch (id) {
    case 'ai': {
      const brain = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), mainMat);
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), wireMat);
      group.add(brain, cage);
      for (let i = 0; i < 4; i++) {
        const sat = new THREE.Mesh(
          new THREE.SphereGeometry(0.06, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xe9d5ff })
        );
        const a = (i * Math.PI) / 2;
        sat.position.set(Math.cos(a) * 0.44, Math.sin(a) * 0.25, Math.sin(a) * 0.22);
        group.add(sat);
      }
      break;
    }
    case 'robotics': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.14, 16), mainMat);
      base.position.y = -0.22;
      const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.32, 0.11), mainMat);
      arm1.position.set(-0.04, -0.02, 0);
      arm1.rotation.z = 0.35;
      const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.09), mainMat);
      arm2.position.set(0.08, 0.2, 0);
      arm2.rotation.z = -0.55;
      const joint = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xfed7aa })
      );
      joint.position.set(-0.08, 0.1, 0);
      group.add(base, arm1, arm2, joint);
      break;
    }
    case 'coding': {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.05), mainMat);
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.06), wireMat);
      const cube = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.12),
        new THREE.MeshBasicMaterial({ color: 0x93c5fd })
      );
      cube.position.set(0.26, 0.22, 0.14);
      group.add(screen, inner, cube);
      break;
    }
    case 'electronics': {
      const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 0.44), mainMat);
      pcb.rotation.x = 0.45;
      const chip = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.1, 0.22),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.5,
          metalness: 0.8,
          roughness: 0.2,
        })
      );
      chip.position.set(0, 0.07, 0);
      chip.rotation.x = 0.45;
      group.add(pcb, chip);
      break;
    }
    case 'iot': {
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 18), mainMat);
      group.add(hub);
      for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3;
        const node = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.12, 0.12),
          new THREE.MeshBasicMaterial({ color: 0x6ee7b7 })
        );
        node.position.set(Math.cos(angle) * 0.42, Math.sin(angle) * 0.28, 0.1);
        group.add(node);
      }
      break;
    }
    case 'networking': {
      const center = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), mainMat);
      group.add(center);
      const offsets: [number, number, number][] = [
        [-0.36, 0.22, 0],
        [0.36, 0.22, 0],
        [-0.3, -0.26, 0.12],
        [0.3, -0.26, -0.12],
      ];
      offsets.forEach(([x, y, z]) => {
        const peer = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
        );
        peer.position.set(x, y, z);
        group.add(peer);
      });
      break;
    }
    case 'webdev': {
      const browser = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.4, 0.04), mainMat);
      const card1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.16, 0.04),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      card1.position.set(-0.12, -0.04, 0.08);
      const card2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.16, 0.04),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
      );
      card2.position.set(0.14, 0.02, 0.12);
      group.add(browser, card1, card2);
      break;
    }
  }

  group.traverse((obj) => {
    obj.userData.techId = id;
  });

  return group;
}

export function buildDedicatedExperience(id: TechId): Animated3DModule {
  switch (id) {
    case 'ai':
      return buildAIExperience();
    case 'robotics':
      return buildRoboticsExperience();
    case 'coding':
      return buildCodingExperience();
    case 'electronics':
      return buildElectronicsExperience();
    case 'iot':
      return buildIoTExperience();
    case 'networking':
      return buildNetworkingExperience();
    case 'webdev':
      return buildWebDevExperience();
  }
}

function buildAIExperience(): Animated3DModule {
  const group = new THREE.Group();

  // Central AI Brain Core
  const brain = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.7, 2),
    new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.15,
      roughness: 0.2,
      metalness: 0.5,
    })
  );
  const cage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.92, 1),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
  );
  group.add(brain, cage);

  // 3-layer Neural Network nodes around the brain
  const layers = [
    { x: -2.1, count: 4, color: 0x38bdf8 },
    { x: 0, count: 5, color: 0xc084fc },
    { x: 2.1, count: 4, color: 0x22d3ee },
  ];
  const layerPositions: THREE.Vector3[][] = [];
  const nodeMeshes: THREE.Mesh[] = [];

  layers.forEach((layer, lIdx) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < layer.count; i++) {
      const y = (i - (layer.count - 1) / 2) * 0.72;
      const z = Math.sin(i * 1.4 + lIdx) * 0.55;
      const pos = new THREE.Vector3(layer.x, y, z);
      pts.push(pos);

      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshStandardMaterial({
          color: layer.color,
          emissive: layer.color,
          emissiveIntensity: 1.1,
        })
      );
      node.position.copy(pos);
      nodeMeshes.push(node);
      group.add(node);
    }
    layerPositions.push(pts);
  });

  // Synapse lines & animated data particles
  const packets: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[] = [];
  for (let l = 0; l < layerPositions.length - 1; l++) {
    const fromLayer = layerPositions[l];
    const toLayer = layerPositions[l + 1];
    fromLayer.forEach((p1, i) => {
      toLayer.forEach((p2, j) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xa78bfa,
          transparent: true,
          opacity: 0.28,
        });
        group.add(new THREE.Line(lineGeo, lineMat));

        if ((i + j) % 2 === 0) {
          const pkt = new THREE.Mesh(
            new THREE.SphereGeometry(0.045, 8, 8),
            new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
          );
          packets.push({
            mesh: pkt,
            start: p1,
            end: p2,
            speed: 0.55 + ((i + j) % 3) * 0.2,
            offset: (i * 0.31 + j * 0.19) % 1,
          });
          group.add(pkt);
        }
      });
    });
  }

  return {
    group,
    update: (elapsed: number) => {
      brain.rotation.y = elapsed * 0.45;
      cage.rotation.y = -elapsed * 0.3;
      const pulse = 1 + Math.sin(elapsed * 2.5) * 0.06;
      brain.scale.setScalar(pulse);

      nodeMeshes.forEach((n, idx) => {
        n.scale.setScalar(1 + Math.sin(elapsed * 3 + idx) * 0.14);
      });

      packets.forEach((p) => {
        const t = (elapsed * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.start, p.end, t);
      });
    },
  };
}

function buildRoboticsExperience(): Animated3DModule {
  const group = new THREE.Group();

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.8,
    roughness: 0.22,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.65,
    metalness: 0.45,
    roughness: 0.3,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.6,
    roughness: 0.35,
  });

  // Base platform
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, 0.18, 32), darkMat);
  platform.position.y = -1.15;
  group.add(platform);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.6, 0.025, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0xfb923c })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -1.04;
  group.add(ring);

  // Waist pivot
  const waist = new THREE.Group();
  waist.position.set(-0.35, -1.05, 0);
  group.add(waist);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.36, 20), metalMat);
  pedestal.position.y = 0.18;
  waist.add(pedestal);

  // Shoulder pivot
  const shoulder = new THREE.Group();
  shoulder.position.y = 0.38;
  waist.add(shoulder);

  const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), accentMat);
  const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.1, 0.22), metalMat);
  lowerArm.position.y = 0.55;
  shoulder.add(shoulderJoint, lowerArm);

  // Elbow pivot
  const elbow = new THREE.Group();
  elbow.position.y = 1.1;
  shoulder.add(elbow);

  const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), accentMat);
  const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.95, 0.18), metalMat);
  forearm.position.y = 0.46;
  elbow.add(elbowJoint, forearm);

  // Wrist & Gripper
  const wrist = new THREE.Group();
  wrist.position.y = 0.95;
  elbow.add(wrist);

  const clawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.08), accentMat);
  clawLeft.position.set(-0.12, 0.18, 0);
  const clawRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.08), accentMat);
  clawRight.position.set(0.12, 0.18, 0);
  wrist.add(clawLeft, clawRight);

  // Assembled target cube
  const targetCube = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.32, 0.32),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.85,
    })
  );
  targetCube.position.set(1.05, -0.88, 0);
  group.add(targetCube);

  return {
    group,
    update: (elapsed: number) => {
      waist.rotation.y = Math.sin(elapsed * 0.75) * 0.65;
      shoulder.rotation.z = -0.35 + Math.sin(elapsed * 1.1) * 0.28;
      elbow.rotation.z = -0.85 + Math.cos(elapsed * 1.1) * 0.35;
      wrist.rotation.z = Math.sin(elapsed * 1.6) * 0.3;

      const grip = 0.11 + (Math.sin(elapsed * 2.2) + 1) * 0.04;
      clawLeft.position.x = -grip;
      clawRight.position.x = grip;

      targetCube.rotation.y = elapsed * 0.8;
      targetCube.position.y = -0.85 + Math.abs(Math.sin(elapsed * 1.1)) * 0.22;
    },
  };
}

function buildCodingExperience(): Animated3DModule {
  const group = new THREE.Group();

  const mainCodeTex = createCodeTexture(
    'app.py — Swarnim Studio',
    [
      { text: 'def train_robot(sensors):', color: '#60A5FA' },
      { text: '  data = read_stream(sensors)', color: '#E2E8F0' },
      { text: '  model.optimize(data)', color: '#34D399' },
      { text: '  return deploy_edge(model)', color: '#C084FC' },
      { text: 'print("Ready to build!")', color: '#22D3EE' },
    ],
    '#3B82F6'
  );

  const terminalTex = createCodeTexture(
    'terminal — bash',
    [
      { text: '$ python3 main.py --live', color: '#34D399' },
      { text: '> Compiling neural graph...', color: '#94A3B8' },
      { text: '> Accuracy: 98.4% [OK]', color: '#38BDF8' },
      { text: '> Hardware linked: USB0', color: '#FBBF24' },
    ],
    '#06B6D4'
  );

  const mainPanel = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.56, 0.06),
    new THREE.MeshBasicMaterial({ map: mainCodeTex })
  );
  mainPanel.position.set(-0.3, 0.15, 0);
  group.add(mainPanel);

  const termPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.1, 0.06),
    new THREE.MeshBasicMaterial({ map: terminalTex })
  );
  termPanel.position.set(1.15, -0.55, 0.55);
  termPanel.rotation.y = -0.35;
  group.add(termPanel);

  // Orbiting syntax tokens
  const cubes: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.18, 0.18),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x3b82f6 : 0x22d3ee,
        emissive: i % 2 === 0 ? 0x1d4ed8 : 0x0891b2,
        emissiveIntensity: 0.9,
      })
    );
    cubes.push(c);
    group.add(c);
  }

  return {
    group,
    update: (elapsed: number) => {
      mainPanel.rotation.y = Math.sin(elapsed * 0.7) * 0.12;
      termPanel.position.y = -0.55 + Math.sin(elapsed * 1.4) * 0.08;
      cubes.forEach((c, idx) => {
        const a = elapsed * 0.8 + idx * ((Math.PI * 2) / 6);
        c.position.set(Math.cos(a) * 1.85, Math.sin(a * 1.5) * 0.95, Math.sin(a) * 0.65);
        c.rotation.x = elapsed + idx;
        c.rotation.y = elapsed * 0.8 + idx;
      });
    },
  };
}

function buildElectronicsExperience(): Animated3DModule {
  const group = new THREE.Group();

  // PCB Board
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.12, 2.2),
    new THREE.MeshStandardMaterial({
      color: 0x064e3b,
      roughness: 0.4,
      metalness: 0.3,
    })
  );
  group.add(pcb);

  // Central Microcontroller IC
  const chip = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.2, 0.85),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.2,
    })
  );
  chip.position.y = 0.18;
  group.add(chip);

  // Components (capacitors & LEDs) that animate gently
  const components: { mesh: THREE.Mesh; baseY: number; offset: number }[] = [];
  const positions: [number, number][] = [
    [-1.05, -0.65],
    [-1.05, 0.65],
    [1.05, -0.65],
    [1.05, 0.65],
    [0, -0.78],
    [0, 0.78],
  ];
  positions.forEach(([x, z], idx) => {
    const comp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.28, 16),
      new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? 0xf59e0b : 0x06b6d4,
        emissive: idx % 2 === 0 ? 0xd97706 : 0x0891b2,
        emissiveIntensity: 0.9,
      })
    );
    comp.position.set(x, 0.22, z);
    components.push({ mesh: comp, baseY: 0.22, offset: idx * 0.5 });
    group.add(comp);
  });

  // Circuit traces & traveling electrical pulses
  const pulses: { mesh: THREE.Mesh; axis: 'x' | 'z'; fixed: number; dir: number; offset: number }[] = [];
  [-0.35, 0.35].forEach((offset, idx) => {
    const trace = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.02, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    trace.position.set(0, 0.07, offset);
    group.add(trace);

    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
    );
    pulses.push({ mesh: p, axis: 'x', fixed: offset, dir: idx === 0 ? 1 : -1, offset: idx * 0.5 });
    group.add(p);
  });

  group.rotation.x = 0.52;

  return {
    group,
    update: (elapsed: number) => {
      group.rotation.y = Math.sin(elapsed * 0.45) * 0.35;
      components.forEach((c) => {
        c.mesh.position.y = c.baseY + Math.max(0, Math.sin(elapsed * 1.8 + c.offset)) * 0.18;
      });
      pulses.forEach((p) => {
        const t = ((elapsed * 0.7 + p.offset) % 1) * 2.6 - 1.3;
        p.mesh.position.set(t * p.dir, 0.1, p.fixed);
      });
    },
  };
}

function buildIoTExperience(): Animated3DModule {
  const group = new THREE.Group();

  const gateway = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 1.05,
    })
  );
  group.add(gateway);

  // Expanding wireless signal rings
  const signalRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.02, 10, 48),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.7,
      })
    );
    r.rotation.x = Math.PI / 2;
    signalRings.push(r);
    group.add(r);
  }

  // Connected smart devices
  const devices: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const dev = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.38, 0.24),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x06b6d4 : 0x34d399,
        emissive: 0x047857,
        emissiveIntensity: 0.7,
      })
    );
    dev.position.set(Math.cos(angle) * 1.75, Math.sin(angle) * 0.9, Math.sin(angle) * 0.65);
    devices.push(dev);
    group.add(dev);

    const linkGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      dev.position.clone(),
    ]);
    group.add(
      new THREE.Line(
        linkGeo,
        new THREE.LineBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.5 })
      )
    );
  }

  return {
    group,
    update: (elapsed: number) => {
      group.rotation.y = elapsed * 0.3;
      signalRings.forEach((r, idx) => {
        const phase = (elapsed * 0.65 + idx * 0.33) % 1;
        r.scale.setScalar(0.6 + phase * 1.9);
        (r.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.75;
      });
      devices.forEach((d, idx) => {
        d.rotation.y = elapsed + idx;
      });
    },
  };
}

function buildNetworkingExperience(): Animated3DModule {
  const group = new THREE.Group();

  const nodeCoords: [number, number, number][] = [
    [0, 0, 0],
    [-1.7, 0.95, 0.3],
    [1.7, 0.95, -0.3],
    [-1.85, -0.75, -0.25],
    [1.85, -0.75, 0.35],
    [0, 1.35, -0.5],
    [0, -1.25, 0.4],
  ];

  const nodes: THREE.Mesh[] = [];
  nodeCoords.forEach(([x, y, z], idx) => {
    const isCore = idx === 0;
    const mesh = new THREE.Mesh(
      isCore ? new THREE.OctahedronGeometry(0.42, 0) : new THREE.SphereGeometry(0.2, 16, 16),
      new THREE.MeshStandardMaterial({
        color: isCore ? 0x06b6d4 : 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 1.0,
      })
    );
    mesh.position.set(x, y, z);
    nodes.push(mesh);
    group.add(mesh);
  });

  const packets: { mesh: THREE.Mesh; a: THREE.Vector3; b: THREE.Vector3; speed: number; offset: number }[] = [];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [1, 5],
    [2, 5],
    [3, 6],
    [4, 6],
  ];

  edges.forEach(([i, j], idx) => {
    const pA = new THREE.Vector3(...nodeCoords[i]);
    const pB = new THREE.Vector3(...nodeCoords[j]);
    const geo = new THREE.BufferGeometry().setFromPoints([pA, pB]);
    group.add(
      new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.42 })
      )
    );

    const pkt = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 10, 10),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xffffff : 0x67e8f9 })
    );
    packets.push({ mesh: pkt, a: pA, b: pB, speed: 0.65 + (idx % 3) * 0.2, offset: idx * 0.17 });
    group.add(pkt);
  });

  return {
    group,
    update: (elapsed: number) => {
      group.rotation.y = Math.sin(elapsed * 0.4) * 0.4;
      nodes[0].rotation.y = elapsed * 0.9;
      packets.forEach((p) => {
        const t = (elapsed * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.a, p.b, t);
      });
    },
  };
}

function buildWebDevExperience(): Animated3DModule {
  const group = new THREE.Group();

  // Outer 3D browser frame
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 1.95, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.55,
      metalness: 0.4,
      roughness: 0.3,
    })
  );
  group.add(frame);

  // Floating UI blocks assembling in front of the browser
  const blocks: { mesh: THREE.Mesh; targetPos: THREE.Vector3; offset: number }[] = [];
  const blockSpecs: { size: [number, number, number]; pos: [number, number, number]; color: number }[] = [
    { size: [2.7, 0.22, 0.08], pos: [0, 0.72, 0.14], color: 0x38bdf8 }, // Navbar
    { size: [0.65, 1.25, 0.08], pos: [-1.02, -0.1, 0.2], color: 0x2563eb }, // Sidebar
    { size: [1.9, 0.65, 0.1], pos: [0.38, 0.2, 0.26], color: 0x8b5cf6 }, // Hero banner
    { size: [0.58, 0.48, 0.09], pos: [-0.28, -0.46, 0.22], color: 0x06b6d4 }, // Card 1
    { size: [0.58, 0.48, 0.09], pos: [0.38, -0.46, 0.28], color: 0x10b981 }, // Card 2
    { size: [0.58, 0.48, 0.09], pos: [1.04, -0.46, 0.22], color: 0xec4899 }, // Card 3
  ];

  blockSpecs.forEach((spec, idx) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...spec.size),
      new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.65,
        roughness: 0.25,
      })
    );
    const target = new THREE.Vector3(...spec.pos);
    mesh.position.copy(target);
    blocks.push({ mesh, targetPos: target, offset: idx * 0.6 });
    group.add(mesh);
  });

  return {
    group,
    update: (elapsed: number) => {
      group.rotation.y = Math.sin(elapsed * 0.55) * 0.22;
      blocks.forEach((b) => {
        b.mesh.position.z = b.targetPos.z + Math.sin(elapsed * 1.6 + b.offset) * 0.07;
      });
    },
  };
}
