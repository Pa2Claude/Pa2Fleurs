import * as THREE from 'three';
import { pointedWidth, smoothstep, lerp } from './petal.js';
import { petalMaterial, gradient, greenColor, createStem, createLeaf, createDisc, addRing, seedPattern, toColor } from './parts.js';

export const DAISY_COLOR = '#f2f2eb';

/** Pétale de marguerite : long ruban étroit, bout arrondi. */
function strapWidth(s) {
  const grow = s < 0.15 ? 0.35 + 0.65 * (s / 0.15) : 1;
  const tip = s > 0.82 ? Math.sqrt(Math.max(1 - Math.pow((s - 0.82) / 0.18, 2), 0)) : 1;
  return grow * tip;
}

const DISC_R = 0.13;

// Deux rangs de pétales blancs ; le second, décalé, comble les trous.
const RINGS = [
  { n: 21, offset: 0, length: 0.52, width: 0.05, closed: [0.1, -0.2], open: [1.42, 0.3], delay: 0.0 },
  { n: 13, offset: 0.12, length: 0.46, width: 0.055, closed: [0.06, -0.25], open: [1.3, 0.25], delay: 0.1 },
];

export function createDaisy() {
  const group = new THREE.Group();
  const head = new THREE.Group();
  group.add(head);

  const mat = petalMaterial();
  const colorFor = (hex) => {
    const c = toColor(hex);
    return gradient(c.clone().multiplyScalar(0.78), c, c.clone().lerp(new THREE.Color(1, 0.92, 0.96), 0.6), 0.3, 0.85, 0.4);
  };
  const white = colorFor(DAISY_COLOR);

  const petals = [];
  for (const ring of RINGS) {
    const items = addRing(head, mat, {
      n: ring.n,
      offset: ring.offset,
      r0: DISC_R * 0.92,
      length: ring.length,
      width: ring.width,
      widthFn: strapWidth,
      maxSpan: 0.35,
      minSpan: 0.18,
      cupLift: 0,
      colorFn: white,
      segU: 6,
      segS: 16,
      azJitter: 0.1,
    });
    items.forEach((it) => petals.push({ ...it, ring }));
  }

  // Cœur jaune bombé, plus orangé au centre, avec un motif de fleurons.
  const yellow = new THREE.Color(1.0, 0.78, 0.05);
  const orange = new THREE.Color(0.95, 0.45, 0.02);
  const disc = createDisc({
    radius: DISC_R,
    dome: 0.55,
    colorFn: (d, th) => {
      const c = orange.clone().lerp(yellow, smoothstep(0.0, 0.7, d));
      return c.multiplyScalar(0.75 + 0.35 * seedPattern(d, th));
    },
  });
  disc.position.y = 0.005;
  head.add(disc);

  // Petits sépales verts sous la fleur.
  const sepals = addRing(head, petalMaterial(), {
    n: 13,
    r0: DISC_R * 0.7,
    length: 0.13,
    width: 0.035,
    widthFn: pointedWidth,
    maxSpan: 0.4,
    minSpan: 0.2,
    cupLift: 0,
    colorFn: greenColor(),
    segU: 4,
    segS: 8,
  });

  group.add(createStem({ height: 2.4, radius: 0.026, color: [0.2, 0.62, 0.18], wobble: 0.05 }));
  const leafMat = petalMaterial();
  group.add(createLeaf({ length: 0.42, width: 0.09, tilt: 1.0, curl: 0.4, y: -1.5, rotY: 2.2, material: leafMat }));
  group.add(createLeaf({ length: 0.36, width: 0.08, tilt: 0.9, curl: 0.5, y: -1.05, rotY: -0.6, material: leafMat }));

  function update(bloom, time = 0) {
    for (const { p, ring, phase, tiltJitter } of petals) {
      const t = smoothstep(ring.delay, ring.delay + 0.8, bloom);
      const breathe = Math.sin(time * 1.1 + phase) * 0.03 * t;
      p.update(
        lerp(ring.closed[0], ring.open[0], t) + tiltJitter * 1.5 * t + breathe,
        lerp(ring.closed[1], ring.open[1], t),
        t,
        lerp(0.7, 1.0, t),
      );
    }
    const st = smoothstep(0, 0.5, bloom);
    for (const { p } of sepals) p.update(lerp(0.35, 1.7, st), lerp(-0.2, 0.3, st), 0);

    disc.scale.setScalar(lerp(0.75, 1.0, smoothstep(0, 0.6, bloom)));
    head.scale.setScalar(lerp(0.9, 1.0, bloom));
  }

  function setColor(hex) {
    const fn = colorFor(hex);
    for (const { p } of petals) p.recolor(fn);
  }

  update(0, 0);
  return { object: group, update, setColor, focus: new THREE.Vector3(0, 0.0, 0) };
}
