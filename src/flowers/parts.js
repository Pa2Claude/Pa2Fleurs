import * as THREE from 'three';
import { Petal, pointedWidth, smoothstep } from './petal.js';

/**
 * Pièces communes à toutes les fleurs : matériaux, tige, feuilles,
 * couronnes de pétales et cœur (disque).
 */

export function petalMaterial() {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.5,
    metalness: 0,
  });
}

/** Dégradé vert du pied vers la pointe (sépales, feuilles). */
export function greenColor(dark = [0.02, 0.18, 0.03], light = [0.22, 0.75, 0.18]) {
  const a = toColor(dark);
  const b = toColor(light);
  return (s) => a.clone().lerp(b, smoothstep(0, 0.6, s));
}

/** Dégradé à 3 couleurs : base → milieu → pointe. */
export function gradient(base, mid, tip, midAt = 0.45, tipFrom = 0.7, tipAmount = 0.6) {
  const a = toColor(base);
  const b = toColor(mid);
  const c = toColor(tip);
  return (s) => a.clone().lerp(b, smoothstep(0, midAt, s)).lerp(c, smoothstep(tipFrom, 1, s) * tipAmount);
}

/**
 * Couleur depuis un tableau [r, g, b] (0..1) ou un code '#rrggbb'.
 * Les codes hexadécimaux sont pris tels quels (sans conversion de gamma),
 * pour que la couleur choisie ressemble à celle affichée.
 */
export function toColor(c) {
  if (c instanceof THREE.Color) return c.clone();
  if (typeof c === 'string') return new THREE.Color().setHex(parseInt(c.slice(1), 16), THREE.LinearSRGBColorSpace);
  return new THREE.Color(...c);
}

export function toHex(color) {
  return '#' + color.getHexString(THREE.LinearSRGBColorSpace);
}

/**
 * Tige légèrement courbée. Par défaut elle part de y=top et descend (dir=-1) ;
 * dir=+1 la fait monter (fleurs suspendues comme le fuchsia).
 */
export function createStem({ height = 2.4, radius = 0.034, color = [0.12, 0.6, 0.14], wobble = 0.03, top = 0, dir = -1 } = {}) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, top, 0),
    new THREE.Vector3(wobble * 0.7, top + dir * height * 0.25, wobble * 0.3),
    new THREE.Vector3(-wobble, top + dir * height * 0.55, -wobble * 0.3),
    new THREE.Vector3(wobble * 0.3, top + dir * height, 0),
  ]);
  const mat = new THREE.MeshStandardMaterial({ color: toColor(color), roughness: 0.6 });
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 48, radius, 10, false), mat);
}

/** Feuille fixe attachée à la tige. */
export function createLeaf({
  length = 0.55,
  width = 0.2,
  tilt = 1.05,
  curl = 0.5,
  y = -1.15,
  rotY = 0.8,
  widthFn = pointedWidth,
  colorFn = greenColor(),
  material,
} = {}) {
  const leaf = new Petal({
    length,
    width,
    r0: 0.02,
    widthFn,
    maxSpan: 1.2,
    minSpan: 0.5,
    cupLift: 0.4,
    colorFn,
    segU: 8,
    segS: 14,
  });
  leaf.update(tilt, curl, 1);
  leaf.geometry.computeBoundingSphere();
  const mesh = new THREE.Mesh(leaf.geometry, material ?? petalMaterial());
  mesh.position.set(0.01, y, 0);
  mesh.rotation.y = rotY;
  return mesh;
}

/**
 * Couronne de `n` pétales identiques répartis autour de l'axe.
 * Retourne une liste d'éléments { p, phase, tiltJitter } à animer.
 */
export function addRing(parent, material, { n, offset = 0, jitter = 0.08, azJitter = 0.06, ...opts }) {
  const items = [];
  for (let k = 0; k < n; k++) {
    const az = offset + (k / n) * Math.PI * 2 + (Math.random() - 0.5) * azJitter;
    const p = new Petal({
      ...opts,
      azimuth: az,
      length: opts.length * (1 + (Math.random() - 0.5) * jitter),
    });
    parent.add(new THREE.Mesh(p.geometry, material));
    items.push({ p, phase: Math.random() * Math.PI * 2, tiltJitter: (Math.random() - 0.5) * 0.1 });
  }
  return items;
}

/**
 * Cœur bombé (marguerite, tournesol…). Le bord est à y=0.
 * colorFn(d, theta) : d = 0 au centre, 1 au bord.
 */
export function createDisc({ radius = 0.15, dome = 0.4, colorFn, segW = 96, segH = 24 }) {
  const thetaMax = 1.0;
  const geo = new THREE.SphereGeometry(radius / Math.sin(thetaMax), segW, segH, 0, Math.PI * 2, 0, thetaMax);
  const R = radius / Math.sin(thetaMax);
  geo.translate(0, -R * Math.cos(thetaMax), 0);
  geo.scale(1, dome, 1);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const d = Math.min(Math.hypot(x, z) / radius, 1);
    const c = colorFn(d, Math.atan2(z, x));
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }));
}

/** Motif de graines en spirales croisées (familles 21 et 34, comme dans la nature). */
export function seedPattern(d, theta) {
  const v = Math.sin(21 * theta + 38 * d) * Math.sin(34 * theta - 61 * d);
  return smoothstep(0.15, 0.7, v);
}
