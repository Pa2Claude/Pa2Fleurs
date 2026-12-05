import * as THREE from 'three';
import { Petal, roundedWidth, pointedWidth, smoothstep, lerp } from './petal.js';
import { createStem, createLeaf, toColor } from './parts.js';

// Couches de pétales, du cœur vers l'extérieur.
// Les couches extérieures s'ouvrent en premier (delay plus petit).
// closed / open = [tilt, curl] : inclinaison à la base et enroulement vers la pointe.
const LAYERS = [
  { n: 3, L: 0.46, W: 0.22, r0: 0.012, closed: [0.3, -0.9], open: [0.06, -0.45], delay: 0.45 },
  { n: 4, L: 0.55, W: 0.27, r0: 0.024, closed: [0.33, -0.95], open: [0.18, -0.25], delay: 0.36 },
  { n: 5, L: 0.64, W: 0.31, r0: 0.036, closed: [0.36, -1.0], open: [0.38, 0.1], delay: 0.27 },
  { n: 5, L: 0.72, W: 0.35, r0: 0.048, closed: [0.39, -1.05], open: [0.62, 0.45], delay: 0.18 },
  { n: 6, L: 0.78, W: 0.39, r0: 0.06, closed: [0.42, -1.1], open: [0.88, 0.75], delay: 0.08 },
  { n: 7, L: 0.82, W: 0.42, r0: 0.072, closed: [0.45, -1.15], open: [1.12, 1.0], delay: 0.0 },
];

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

export const ROSE_COLOR = '#d9080f';

function petalColor(layerIndex, hex = ROSE_COLOR) {
  const depth = layerIndex / (LAYERS.length - 1); // 0 = cœur, 1 = extérieur
  const c = toColor(hex);
  const base = c.clone().multiplyScalar(0.21);
  const mid = c.clone().multiplyScalar(lerp(0.65, 1, depth));
  const rim = c.clone().lerp(new THREE.Color(1, 1, 1), 0.3);
  return (s, u) => {
    const c = base.clone().lerp(mid, smoothstep(0.0, 0.45, s));
    c.lerp(rim, smoothstep(0.7, 1.0, s) * 0.55 + Math.abs(u) * 0.08);
    return c;
  };
}

function sepalColor() {
  const dark = new THREE.Color(0.02, 0.18, 0.03);
  const light = new THREE.Color(0.22, 0.75, 0.18);
  return (s) => dark.clone().lerp(light, smoothstep(0, 0.6, s));
}

export function createRose() {
  const group = new THREE.Group();
  const head = new THREE.Group();
  group.add(head);

  const petalMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.5,
    metalness: 0.0,
  });
  const greenMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.6,
  });

  // --- Pétales ---
  const petals = [];
  let az = 0;
  LAYERS.forEach((layer, li) => {
    for (let k = 0; k < layer.n; k++) {
      az += (Math.PI * 2) / layer.n + (k === 0 ? GOLDEN : 0);
      const jitter = 0.92 + Math.random() * 0.16;
      const p = new Petal({
        length: layer.L * jitter,
        width: layer.W * (0.95 + Math.random() * 0.1),
        r0: layer.r0,
        azimuth: az,
        widthFn: roundedWidth,
        maxSpan: (Math.PI / layer.n) * 2.0,
        minSpan: 0.6,
        cupLift: 0.25,
        colorFn: petalColor(li),
      });
      const mesh = new THREE.Mesh(p.geometry, petalMat);
      head.add(mesh);
      petals.push({ p, layer, li, phase: Math.random() * Math.PI * 2, tiltJitter: (Math.random() - 0.5) * 0.12 });
    }
  });

  // --- Sépales (les petites feuilles vertes sous la fleur) ---
  const sepals = [];
  for (let k = 0; k < 5; k++) {
    const p = new Petal({
      length: 0.42,
      width: 0.11,
      r0: 0.06,
      azimuth: (k / 5) * Math.PI * 2 + 0.3,
      widthFn: pointedWidth,
      maxSpan: 0.5,
      cupLift: 0.0,
      colorFn: sepalColor(),
      segU: 6,
      segS: 12,
    });
    head.add(new THREE.Mesh(p.geometry, greenMat));
    sepals.push(p);
  }

  // --- Réceptacle + tige ---
  const stemMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.12, 0.6, 0.14), roughness: 0.6 });
  const receptacle = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), stemMat);
  receptacle.scale.set(1, 0.9, 1);
  receptacle.position.y = 0.01;
  head.add(receptacle);

  group.add(createStem({ height: 2.4, radius: 0.034 }));
  // Une feuille sur la tige.
  group.add(createLeaf({ material: greenMat }));

  /**
   * @param {number} bloom 0 = bouton fermé, 1 = rose épanouie
   * @param {number} time  secondes, pour une légère respiration
   */
  function update(bloom, time = 0) {
    for (const { p, layer, phase, tiltJitter } of petals) {
      const t = smoothstep(layer.delay, layer.delay + 0.55, bloom);
      const breathe = Math.sin(time * 0.9 + phase) * 0.025 * t;
      const tilt = lerp(layer.closed[0], layer.open[0], t) + tiltJitter * t + breathe;
      const curl = lerp(layer.closed[1], layer.open[1], t);
      p.update(tilt, curl, t, lerp(0.8, 1.2, t));
    }

    const st = smoothstep(0.0, 0.5, bloom);
    for (const s of sepals) s.update(lerp(0.35, 1.75, st), lerp(-0.25, 0.9, st), 0);

    // La tête grossit un peu et se relève en s'ouvrant.
    const sc = lerp(0.85, 1.0, smoothstep(0, 0.8, bloom));
    head.scale.setScalar(sc);
    head.position.y = lerp(-0.05, 0.0, bloom);
  }

  update(0, 0);

  function setColor(hex) {
    for (const { p, li } of petals) p.recolor(petalColor(li, hex));
  }

  return {
    object: group,
    update,
    setColor,
    /** Point que la caméra regarde. */
    focus: new THREE.Vector3(0, 0.1, 0),
  };
}
