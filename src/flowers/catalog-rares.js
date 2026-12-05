import { layers, sepals, GREEN } from './builder.js';

/**
 * Fleurs rares, étonnantes ou « de niche ».
 * color: null = couleur fixe (non modifiable), comme pour le tournesol.
 */

const DARK_LEAF = ['#06280c', '#2f7a2a'];

export const RARES = [
  {
    id: 'passiflore',
    name: 'Passiflore',
    color: '#e8e4f8',
    radius: 1.0,
    head: {
      tilt: 0.6,
      rings: [
        { n: 10, length: 0.42, width: 0.12, shape: 'spathe', r0: 0.05, closed: [0.2, -0.6], open: [1.55, 0.1], minSpan: 0.4, tipLight: 0.3 },
        // Couronne de filaments rayés violet / blanc / violet.
        { n: 70, length: 0.32, width: 0.02, shape: 'needle', r0: 0.06, y: 0.01, closed: [0.1, -0.2], open: [1.45, 0.25], color: ['#3a0a5a', '#ffffff', '#5b2ab8'], midAt: 0.5, tipFrom: 0.55, tipAmount: 1, delay: 0.15, minSpan: 0.05, maxSpan: 0.2, cupLift: 0, segU: 2, segS: 8, azJitter: 0.04 },
      ],
      centers: [
        { type: 'spadix', length: 0.2, radius: 0.025, color: '#a8d06a', tip: '#c8e08a' },
        { type: 'stamens', count: 5, length: 0.1, tilt: 1.4, spread: [1, 1], color: '#a8d06a', tip: '#e8d34a', size: 0.03, y: 0.18 },
      ],
    },
    stem: { radius: 0.02, wobble: 0.15 },
    leaves: [{ shape: 'spathe', length: 0.4, width: 0.18, tilt: 1.2, y: -0.8, rotY: 1.0, color: DARK_LEAF }],
  },
  {
    id: 'strelitzia',
    name: 'Oiseau de paradis',
    color: null,
    radius: 0.85,
    focus: 0.2,
    head: {
      scale: 1.8,
      rings: [
        // Éventail de pétales orange dressés + langue bleue.
        { n: 3, arc: 0.7, arcCenter: -0.3, length: 0.6, width: 0.08, shape: 'lance', r0: 0.02, closed: [0.05, 0], open: [0.35, -0.1], color: ['#e85a0a', '#ff8a1a', '#ffb02e'], minSpan: 0.4 },
        { n: 2, arc: 0.3, arcCenter: 0.2, length: 0.4, width: 0.05, shape: 'lance', r0: 0.02, closed: [0.05, 0], open: [0.6, 0.2], color: ['#1a2a8a', '#2a4ae0', '#6a8af0'], delay: 0.15, minSpan: 0.6 },
      ],
      // Bec (spathe) horizontal vert-violet.
      centers: [{ type: 'spadix', length: 0.75, radius: 0.055, taper: 0.15, color: '#2f6b4a', tip: '#7a2a5a', tilt: 1.45, position: [0, -0.04, -0.15] }],
    },
    stem: { color: '#3d7a4a', radius: 0.04 },
    leaves: [
      { shape: 'spathe', length: 0.9, width: 0.25, tilt: 0.35, curl: 0.3, y: -2.2, rotY: 0.6, color: ['#123a22', '#4a8a5a'] },
      { shape: 'spathe', length: 0.8, width: 0.22, tilt: 0.4, curl: 0.3, y: -2.3, rotY: 3.6, color: ['#123a22', '#4a8a5a'] },
    ],
  },
  {
    id: 'protea',
    name: 'Protéa royale',
    color: '#f08cae',
    radius: 1.0,
    head: {
      tilt: 0.25,
      rings: layers(
        5,
        { n: 10, length: 0.35, width: 0.07, r0: 0.12, closed: [0.05, -0.2], open: [0.25, -0.35], delay: 0.3 },
        { n: 16, length: 0.5, width: 0.1, r0: 0.16, closed: [0.2, -0.3], open: [0.85, 0.05], delay: 0 },
        { shape: 'lance', minSpan: 0.7, tipLight: 0.35, segU: 5, segS: 10 },
      ),
      centers: [{ type: 'ball', radius: 0.18, squash: 0.75, color: '#f5e6e6', color2: '#c898b0', pattern: 'fuzz', bumps: 0.08, y: 0.05 }],
    },
    stem: { color: '#6a3a2a', radius: 0.045 },
    leaves: [{ shape: 'spathe', length: 0.45, width: 0.14, tilt: 1.0, y: -0.7, rotY: 2.0, color: ['#1a3a22', '#5a7a5a'] }],
  },
  {
    id: 'ancolie',
    name: 'Ancolie',
    color: '#5a7be8',
    radius: 0.8,
    head: {
      tilt: 2.5,
      offset: [0.06, 0.06, 0],
      rings: [
        { n: 5, length: 0.32, width: 0.13, shape: 'spathe', closed: [0.3, -0.6], open: [1.3, 0.2], minSpan: 0.4 },
        // Éperons : longs tubes qui partent vers l'arrière.
        { n: 5, offset: Math.PI / 5, length: 0.4, width: 0.05, shape: 'needle', closed: [0.2, 0], open: [2.85, 0.35], minSpan: 0.8, delay: 0.1 },
        { n: 5, offset: Math.PI / 5, length: 0.2, width: 0.08, shape: 'spatula', color: ['#f5f5ff', '#ffffff', '#fffbe0'], closed: [0.1, -0.3], open: [0.4, -0.2], minSpan: 1.0, delay: 0.15 },
      ].map((r) => ({ r0: 0.03, tipLight: 0.3, ...r })),
      centers: [{ type: 'stamens', count: 20, length: 0.15, tilt: 0.15, color: '#ffe24a', tip: '#ffd21a' }],
    },
    stem: { radius: 0.018, wobble: 0.1 },
    leaves: [{ shape: 'broad', length: 0.25, width: 0.12, tilt: 1.2, y: -1.8, rotY: 1.0, color: ['#2a5a4a', '#7aa89a'] }],
  },
  {
    id: 'fuchsia',
    name: 'Fuchsia',
    color: '#7a2fc0',
    radius: 0.75,
    focus: 0.05,
    head: {
      tilt: Math.PI,
      rings: [
        { n: 4, length: 0.18, width: 0.05, shape: 'tube', color: ['#c8103a', '#e8174a', '#e8174a'], closed: [0.05, 0], open: [0.05, 0], minSpan: 1.4 },
        { n: 4, length: 0.35, width: 0.09, shape: 'lance', y: 0.16, color: ['#c8103a', '#e8174a', '#ff5a7a'], closed: [0.1, -0.4], open: [2.2, 0.6] },
        { n: 4, offset: Math.PI / 4, length: 0.3, width: 0.12, shape: 'broad', y: 0.14, closed: [0.05, -0.6], open: [0.25, 0.1], minSpan: 1.2, ruffle: 0.04, delay: 0.1 },
      ].map((r) => ({ r0: 0.03, tipLight: 0.2, ...r })),
      centers: [
        { type: 'stamens', count: 8, length: 0.4, tilt: 0.15, color: '#e8174a', tip: '#f0c0d0', y: 0.2 },
        { type: 'spadix', length: 0.55, radius: 0.008, color: '#f0d0e0', tip: '#ffffff', y: 0.15 },
      ],
    },
    // Suspendue : la tige monte au-dessus de la fleur.
    stem: { dir: 1, height: 0.9, radius: 0.015, color: '#7a3a3a', wobble: 0.15 },
    leaves: [
      { shape: 'spathe', length: 0.3, width: 0.12, tilt: 1.8, curl: 0.3, y: 0.5, rotY: 0.6, color: DARK_LEAF },
      { shape: 'spathe', length: 0.3, width: 0.12, tilt: 1.8, curl: 0.3, y: 0.55, rotY: 3.7, color: DARK_LEAF },
    ],
  },
  {
    id: 'perce-neige',
    name: 'Perce-neige',
    color: '#ffffff',
    radius: 0.6,
    head: {
      tilt: 2.6,
      offset: [0.08, 0.05, 0],
      rings: [
        { n: 3, length: 0.36, width: 0.13, shape: 'spathe', closed: [0.15, -0.4], open: [0.7, -0.1], minSpan: 0.9, tipLight: 0, base: '#e8f0e0' },
        { n: 3, offset: Math.PI / 3, length: 0.18, width: 0.08, shape: 'broad', color: ['#ffffff', '#ffffff', '#3fa832'], tipFrom: 0.6, tipAmount: 1, closed: [0.1, -0.2], open: [0.25, -0.2], minSpan: 1.2 },
      ].map((r) => ({ r0: 0.03, ...r })),
      centers: [{ type: 'ball', radius: 0.04, color: '#3fa832', static: true }],
    },
    stem: { radius: 0.014, color: '#5a9a6a' },
    leaves: [0, 1].map((i) => ({ shape: 'strap', length: 0.8, width: 0.04, tilt: 0.15, curl: 0.3, y: -2.3, rotY: i * 3, color: ['#2a5a4a', '#7aa89a'] })),
  },
  {
    id: 'muguet',
    name: 'Muguet',
    color: '#ffffff',
    radius: 0.7,
    focus: -0.3,
    layout: { type: 'spike', count: 9, bottom: -0.55, top: 0.05, offset: 0.09, tilt: 2.7, rotY: 0.3, twist: 0.12, scaleBottom: 1, scaleTop: 0.55 },
    head: {
      rings: [{ n: 6, length: 0.11, width: 0.065, shape: 'tube', r0: 0.03, closed: [0.3, -0.9], open: [0.5, 0.9], minSpan: 0.9, base: '#f0f5e8', tipLight: 0 }],
    },
    stem: { radius: 0.012, color: '#4a9a4a', wobble: 0.06 },
    leaves: [
      { shape: 'spathe', length: 1.2, width: 0.25, tilt: 0.25, curl: 0.2, y: -2.3, rotY: 1.2 },
      { shape: 'spathe', length: 1.1, width: 0.22, tilt: 0.3, curl: 0.25, y: -2.3, rotY: 4.3 },
    ],
  },
  {
    id: 'digitale',
    name: 'Digitale',
    color: '#c4458f',
    radius: 0.8,
    focus: -0.1,
    layout: { type: 'spike', count: 14, bottom: -0.7, top: 0.35, offset: 0.06, tilt: 1.75, twist: 0.35, scaleBottom: 1, scaleTop: 0.5 },
    head: {
      rings: [{ n: 5, length: 0.24, width: 0.08, shape: 'tube', r0: 0.035, closed: [0.1, -0.3], open: [0.25, 0.5], minSpan: 1.0, pattern: 'spots', spot: '#4a0f2c', base: '#f5e0ec', midAt: 0.5, tipLight: 0.1 }],
    },
    stem: { top: 0.45, height: 2.8, radius: 0.025 },
    leaves: [
      { shape: 'spathe', length: 0.6, width: 0.2, tilt: 1.2, y: -2.2, rotY: 0.5 },
      { shape: 'spathe', length: 0.55, width: 0.18, tilt: 1.2, y: -2.25, rotY: 3.4 },
    ],
  },
  {
    id: 'fritillaire',
    name: 'Fritillaire pintade',
    color: '#7a2f6b',
    radius: 0.6,
    head: {
      tilt: 2.7,
      offset: [0.1, 0.0, 0],
      rings: [{ n: 6, length: 0.4, width: 0.14, shape: 'spathe', r0: 0.03, closed: [0.1, -0.2], open: [0.35, -0.15], minSpan: 1.0, pattern: 'checker', tipLight: 0.1 }],
      centers: [{ type: 'ball', radius: 0.035, color: '#3fa832', static: true }],
    },
    stem: { radius: 0.014, wobble: 0.08 },
    leaves: [0, 1, 2].map((i) => ({ shape: 'strap', length: 0.5, width: 0.025, tilt: 0.6, curl: 0.4, y: -0.8 - i * 0.4, rotY: i * 2.1 })),
  },
  {
    id: 'edelweiss',
    name: 'Edelweiss',
    color: '#f2f2ec',
    radius: 0.7,
    head: {
      tilt: 0.3,
      rings: [
        { n: 7, length: 0.3, width: 0.1, r0: 0.08, open: [1.5, 0.1] },
        { n: 5, length: 0.2, width: 0.08, r0: 0.07, open: [1.3, 0.1], delay: 0.1, offset: 0.3 },
      ].map((r) => ({ shape: 'lance', closed: [0.3, -0.5], minSpan: 0.3, base: '#c8d0c0', midAt: 0.5, ruffle: 0.03, ruffleFreq: 6, tipLight: 0.2, ...r })),
      centers: [{ type: 'ball', radius: 0.08, squash: 0.6, color: '#e6dca0', color2: '#a8a070', pattern: 'fuzz', bumps: 0.15 }],
    },
    stem: { color: '#a8b8a0', radius: 0.022 },
    leaves: [0, 1].map((i) => ({ shape: 'lance', length: 0.3, width: 0.06, tilt: 1.0, y: -1.2 - i * 0.4, rotY: i * 3, color: ['#7a8a78', '#c0ccb8'] })),
  },
  {
    id: 'allium',
    name: 'Allium géant',
    color: '#9b5fe0',
    radius: 0.75,
    segU: 3,
    segS: 5,
    focus: 0.3,
    layout: { type: 'ball', count: 60, radius: 0.33, minY: -0.75 },
    head: {
      rings: [{ n: 6, length: 0.11, width: 0.03, shape: 'lance', r0: 0.01, closed: [0.1, -0.2], open: [1.0, 0.3], minSpan: 0.3, tipLight: 0.35 }],
    },
    stem: { color: '#4c8a3a', radius: 0.03, height: 2.6 },
  },
  {
    id: 'hellebore',
    name: 'Hellébore',
    color: '#8a2d5a',
    radius: 0.75,
    head: {
      tilt: 1.9,
      offset: [0.05, 0.05, 0],
      rings: [{ n: 5, length: 0.38, width: 0.24, shape: 'broad', r0: 0.03, closed: [0.3, -0.8], open: [1.15, 0.0], minSpan: 0.6, pattern: 'spots', spot: '#3a0820', base: '#c8d8a0', midAt: 0.35, tipLight: 0.15 }],
      centers: [{ type: 'stamens', count: 50, length: 0.1, tilt: 0.8, color: '#f0e8a0', tip: '#ffe24a' }],
    },
    leaves: [0, 1, 2].map((i) => ({ shape: 'spathe', length: 0.4, width: 0.1, tilt: 1.3, y: -1.6, rotY: i * 2.1, color: DARK_LEAF })),
  },
  {
    id: 'cyclamen',
    name: 'Cyclamen',
    color: '#e83a8a',
    radius: 0.6,
    head: {
      tilt: 2.8,
      offset: [0.06, 0.08, 0],
      rings: [{ n: 5, length: 0.45, width: 0.13, shape: 'spathe', r0: 0.03, closed: [0.1, -0.3], open: [2.75, -0.2], minSpan: 0.4, eye: { color: '#5a0a2a', until: 0.15 }, tipLight: 0.2 }],
    },
    stem: { color: '#7a3a4a', radius: 0.014, wobble: 0.08 },
    leaves: [0, 1, 2].map((i) => ({ shape: 'broad', length: 0.3, width: 0.17, tilt: 1.4, curl: 0.1, y: -2.25, rotY: i * 2.1, color: ['#0a2a14', '#6a9a7a'] })),
  },
  {
    id: 'nigelle',
    name: 'Nigelle de Damas',
    color: '#5a8af0',
    radius: 0.8,
    head: {
      tilt: 0.3,
      rings: [
        { n: 5, length: 0.32, width: 0.17, shape: 'spathe', r0: 0.05, closed: [0.3, -0.8], open: [1.45, 0.05], minSpan: 0.4, stripe: { color: '#2a4ab0', width: 0.15 } },
        // Collerette de fils verts (« la brume »).
        { n: 24, length: 0.45, width: 0.02, shape: 'needle', r0: 0.05, y: -0.03, color: ['#2a6a3a', '#5aa060', '#8ad08a'], closed: [0.2, -0.2], open: [1.75, 0.7], minSpan: 0.02, maxSpan: 0.1, cupLift: 0, segU: 2, segS: 8 },
      ],
      centers: [
        { type: 'ball', radius: 0.04, squash: 1.4, color: '#6a9a5a', y: 0.02 },
        { type: 'stamens', count: 20, length: 0.1, tilt: 0.7, color: '#4a6a8a', tip: '#3a3a6a' },
      ],
    },
    stem: { radius: 0.016, wobble: 0.1 },
  },
  {
    id: 'chardon',
    name: 'Chardon',
    color: '#b04ad8',
    radius: 0.6,
    head: {
      rings: [
        // Pinceau violet sur une boule épineuse.
        { n: 45, length: 0.22, width: 0.022, r0: 0.06, y: 0.12, closed: [0.05, 0], open: [0.4, 0.0] },
        { n: 30, length: 0.18, width: 0.022, r0: 0.03, y: 0.12, closed: [0.02, 0], open: [0.15, 0.0], delay: 0.1 },
        { n: 16, length: 0.14, width: 0.018, r0: 0.11, y: -0.02, color: GREEN, closed: [0.6, 0], open: [1.6, 0.3] },
      ].map((r) => ({ shape: 'needle', minSpan: 0.02, maxSpan: 0.15, cupLift: 0, segU: 2, segS: 6, tipLight: 0.3, ...r })),
      centers: [{ type: 'ball', radius: 0.13, color: '#4f8a3a', color2: '#2a5a20', pattern: 'scales', static: true }],
    },
    stem: { color: '#5f8a4a', radius: 0.025 },
    leaves: [0, 1].map((i) => ({ shape: 'pointed', length: 0.45, width: 0.12, tilt: 1.0, y: -0.9 - i * 0.6, rotY: i * 3, color: ['#2a4a2a', '#7a9a7a'] })),
  },
  {
    id: 'bleuet',
    name: 'Bleuet',
    color: '#3a63e8',
    radius: 0.65,
    head: {
      tilt: 0.3,
      rings: [
        { n: 12, length: 0.25, width: 0.06, r0: 0.06, open: [1.25, 0.2] },
        { n: 8, length: 0.15, width: 0.04, r0: 0.04, open: [0.6, 0.1], delay: 0.2 },
      ].map((r) => ({ shape: 'spatula', closed: [0.2, -0.5], ruffle: 0.08, ruffleFreq: 6, minSpan: 0.9, segU: 6, segS: 8, tipLight: 0.2, ...r })),
      centers: [
        { type: 'ball', radius: 0.03, color: '#2a1a5a' },
        { type: 'ball', radius: 0.07, color: '#3f6a3a', color2: '#1a3a1a', pattern: 'scales', y: -0.06, static: true },
      ],
    },
    stem: { radius: 0.015, wobble: 0.12, color: '#5a8a6a' },
    leaves: [{ shape: 'needle', length: 0.4, width: 0.03, tilt: 0.7, y: -1.0, rotY: 0.6 }],
  },
  {
    id: 'echinacee',
    name: 'Échinacée',
    color: '#d65aa0',
    radius: 0.85,
    head: {
      tilt: 0.3,
      rings: [{ n: 14, length: 0.45, width: 0.07, shape: 'strap', r0: 0.13, closed: [0.15, -0.4], open: [2.0, 0.2], minSpan: 0.25, maxSpan: 0.5, segU: 5, segS: 10, tipLight: 0.25 }],
      centers: [{ type: 'disc', radius: 0.15, dome: 1.5, color: '#c25a0a', color2: '#ff8a1a', pattern: 'seeds' }],
    },
    leaves: [{ shape: 'spathe', length: 0.45, width: 0.1, tilt: 1.0, y: -1.2, rotY: 2.2 }],
  },
  {
    id: 'agapanthe',
    name: 'Agapanthe',
    color: '#5a7ae8',
    radius: 0.85,
    focus: 0.2,
    layout: { type: 'ball', count: 26, radius: 0.42, y: 0, minY: 0.15, pedicels: true },
    head: {
      rings: [{ n: 6, length: 0.16, width: 0.045, shape: 'lance', r0: 0.015, closed: [0.1, -0.3], open: [0.65, 0.6], minSpan: 0.6, tipLight: 0.35 }],
    },
    stem: { height: 2.6, radius: 0.025 },
    leaves: [0, 1, 2].map((i) => ({ shape: 'strap', length: 1.0, width: 0.06, tilt: 0.6, curl: 0.7, y: -2.5, rotY: i * 2.1 })),
  },
  {
    id: 'calla',
    name: 'Arum (calla)',
    color: '#f7f5ee',
    radius: 0.6,
    head: {
      tilt: 0.35,
      rings: [{ n: 1, length: 0.7, width: 0.38, shape: 'spathe', r0: 0.02, closed: [0.05, -0.1], open: [0.3, 0.8], minSpan: 2.4, maxSpan: 2.9, cupLift: 0, base: '#d8e8b0', midAt: 0.4, tipLight: 0, segU: 16, segS: 18 }],
      centers: [{ type: 'spadix', length: 0.4, radius: 0.03, color: '#ffd21a', tip: '#ffe24a' }],
    },
    stem: { color: '#3f8a3a', radius: 0.03 },
    leaves: [{ shape: 'spathe', length: 0.7, width: 0.3, tilt: 0.6, curl: 0.5, y: -2.2, rotY: 1.5 }],
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    color: '#d40f2a',
    radius: 0.7,
    head: {
      tilt: 1.0,
      rings: [{ n: 1, arc: 0, arcCenter: Math.PI, length: 0.6, width: 0.38, shape: 'broad', r0: 0.0, closed: [0.4, -0.3], open: [1.35, 0.1], minSpan: 0.3, maxSpan: 0.6, cupLift: 0, tipLight: 0.15, segU: 14, segS: 16 }],
      centers: [{ type: 'spadix', length: 0.35, radius: 0.025, color: '#f5e6c0', tip: '#ffd24a', tilt: 0.4 }],
    },
    stem: { color: '#3f7a3a', radius: 0.02 },
    leaves: [{ shape: 'spathe', length: 0.6, width: 0.28, tilt: 1.0, curl: 0.4, y: -1.4, rotY: 2.0, color: DARK_LEAF }],
  },
  {
    id: 'cactus',
    name: 'Fleur de cactus',
    color: '#ff8fc8',
    radius: 1.0,
    focus: -0.4,
    stem: null,
    head: {
      rings: layers(
        3,
        { n: 8, length: 0.45, width: 0.07, closed: [0.1, -0.2], open: [0.6, 0.3], delay: 0.2 },
        { n: 12, length: 0.6, width: 0.09, closed: [0.15, -0.25], open: [0.85, 0.45], delay: 0 },
        { shape: 'lance', r0: 0.03, base: '#ffffff', midAt: 0.7, tipLight: 0.2, minSpan: 0.5 },
      ),
      centers: [{ type: 'stamens', count: 40, length: 0.2, tilt: 0.3, color: '#ffffd0', tip: '#ffe24a' }],
    },
    // Le cactus lui-même, côtelé.
    extras: [{ type: 'ball', radius: 0.55, position: [0, -0.62, 0], color: '#2f7a3a', color2: '#a8d0a0', pattern: 'fuzz', patternAmount: 0.25, ribs: 0.06, ribCount: 12, static: true }],
  },
  {
    id: 'rafflesia',
    name: 'Rafflesia',
    color: '#b01a10',
    radius: 1.15,
    focus: -0.1,
    stem: null,
    head: {
      offset: [0, -0.15, 0],
      rings: [{ n: 5, length: 0.55, width: 0.36, shape: 'broad', r0: 0.22, closed: [0.4, -1.2], open: [1.62, 0.15], minSpan: 0.5, cupLift: 0.1, pattern: 'spots', spot: '#f0d8c0', tipLight: 0.1, segU: 12, segS: 14 }],
      centers: [
        { type: 'cup', radius: 0.2, r1: 0.24, height: 0.16, color: '#7a1008', rim: '#d8c0b0' },
        { type: 'disc', radius: 0.19, dome: 0.3, color: '#3a0a06', color2: '#6a1a10', pattern: 'seeds', y: 0.06 },
      ],
    },
  },
  {
    id: 'monotropa',
    name: 'Monotrope (plante fantôme)',
    color: null,
    radius: 0.75,
    focus: -0.5,
    head: {
      tilt: 2.4,
      offset: [0.08, 0.02, 0],
      rings: [{ n: 5, length: 0.32, width: 0.12, shape: 'spathe', r0: 0.03, closed: [0.1, -0.2], open: [0.3, -0.05], minSpan: 1.1, color: ['#d8d8e0', '#f0f0f5', '#ffffff'] }],
      centers: [{ type: 'ball', radius: 0.04, color: '#e8e8ef', static: true }],
    },
    stem: { color: '#e8e8ef', radius: 0.035, wobble: 0.06 },
    leaves: [0, 1, 2, 3].map((i) => ({ shape: 'pointed', length: 0.12, width: 0.04, tilt: 0.4, curl: 0.2, y: -0.4 - i * 0.45, rotY: i * 2.3, color: ['#c8c8d0', '#ffffff'] })),
  },
  {
    id: 'campanule',
    name: 'Campanule',
    color: '#7a6ae8',
    radius: 0.7,
    focus: -0.2,
    layout: { type: 'spike', count: 7, bottom: -0.7, top: 0.1, offset: 0.08, tilt: 2.2, twist: 0.6, scaleBottom: 1, scaleTop: 0.7 },
    head: {
      rings: [{ n: 5, length: 0.2, width: 0.08, shape: 'tube', r0: 0.04, closed: [0.2, -0.5], open: [0.45, 0.6], minSpan: 1.0, tipLight: 0.3 }],
    },
    stem: { radius: 0.016, wobble: 0.06 },
  },
  {
    id: 'pavot-bleu',
    name: "Pavot bleu de l'Himalaya",
    color: '#5aa8f5',
    radius: 0.8,
    head: {
      tilt: 1.6,
      offset: [0.05, 0.03, 0],
      rings: [{ n: 4, length: 0.42, width: 0.3, shape: 'broad', r0: 0.05, closed: [0.35, -1.0], open: [1.05, 0.0], ruffle: 0.08, ruffleFreq: 5, minSpan: 0.9, tipLight: 0.2 }],
      centers: [
        { type: 'stamens', count: 60, length: 0.1, tilt: 0.8, color: '#ffe24a', tip: '#ffd21a' },
        { type: 'spadix', length: 0.1, radius: 0.025, color: '#6a9a5a', tip: '#8aba7a' },
      ],
    },
    stem: { color: '#7a9a5a', radius: 0.02 },
    leaves: [{ shape: 'spathe', length: 0.4, width: 0.12, tilt: 1.1, y: -1.4, rotY: 1.0, color: ['#3a5a2a', '#9aba8a'] }],
  },
  {
    id: 'gloriosa',
    name: 'Lis glorieux',
    color: '#e8243a',
    radius: 0.8,
    head: {
      tilt: 2.5,
      offset: [0.05, 0.08, 0],
      rings: [{ n: 6, length: 0.55, width: 0.08, shape: 'lance', r0: 0.04, closed: [0.2, -0.4], open: [2.6, 0.4], ruffle: 0.12, ruffleFreq: 7, edge: { color: '#ffd21a', width: 0.35 }, base: '#ffd21a', midAt: 0.35, minSpan: 0.3 }],
      centers: [{ type: 'stamens', count: 6, length: 0.4, tilt: 1.4, spread: [1, 1], color: '#c8d870', tip: '#c85a1a', size: 0.03 }],
    },
    stem: { radius: 0.016, wobble: 0.12 },
    leaves: [{ shape: 'lance', length: 0.35, width: 0.06, tilt: 1.0, curl: 0.8, y: -0.6, rotY: 2.0 }],
  },
];

export { sepals };
