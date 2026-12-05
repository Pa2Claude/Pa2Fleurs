import * as THREE from 'three';
import { Petal, SHAPES, smoothstep, lerp } from './petal.js';
import { petalMaterial, greenColor, createStem, createLeaf, createDisc, seedPattern, toColor } from './parts.js';

/**
 * Constructeur générique : fabrique une fleur à partir d'une description
 * (voir `catalog-*.js`). Tout est optionnel sauf `head.rings`.
 *
 * spec = {
 *   id, name, color: '#hex' | null,   // null = couleur non modifiable
 *   duration, radius, focus,           // durée d'éclosion (s), demi-largeur (cadrage), hauteur visée
 *   stem: {height, radius, color, wobble, top, dir} | null,
 *   leaves: [{length, width, tilt, curl, y, rotY, shape, color: [foncé, clair]}],
 *   layout: {type: 'single'|'spike'|'ball', ...},
 *   head: {tilt, rotY, offset: [x,y,z], scale, rings: [...], centers: [...]},
 * }
 *
 * ring = {n, length, width, shape, r0, y, offset, arc, arcCenter,
 *         closed: [tilt, curl], open: [tilt, curl], delay, span, grow: [a, b],
 *         color: 'main' | [base, milieu, pointe], base, midAt, tipFrom, tipAmount, tipLight,
 *         eye: {color, until, soft}, edge: {color, width}, stripe: {color, width, until},
 *         pattern: 'spots'|'checker', spot, ruffle, ruffleFreq, minSpan, maxSpan, cupLift, segU, segS}
 */

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const WHITE = new THREE.Color(1, 1, 1);
const UP = new THREE.Vector3(0, 1, 0);

export const GREEN = ['#0a3a0c', '#3fa832', '#5cc04a'];

// ---------- Aides pour écrire les descriptions ----------

/** Plusieurs couronnes interpolées du cœur (inner) vers l'extérieur (outer). */
export function layers(count, inner, outer, extra = {}) {
  const keys = new Set([...Object.keys(inner), ...Object.keys(outer)]);
  const out = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 1 : i / (count - 1);
    const r = { ...extra };
    for (const k of keys) {
      const a = inner[k] ?? outer[k];
      const b = outer[k] ?? inner[k];
      if (typeof a === 'number' && typeof b === 'number') r[k] = k === 'n' ? Math.round(lerp(a, b, t)) : lerp(a, b, t);
      else if (Array.isArray(a) && typeof a[0] === 'number' && Array.isArray(b)) r[k] = a.map((v, j) => lerp(v, b[j], t));
      else r[k] = t < 0.5 ? a : b;
    }
    out.push(r);
  }
  return out;
}

/** Couronne de sépales verts sous la fleur. */
export function sepals(n = 5, length = 0.2, extra = {}) {
  return {
    n,
    length,
    width: 0.05,
    shape: 'pointed',
    r0: 0.03,
    color: GREEN,
    closed: [0.35, -0.3],
    open: [1.75, 0.5],
    span: 0.5,
    minSpan: 0.2,
    cupLift: 0,
    segU: 4,
    segS: 8,
    ...extra,
  };
}

// ---------- Couleurs ----------

function ringPalette(ring, mainHex) {
  if (Array.isArray(ring.color)) return ring.color.map(toColor);
  const c = toColor(mainHex ?? '#ff3355');
  const base = ring.base ? toColor(ring.base) : c.clone().multiplyScalar(ring.baseDark ?? 0.4);
  const tip = c.clone().lerp(WHITE, ring.tipLight ?? 0.25);
  return [base, c, tip];
}

function hash(x, y) {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function ringColorFn(ring, mainHex) {
  const [base, mid, tip] = ringPalette(ring, mainHex);
  const midAt = ring.midAt ?? 0.4;
  const tipFrom = ring.tipFrom ?? 0.75;
  const tipAmount = ring.tipAmount ?? 0.6;
  const eye = ring.eye && { c: toColor(ring.eye.color), until: ring.eye.until ?? 0.3, soft: ring.eye.soft ?? 0.08 };
  const edge = ring.edge && { c: toColor(ring.edge.color), w: ring.edge.width ?? 0.3 };
  const stripe = ring.stripe && { c: toColor(ring.stripe.color), w: ring.stripe.width ?? 0.15, until: ring.stripe.until ?? 1 };
  const spot = toColor(ring.spot ?? '#2a0510');
  return (s, u) => {
    const col = base.clone().lerp(mid, smoothstep(0, midAt, s)).lerp(tip, smoothstep(tipFrom, 1, s) * tipAmount);
    if (stripe && s < stripe.until) col.lerp(stripe.c, 1 - smoothstep(stripe.w * 0.5, stripe.w, Math.abs(u)));
    if (edge) col.lerp(edge.c, smoothstep(1 - edge.w, 1 - edge.w * 0.4, Math.abs(u)));
    if (eye) col.lerp(eye.c, 1 - smoothstep(eye.until - eye.soft, eye.until + eye.soft, s));
    if (ring.pattern === 'checker') {
      const k = (Math.floor(s * 9) + Math.floor((u + 1) * 3.5)) % 2;
      if (k) col.multiplyScalar(0.4);
    } else if (ring.pattern === 'spots') {
      if (s > 0.12 && s < 0.8 && hash(Math.floor(s * 14), Math.floor((u + 1) * 5)) > 0.62) col.lerp(spot, 0.85);
    }
    return col;
  };
}

// ---------- Cœurs (centres) ----------

function discColorFn(c) {
  const a = toColor(c.color ?? '#f2b30b');
  const edge = toColor(c.edge ?? c.color ?? '#f2b30b');
  const b = toColor(c.color2 ?? '#6b3a05');
  const pattern = {
    seeds: seedPattern,
    plain: () => 0,
    rings: (d) => smoothstep(0.2, 0.8, Math.sin(d * 38)),
    holes: (d, th) => (d < 0.85 ? smoothstep(0.55, 0.85, Math.sin(7 * th + 9 * d) * Math.sin(5 * th - 7 * d)) : 0),
    rays: (d, th) => smoothstep(0.3, 0.9, Math.sin(th * 14)),
    fuzz: (d, th) => hash(Math.floor(th * 30), Math.floor(d * 20)),
    scales: (d, th) => smoothstep(0.2, 0.7, Math.sin(th * 13 + d * 22) * Math.sin(th * 13 - d * 22)),
  }[c.pattern ?? 'plain'];
  return (d, th) => a.clone().lerp(edge, smoothstep(0.3, 1, d)).lerp(b, pattern(d, th) * (c.patternAmount ?? 0.8));
}

function buildCenter(c) {
  let obj;
  let anim = (o, b) => o.scale.setScalar(lerp(0.6, 1, smoothstep(0, 0.8, b)));

  if (c.type === 'disc') {
    obj = createDisc({ radius: c.radius ?? 0.12, dome: c.dome ?? 0.5, colorFn: discColorFn(c), segW: 96, segH: 24 });
  } else if (c.type === 'ball') {
    // Boule : cœur bombé, cactus, involucre de chardon…
    const r = c.radius ?? 0.1;
    const geo = new THREE.SphereGeometry(r, 48, 24);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const colorFn = discColorFn(c);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const th = Math.atan2(v.z, v.x);
      const d = Math.acos(THREE.MathUtils.clamp(v.y / r, -1, 1)) / Math.PI; // 0 = haut, 1 = bas
      let k = 1;
      if (c.ribs) k += c.ribs * Math.cos(th * (c.ribCount ?? 12));
      if (c.bumps) k += c.bumps * hash(Math.floor(th * 20), Math.floor(d * 14));
      v.multiplyScalar(k);
      pos.setXYZ(i, v.x, v.y, v.z);
      const col = colorFn(d, th);
      colors.set([col.r, col.g, col.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    obj = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }));
    obj.scale.y = c.squash ?? 1;
    const sy = c.squash ?? 1;
    anim = (o, b) => {
      const s = lerp(0.7, 1, smoothstep(0, 0.8, b));
      o.scale.set(s, s * sy, s);
    };
  } else if (c.type === 'spadix') {
    // Colonne centrale (calla, anthurium, hibiscus, pistil).
    const L = c.length ?? 0.3;
    const r = c.radius ?? 0.03;
    const geo = new THREE.CylinderGeometry(r * (c.taper ?? 0.7), r, L, 12, 8);
    geo.translate(0, L / 2, 0);
    const pos = geo.attributes.position;
    const a = toColor(c.color ?? '#ffd21a');
    const tip = toColor(c.tip ?? c.color ?? '#ffd21a');
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const col = a.clone().lerp(tip, smoothstep(0.5, 1, pos.getY(i) / L));
      colors.set([col.r, col.g, col.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    obj = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }));
    obj.rotation.x = c.tilt ?? 0;
    anim = (o, b) => o.scale.setScalar(lerp(0.4, 1, smoothstep(0.1, 0.9, b)));
  } else if (c.type === 'cup') {
    // Coupe / couronne (jonquille, rafflesia, calice).
    const segA = 48;
    const segV = 8;
    const r0 = c.radius ?? 0.06;
    const r1 = c.r1 ?? r0 * 1.6;
    const h = c.height ?? 0.2;
    const ruffle = c.ruffle ?? 0;
    const freq = c.freq ?? 10;
    const positions = [];
    const colors = [];
    const index = [];
    const a = toColor(c.color ?? '#ff9a12');
    const rim = toColor(c.rim ?? c.color ?? '#ff9a12');
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segA; i++) {
        const th = (i / segA) * Math.PI * 2;
        const rr = lerp(r0, r1, Math.pow(v, c.flare ?? 1)) + ruffle * Math.sin(th * freq) * v * v;
        positions.push(Math.cos(th) * rr, v * h, Math.sin(th) * rr);
        const col = a.clone().lerp(rim, smoothstep(0.5, 1, v));
        colors.push(col.r, col.g, col.b);
        if (i < segA && j < segV) {
          const p = j * (segA + 1) + i;
          index.push(p, p + segA + 1, p + 1, p + 1, p + segA + 1, p + segA + 2);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    obj = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide }));
    anim = (o, b) => {
      const t = smoothstep(0.1, 0.9, b);
      o.scale.set(lerp(0.6, 1, t), lerp(0.25, 1, t), lerp(0.6, 1, t));
    };
  } else if (c.type === 'stamens') {
    // Étamines : filaments fins + anthères (petites boules) au bout.
    const count = c.count ?? 30;
    const len = c.length ?? 0.12;
    const tilt = c.tilt ?? 0.6;
    const [smin, smax] = c.spread ?? [0.4, 1];
    const size = c.size ?? 0.018;
    const fil = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(1, 1, 1, 4).translate(0, 0.5, 0),
      new THREE.MeshStandardMaterial({ color: toColor(c.color ?? '#f0e8a0'), roughness: 0.6 }),
      count,
    );
    const anth = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 6, 4),
      new THREE.MeshStandardMaterial({ color: toColor(c.tip ?? '#ffd21a'), roughness: 0.5 }),
      count,
    );
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const dir = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const az = i * GOLDEN + Math.random() * 0.3;
      const sp = tilt * lerp(smin, smax, Math.random());
      const l = len * (0.8 + Math.random() * 0.4);
      dir.set(Math.sin(sp) * Math.cos(az), Math.cos(sp), Math.sin(sp) * Math.sin(az));
      q.setFromUnitVectors(UP, dir);
      m.compose(new THREE.Vector3(0, 0, 0), q, new THREE.Vector3(c.thickness ?? 0.005, l, c.thickness ?? 0.005));
      fil.setMatrixAt(i, m);
      m.compose(dir.clone().multiplyScalar(l), q, new THREE.Vector3(size, size * 1.4, size));
      anth.setMatrixAt(i, m);
    }
    obj = new THREE.Group();
    obj.add(fil, anth);
    anim = (o, b) => o.scale.setScalar(lerp(0.15, 1, smoothstep(0.25, 1, b)));
  }

  obj.position.set(...(c.position ?? [0, c.y ?? 0, 0]));
  // static : la pièce garde sa taille pendant l'éclosion (calice, cactus…).
  if (c.static) anim = () => {};
  return { obj, anim };
}

// ---------- Tête de fleur ----------

function buildHead(head, ctx) {
  const group = new THREE.Group();
  const mat = petalMaterial();
  const petals = [];

  (head.rings ?? []).forEach((ring, ri) => {
    const n = ring.n ?? 5;
    const offset = ring.offset ?? ri * GOLDEN;
    const colorFn = ringColorFn(ring, ctx.color);
    for (let k = 0; k < n; k++) {
      const az =
        ring.arc != null
          ? (ring.arcCenter ?? 0) + ring.arc * ((k + 0.5) / n - 0.5)
          : offset + (k / n) * Math.PI * 2 + (Math.random() - 0.5) * (ring.azJitter ?? 0.08);
      const p = new Petal({
        length: (ring.length ?? 0.5) * (1 + (Math.random() - 0.5) * (ring.jitter ?? 0.08)),
        width: ring.width ?? 0.2,
        r0: ring.r0 ?? 0.03,
        azimuth: az,
        widthFn: SHAPES[ring.shape ?? 'rounded'],
        maxSpan: ring.maxSpan ?? Math.min((Math.PI / n) * 1.6, 1.4),
        minSpan: ring.minSpan ?? 0.45,
        cupLift: ring.cupLift ?? 0.15,
        ruffle: ring.ruffle ?? 0,
        ruffleFreq: ring.ruffleFreq ?? 3,
        colorFn,
        segU: ring.segU ?? ctx.segU,
        segS: ring.segS ?? ctx.segS,
      });
      const mesh = new THREE.Mesh(p.geometry, mat);
      mesh.position.y = ring.y ?? 0;
      group.add(mesh);
      petals.push({ p, ring, phase: Math.random() * Math.PI * 2, tj: (Math.random() - 0.5) * (ring.tiltJitter ?? 0.1) });
    }
  });

  const centers = (head.centers ?? []).map((c) => {
    const built = buildCenter(c);
    group.add(built.obj);
    return built;
  });

  function update(bloom, time, breathe) {
    for (const { p, ring, phase, tj } of petals) {
      const d = ring.delay ?? 0;
      const t = smoothstep(d, Math.min(1, d + (ring.span ?? 0.65)), bloom);
      const closed = ring.closed ?? [0.3, -0.8];
      const open = ring.open ?? [1.0, 0.4];
      const grow = ring.grow ?? [0.8, 1.1];
      const br = breathe ? Math.sin(time * 0.9 + phase) * 0.025 * t : 0;
      p.update(lerp(closed[0], open[0], t) + tj * t + br, lerp(closed[1], open[1], t), t, lerp(grow[0], grow[1], t));
    }
    for (const { obj, anim } of centers) anim(obj, bloom);
    group.scale.setScalar((head.scale ?? 1) * lerp(0.85, 1, smoothstep(0, 0.8, bloom)));
  }

  function setColor(hex) {
    const cache = new Map();
    for (const { p, ring } of petals) {
      if (Array.isArray(ring.color)) continue;
      if (!cache.has(ring)) cache.set(ring, ringColorFn(ring, hex));
      p.recolor(cache.get(ring));
    }
  }

  return { group, update, setColor };
}

// ---------- Disposition des têtes (une seule, épi, boule) ----------

function placeHeads(spec, root, ctx) {
  const layout = spec.layout ?? { type: 'single' };
  const head = spec.head;
  const nodes = [];

  const add = (position, setRotation, scale, delay) => {
    const h = buildHead(head, ctx);
    const node = new THREE.Group();
    node.position.copy(position);
    setRotation(node);
    node.scale.setScalar(scale);
    node.add(h.group);
    root.add(node);
    nodes.push({ h, delay });
  };

  if (layout.type === 'spike') {
    // Épi : fleurs le long du haut de la tige (lavande, digitale, muguet…).
    const count = layout.count ?? 10;
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : i / (count - 1); // 0 = bas, 1 = haut
      const y = lerp(layout.bottom ?? -0.8, layout.top ?? 0, f);
      const az = (layout.rotY ?? 0) + i * GOLDEN * (layout.twist ?? 1);
      const off = layout.offset ?? 0.05;
      add(
        new THREE.Vector3(Math.sin(az) * off, y, Math.cos(az) * off),
        (n) => {
          n.rotation.order = 'YXZ';
          n.rotation.set(layout.tilt ?? 1.2, az, 0);
        },
        lerp(layout.scaleBottom ?? 1, layout.scaleTop ?? 0.6, f),
        (layout.topFirst ? 1 - f : f) * 0.45,
      );
    }
  } else if (layout.type === 'ball') {
    // Boule / ombelle : fleurs réparties sur une sphère (hortensia, allium, agapanthe…).
    const count = layout.count ?? 40;
    const R = layout.radius ?? 0.35;
    const center = new THREE.Vector3(0, layout.y ?? R * 0.9, 0);
    const minY = layout.minY ?? -0.6;
    const stalks = [];
    // Répartition de Fibonacci sur la calotte entre y=1 (haut) et y=minY.
    for (let i = 0; i < count; i++) {
      const yy = 1 - ((i + 0.5) / count) * (1 - minY);
      const rr = Math.sqrt(Math.max(0, 1 - yy * yy));
      const th = i * GOLDEN;
      const dir = new THREE.Vector3(Math.cos(th) * rr, yy, Math.sin(th) * rr);
      const pos = center.clone().addScaledVector(dir, R * (0.9 + Math.random() * 0.15));
      add(pos, (n) => n.quaternion.setFromUnitVectors(UP, dir), layout.scale ?? 1, Math.random() * 0.35);
      if (layout.pedicels) stalks.push(pos);
    }
    if (stalks.length) {
      const mat = new THREE.MeshStandardMaterial({ color: toColor(layout.pedicelColor ?? '#3f9a35'), roughness: 0.6 });
      for (const p of stalks) {
        const len = p.length();
        const geo = new THREE.CylinderGeometry(0.008, 0.008, len, 4).translate(0, len / 2, 0);
        const m = new THREE.Mesh(geo, mat);
        m.quaternion.setFromUnitVectors(UP, p.clone().normalize());
        root.add(m);
      }
    }
  } else {
    add(
      new THREE.Vector3(...(head.offset ?? [0, 0, 0])),
      (n) => {
        n.rotation.order = 'YXZ';
        n.rotation.set(head.tilt ?? 0, head.rotY ?? 0, 0);
      },
      1,
      0,
    );
  }
  return { nodes, single: layout.type !== 'spike' && layout.type !== 'ball' };
}

// ---------- Fleur complète ----------

export function createFromSpec(spec) {
  const group = new THREE.Group();
  const multi = spec.layout && spec.layout.type !== 'single';
  const ctx = {
    color: spec.color,
    segU: spec.segU ?? (multi ? 5 : 12),
    segS: spec.segS ?? (multi ? 7 : 14),
  };

  const { nodes, single } = placeHeads(spec, group, ctx);

  if (spec.stem !== null) group.add(createStem({ height: 2.4, radius: 0.03, color: '#2f9a30', wobble: 0.03, ...(spec.stem ?? {}) }));

  const leafMat = petalMaterial();
  for (const l of spec.leaves ?? []) {
    group.add(
      createLeaf({
        length: l.length ?? 0.5,
        width: l.width ?? 0.15,
        tilt: l.tilt ?? 1.0,
        curl: l.curl ?? 0.5,
        y: l.y ?? -1.2,
        rotY: l.rotY ?? 0,
        widthFn: SHAPES[l.shape ?? 'pointed'],
        colorFn: greenColor(...(l.color ?? ['#0a3a0c', '#3fa832'])),
        material: leafMat,
      }),
    );
  }

  for (const c of spec.extras ?? []) group.add(buildCenter(c).obj);

  let lastBloom = -1;
  function update(bloom, time = 0) {
    // Les fleurs à plusieurs têtes ne respirent pas : on ne recalcule que si l'éclosion bouge.
    if (!single && Math.abs(bloom - lastBloom) < 1e-5) return;
    lastBloom = bloom;
    for (const { h, delay } of nodes) {
      const b = single ? bloom : smoothstep(delay, delay + 0.55, bloom);
      h.update(b, time, single);
    }
  }

  function setColor(hex) {
    ctx.color = hex;
    for (const { h } of nodes) h.setColor(hex);
    lastBloom = -1;
  }

  update(0, 0);
  return {
    object: group,
    update,
    setColor: spec.color ? setColor : null,
    focus: new THREE.Vector3(0, spec.focus ?? 0.1, 0),
  };
}

/** Transforme une description en entrée du catalogue. */
export function fromSpec(spec, group) {
  return {
    id: spec.id,
    name: spec.name,
    group,
    color: spec.color ?? null,
    bloomDuration: spec.duration ?? 8,
    radius: spec.radius ?? 1.0,
    create: () => createFromSpec(spec),
  };
}
