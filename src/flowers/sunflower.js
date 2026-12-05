import * as THREE from 'three';
import { pointedWidth, roundedWidth, smoothstep, lerp } from './petal.js';
import { petalMaterial, gradient, greenColor, createStem, createLeaf, createDisc, addRing, seedPattern } from './parts.js';

/** Pétale de tournesol : large près de la base, finit en pointe. */
function sunWidth(s) {
  const peak = 0.35;
  if (s < peak) return 0.4 + 0.6 * Math.sin((Math.PI / 2) * (s / peak));
  return Math.pow(1 - (s - peak) / (1 - peak), 0.75);
}

const DISC_R = 0.3;

const RINGS = [
  { n: 21, offset: 0, length: 0.4, width: 0.085, closed: [0.05, -0.25], open: [1.5, 0.25], delay: 0.0 },
  { n: 21, offset: Math.PI / 21, length: 0.36, width: 0.08, closed: [0.02, -0.3], open: [1.35, 0.2], delay: 0.12 },
];

export function createSunflower() {
  const group = new THREE.Group();
  const head = new THREE.Group();
  // Le tournesol penche un peu sa tête vers l'avant.
  const tilt = new THREE.Group();
  tilt.rotation.x = 0.4;
  tilt.add(head);
  group.add(tilt);

  const mat = petalMaterial();
  const gold = gradient([0.85, 0.35, 0.0], [1.0, 0.72, 0.03], [1.0, 0.85, 0.25], 0.35, 0.7, 0.5);

  const petals = [];
  for (const ring of RINGS) {
    const items = addRing(head, mat, {
      n: ring.n,
      offset: ring.offset,
      r0: DISC_R * 0.95,
      length: ring.length,
      width: ring.width,
      widthFn: sunWidth,
      maxSpan: 0.3,
      minSpan: 0.25,
      cupLift: 0.1,
      colorFn: gold,
      segU: 6,
      segS: 14,
      azJitter: 0.08,
    });
    items.forEach((it) => petals.push({ ...it, ring }));
  }

  // Grand cœur brun avec les graines en spirales.
  const dark = new THREE.Color(0.16, 0.07, 0.02);
  const seed = new THREE.Color(0.5, 0.3, 0.06);
  const middle = new THREE.Color(0.3, 0.32, 0.05);
  const disc = createDisc({
    radius: DISC_R,
    dome: 0.25,
    segW: 160,
    segH: 40,
    colorFn: (d, th) => {
      const c = dark.clone().lerp(seed, seedPattern(d, th) * 0.9);
      return c.lerp(middle, 1 - smoothstep(0.0, 0.25, d));
    },
  });
  disc.position.y = 0.01;
  head.add(disc);

  // Bractées vertes sous les pétales.
  const bracts = addRing(head, petalMaterial(), {
    n: 21,
    r0: DISC_R * 0.85,
    length: 0.2,
    width: 0.06,
    widthFn: pointedWidth,
    maxSpan: 0.4,
    minSpan: 0.25,
    cupLift: 0,
    colorFn: greenColor(),
    segU: 4,
    segS: 8,
  });

  // Dos de la tête (pour qu'elle ne soit pas creuse vue de derrière).
  const back = new THREE.Mesh(
    new THREE.SphereGeometry(DISC_R * 0.95, 32, 10, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(0.15, 0.5, 0.12), roughness: 0.7 }),
  );
  back.scale.set(1, 0.35, 1);
  back.position.y = 0.06;
  head.add(back);

  group.add(createStem({ height: 2.5, radius: 0.055, color: [0.22, 0.58, 0.16], wobble: 0.04 }));
  const leafMat = petalMaterial();
  const leafColor = greenColor([0.04, 0.22, 0.04], [0.3, 0.68, 0.18]);
  group.add(createLeaf({ length: 0.62, width: 0.27, tilt: 1.0, curl: 0.7, y: -0.9, rotY: 0.6, widthFn: roundedWidth, colorFn: leafColor, material: leafMat }));
  group.add(createLeaf({ length: 0.7, width: 0.3, tilt: 1.1, curl: 0.6, y: -1.5, rotY: 0.6 + Math.PI, widthFn: roundedWidth, colorFn: leafColor, material: leafMat }));

  function update(bloom, time = 0) {
    for (const { p, ring, phase, tiltJitter } of petals) {
      const t = smoothstep(ring.delay, ring.delay + 0.8, bloom);
      const breathe = Math.sin(time * 0.9 + phase) * 0.025 * t;
      p.update(
        lerp(ring.closed[0], ring.open[0], t) + tiltJitter * t + breathe,
        lerp(ring.closed[1], ring.open[1], t),
        t,
        lerp(0.7, 1.0, t),
      );
    }
    const st = smoothstep(0, 0.45, bloom);
    for (const { p } of bracts) p.update(lerp(0.3, 1.65, st), lerp(-0.3, 0.4, st), 0);

    const s = lerp(0.7, 1.0, smoothstep(0, 0.8, bloom));
    disc.scale.set(s, 1, s);
    head.scale.setScalar(lerp(0.85, 1.0, bloom));
    tilt.rotation.x = lerp(0.1, 0.4, bloom);
  }

  update(0, 0);
  return { object: group, update, focus: new THREE.Vector3(0, 0.05, 0) };
}
