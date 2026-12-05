import * as THREE from 'three';
import { smoothstep, lerp } from './petal.js';
import { petalMaterial, gradient, createStem, createLeaf, addRing, greenColor, toColor } from './parts.js';

export const TULIP_COLOR = '#eb146b';

/** Pétale de tulipe : large, en cuillère, pointe arrondie. */
function tulipWidth(s) {
  const peak = 0.55;
  if (s < peak) return 0.3 + 0.7 * Math.pow(Math.sin((Math.PI / 2) * (s / peak)), 0.8);
  return Math.pow(Math.max(1 - Math.pow((s - peak) / (1 - peak), 2), 0), 0.7);
}

/** Feuille de tulipe : longue et large. */
function tulipLeafWidth(s) {
  return Math.pow(Math.sin(Math.PI * Math.min(s * 0.95 + 0.05, 1)), 0.7) * (1 - s * 0.35);
}

// Deux couronnes de 3 pétales : l'extérieure s'ouvre un peu plus.
const RINGS = [
  { n: 3, offset: Math.PI / 3, r0: 0.05, length: 0.78, width: 0.3, closed: [0.55, -1.05], open: [0.85, -0.55], delay: 0.0 },
  { n: 3, offset: 0, r0: 0.03, length: 0.74, width: 0.28, closed: [0.5, -1.05], open: [0.7, -0.6], delay: 0.15 },
];

export function createTulip() {
  const group = new THREE.Group();
  const head = new THREE.Group();
  group.add(head);

  const mat = petalMaterial();
  // Base jaune, corps magenta (couleur choisie), bords plus clairs.
  const colorFor = (hex) => {
    const c = toColor(hex);
    const tip = c.clone().lerp(new THREE.Color(1, 1, 1), 0.35);
    return gradient([1.0, 0.7, 0.08], c, tip, 0.35, 0.75, 0.5);
  };
  const color = colorFor(TULIP_COLOR);

  const petals = [];
  for (const ring of RINGS) {
    const items = addRing(head, mat, {
      n: ring.n,
      offset: ring.offset,
      r0: ring.r0,
      length: ring.length,
      width: ring.width,
      widthFn: tulipWidth,
      maxSpan: (Math.PI / 3) * 1.3,
      minSpan: 0.75,
      cupLift: 0.15,
      colorFn: color,
    });
    items.forEach((it) => petals.push({ ...it, ring }));
  }

  // Petit cœur vert foncé au fond de la coupe.
  const greenMat = petalMaterial();
  const receptacle = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 18, 12),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(0.12, 0.55, 0.14), roughness: 0.6 }),
  );
  receptacle.position.y = 0.0;
  head.add(receptacle);

  group.add(createStem({ height: 2.4, radius: 0.04, color: [0.25, 0.62, 0.2], wobble: 0.02 }));

  // Deux grandes feuilles qui partent du bas de la tige.
  const leafColor = greenColor([0.05, 0.25, 0.08], [0.35, 0.72, 0.3]);
  group.add(createLeaf({ length: 1.15, width: 0.17, tilt: 0.22, curl: 0.75, y: -1.75, rotY: 0.3, widthFn: tulipLeafWidth, colorFn: leafColor, material: greenMat }));
  group.add(createLeaf({ length: 1.0, width: 0.15, tilt: 0.3, curl: 0.9, y: -1.95, rotY: 0.3 + Math.PI, widthFn: tulipLeafWidth, colorFn: leafColor, material: greenMat }));

  function update(bloom, time = 0) {
    for (const { p, ring, phase, tiltJitter } of petals) {
      const t = smoothstep(ring.delay, ring.delay + 0.85, bloom);
      const breathe = Math.sin(time * 0.8 + phase) * 0.02 * t;
      p.update(
        lerp(ring.closed[0], ring.open[0], t) + tiltJitter * t + breathe,
        lerp(ring.closed[1], ring.open[1], t),
        t,
        lerp(0.85, 1.1, t),
      );
    }
    head.scale.setScalar(lerp(0.85, 1.0, smoothstep(0, 0.7, bloom)));
  }

  function setColor(hex) {
    const fn = colorFor(hex);
    for (const { p } of petals) p.recolor(fn);
  }

  update(0, 0);
  return { object: group, update, setColor, focus: new THREE.Vector3(0, 0.05, 0) };
}
