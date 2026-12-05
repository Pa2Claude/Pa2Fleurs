import * as THREE from 'three';

/**
 * Pétale paramétrique réutilisable par toutes les fleurs.
 *
 * Le pétale part de l'axe de la fleur à la distance `r0`, monte en suivant une
 * « colonne vertébrale » courbée (angle = tilt + curl * s²), et sa largeur
 * s'enroule autour de l'axe central comme une vraie corolle.
 *
 * Repère local : Y = haut, Z = vers l'extérieur, X = tangent.
 */
export class Petal {
  constructor({
    length = 1,
    width = 0.5,
    r0 = 0.05,
    azimuth = 0,
    widthFn = roundedWidth,
    maxSpan = Math.PI / 3,
    minSpan = 0.5,
    cupLift = 0.15,
    ruffle = 0, // ondulation des bords (pivoine, œillet, coquelicot…)
    ruffleFreq = 3,
    colorFn = () => new THREE.Color(1, 0, 0),
    segU = 14,
    segS = 18,
  } = {}) {
    Object.assign(this, { length, width, r0, azimuth, widthFn, maxSpan, minSpan, cupLift, ruffle, ruffleFreq, segU, segS });
    this.ruffleSeed = Math.random() * 2;

    const cols = segU + 1;
    const rows = segS + 1;
    const count = cols * rows;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const indices = [];
    for (let j = 0; j < segS; j++) {
      for (let i = 0; i < segU; i++) {
        const a = j * cols + i;
        const b = a + 1;
        const d = a + cols;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
    geo.setIndex(indices);
    // Sphère englobante fixe : évite de la recalculer à chaque image.
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    this.geometry = geo;

    this._spineY = new Float32Array(rows);
    this._spineZ = new Float32Array(rows);
    this._spineA = new Float32Array(rows);

    this.recolor(colorFn);
  }

  /** Recalcule les couleurs du pétale (utilisé par le choix de couleur). */
  recolor(colorFn) {
    const { segU, segS } = this;
    const colors = this.geometry.attributes.color.array;
    const cols = segU + 1;
    for (let j = 0; j <= segS; j++) {
      const s = j / segS;
      for (let i = 0; i <= segU; i++) {
        const u = (i / segU) * 2 - 1;
        const c = colorFn(s, u);
        const k = (j * cols + i) * 3;
        colors[k] = c.r;
        colors[k + 1] = c.g;
        colors[k + 2] = c.b;
      }
    }
    this.geometry.attributes.color.needsUpdate = true;
  }

  /**
   * Recalcule la forme.
   * @param {number} tilt  angle de départ (rad) depuis la verticale, + = vers l'extérieur
   * @param {number} curl  courbure ajoutée vers la pointe (rad), + = s'enroule vers l'extérieur
   * @param {number} open  0..1, sert à creuser le pétale quand il s'ouvre
   */
  update(tilt, curl, open = 1, widthScale = 1) {
    const { segU, segS, length, r0, azimuth, widthFn, maxSpan, minSpan, cupLift, ruffle, ruffleFreq, ruffleSeed } = this;
    const width = this.width * widthScale;
    const pos = this.geometry.attributes.position.array;
    const ds = length / segS;

    // Colonne vertébrale du pétale (intégration pas à pas).
    let y = 0;
    let z = r0;
    for (let j = 0; j <= segS; j++) {
      const s = j / segS;
      const a = tilt + curl * s * s;
      this._spineY[j] = y;
      this._spineZ[j] = z;
      this._spineA[j] = a;
      y += Math.cos(a) * ds;
      z += Math.sin(a) * ds;
    }

    const cosAz = Math.cos(azimuth);
    const sinAz = Math.sin(azimuth);
    const cols = segU + 1;

    for (let j = 0; j <= segS; j++) {
      const s = j / segS;
      const sy = this._spineY[j];
      const sz = this._spineZ[j];
      const sa = this._spineA[j];
      // Normale « intérieure » du pétale (vers l'axe quand il est droit,
      // vers le haut quand il est à plat) : c'est de ce côté que les bords se creusent.
      const ny = Math.sin(sa);
      const nz = -Math.cos(sa);
      const R = Math.max(sz, 0.035);
      const half = Math.max(width * widthFn(s), 1e-4);
      // Angle d'enroulement : épouse l'axe quand c'est possible, sinon le
      // pétale s'aplatit (et chevauche ses voisins) mais garde sa vraie largeur.
      const span = Math.min(Math.max(half / R, minSpan), maxSpan);
      const Rc = half / span;
      const ruf = ruffle * width * Math.pow(s, 1.5) * (0.3 + 0.7 * open);

      for (let i = 0; i <= segU; i++) {
        const u = (i / segU) * 2 - 1;
        const phi = u * span;
        // Bords du pétale creusés le long de sa normale (forme en cuillère).
        let depth = Rc * (1 - Math.cos(phi)) + cupLift * open * u * u * s * width;
        if (ruf) depth += ruf * Math.sin((u * ruffleFreq + ruffleSeed) * Math.PI);
        const lx = Rc * Math.sin(phi);
        const ly = sy + depth * ny;
        const lz = sz + depth * nz;

        const k = (j * cols + i) * 3;
        pos[k] = lx * cosAz + lz * sinAz;
        pos[k + 1] = ly;
        pos[k + 2] = -lx * sinAz + lz * cosAz;
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }
}

/** Pétale de rose : étroit à la base, large et arrondi au bout. */
export function roundedWidth(s) {
  const base = 0.16;
  const peak = 0.62;
  const shape =
    s < peak
      ? Math.pow(Math.sin((Math.PI / 2) * (s / peak)), 0.75)
      : Math.pow(Math.max(1 - Math.pow((s - peak) / (1 - peak), 2.4), 0), 0.5);
  return base * (1 - s) + (1 - base * (1 - s)) * shape;
}

/** Sépale / feuille pointue. */
export function pointedWidth(s) {
  return Math.pow(Math.sin(Math.PI * Math.min(s * 0.92 + 0.08, 1)), 0.8) * (1 - s * 0.6);
}

/**
 * Bibliothèque de formes de pétales : largeur (0..1) en fonction de la
 * position s le long du pétale (0 = base, 1 = pointe).
 */
export const SHAPES = {
  rounded: roundedWidth,
  pointed: pointedWidth,
  // Long ruban (marguerite, gerbera).
  strap: (s) => (s < 0.15 ? 0.35 + 0.65 * (s / 0.15) : 1) * (s > 0.82 ? Math.sqrt(Math.max(1 - ((s - 0.82) / 0.18) ** 2, 0)) : 1),
  // Étroit et pointu (lys, nénuphar).
  lance: (s) => Math.pow(Math.sin(Math.PI * Math.min(s * 0.95 + 0.05, 1)), 0.7) * (1 - 0.25 * s),
  // Presque rond (coquelicot, anémone, pensée).
  broad: (s) => Math.max(Math.sqrt(Math.max(0, 1 - ((s - 0.5) / 0.5) ** 2)), 0.25 * (1 - s)),
  // En spatule, large au bout (cosmos, œillet).
  spatula: (s) =>
    s < 0.72 ? 0.18 + 0.82 * Math.pow(Math.sin(((Math.PI / 2) * s) / 0.72), 1.3) : Math.sqrt(Math.max(0, 1 - ((s - 0.72) / 0.28) ** 2)),
  // Large puis pointu (magnolia, lotus, calla).
  spathe: (s) => (s < 0.45 ? 0.3 + 0.7 * Math.sin(((Math.PI / 2) * s) / 0.45) : Math.pow(Math.max(0, 1 - (s - 0.45) / 0.55), 0.6)),
  // Tube avec un lobe au bout (clochettes, digitale).
  tube: (s) => (s < 0.7 ? 1 : 0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ((s - 0.7) / 0.3) ** 2))),
  // Filament fin (passiflore, nigelle, chardon).
  needle: (s) => 1 - 0.7 * s,
};

export const smoothstep = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export const lerp = (a, b, t) => a + (b - a) * t;
