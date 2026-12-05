import { layers, sepals, GREEN } from './builder.js';

/**
 * Belles fleurs « classiques ». Chaque entrée est une description lue par
 * `createFromSpec` (voir builder.js pour la liste des options).
 * color : couleur par défaut des pétales (modifiable dans l'interface).
 */

const DARK_LEAF = ['#06280c', '#2f7a2a'];
const WOOD = '#5a3b22';

export const BELLES = [
  {
    id: 'pivoine',
    name: 'Pivoine',
    color: '#f28fb0',
    radius: 1.15,
    head: {
      rings: [
        ...layers(
          7,
          { n: 4, length: 0.3, width: 0.2, r0: 0.01, closed: [0.25, -0.9], open: [0.15, -0.6], delay: 0.42 },
          { n: 9, length: 0.62, width: 0.38, r0: 0.08, closed: [0.5, -1.1], open: [1.3, 0.3], delay: 0 },
          { shape: 'rounded', ruffle: 0.06, ruffleFreq: 4, minSpan: 0.6, tipLight: 0.35, segU: 10, segS: 12 },
        ),
        sepals(5, 0.22),
      ],
    },
    leaves: [
      { length: 0.6, width: 0.18, tilt: 1.0, y: -0.8, rotY: 0.5, color: DARK_LEAF },
      { length: 0.55, width: 0.16, tilt: 1.1, y: -1.3, rotY: 3.4, color: DARK_LEAF },
    ],
  },
  {
    id: 'lotus',
    name: 'Lotus',
    color: '#f06a9c',
    radius: 1.0,
    head: {
      rings: layers(
        3,
        { n: 5, length: 0.48, width: 0.2, closed: [0.2, -0.6], open: [0.3, -0.25], delay: 0.3 },
        { n: 8, length: 0.66, width: 0.25, closed: [0.35, -0.75], open: [1.05, -0.1], delay: 0 },
        { shape: 'spathe', r0: 0.06, base: '#fff0f4', midAt: 0.85, tipLight: 0, minSpan: 0.55 },
      ),
      centers: [
        { type: 'disc', radius: 0.12, dome: 0.15, color: '#c8c23a', color2: '#4a5212', pattern: 'holes', y: 0.12 },
        { type: 'cup', radius: 0.05, r1: 0.12, height: 0.12, color: '#a8b83a', rim: '#c8c23a', flare: 0.6 },
        { type: 'stamens', count: 50, length: 0.12, tilt: 0.9, color: '#ffe680', tip: '#ffc21a', y: 0.02 },
      ],
    },
    stem: { color: '#4b8f3a', radius: 0.035 },
    leaves: [{ shape: 'broad', length: 0.95, width: 0.5, tilt: 1.5, curl: -0.1, y: -1.7, rotY: 0.6, color: ['#0d3a12', '#3c8a3a'] }],
  },
  {
    id: 'nenuphar',
    name: 'Nénuphar',
    color: '#f7c6d9',
    radius: 1.15,
    focus: -0.05,
    stem: null,
    head: {
      rings: layers(
        4,
        { n: 6, length: 0.3, width: 0.09, closed: [0.15, -0.4], open: [0.45, 0.0], delay: 0.35 },
        { n: 11, length: 0.5, width: 0.12, closed: [0.3, -0.5], open: [1.5, 0.1], delay: 0 },
        { shape: 'lance', r0: 0.06, base: '#ffffff', midAt: 0.9, tipLight: 0, minSpan: 0.6, segU: 8 },
      ),
      centers: [
        { type: 'disc', radius: 0.07, dome: 0.4, color: '#ffcf2e', pattern: 'plain' },
        { type: 'stamens', count: 50, length: 0.11, tilt: 0.6, color: '#ffcf2e', tip: '#ffe680', size: 0.016 },
      ],
    },
    leaves: [
      { shape: 'broad', length: 0.7, width: 0.36, tilt: 1.57, curl: 0, y: -0.06, rotY: 0.5, color: ['#0d3a12', '#3c8a3a'] },
      { shape: 'broad', length: 0.6, width: 0.3, tilt: 1.57, curl: 0, y: -0.07, rotY: 3.0, color: ['#0d3a12', '#3c8a3a'] },
    ],
  },
  {
    id: 'lys',
    name: 'Lys',
    color: '#e8457a',
    radius: 1.0,
    head: {
      tilt: 0.45,
      rings: [
        { n: 3, length: 0.75, width: 0.17, closed: [0.2, -0.4], open: [1.05, 1.3], pattern: 'spots', spot: '#6a0a28', edge: { color: '#ffffff', width: 0.4 } },
        { n: 3, offset: Math.PI / 3, length: 0.7, width: 0.15, closed: [0.15, -0.35], open: [0.95, 1.4], delay: 0.1, pattern: 'spots', spot: '#6a0a28', edge: { color: '#ffffff', width: 0.4 } },
      ].map((r) => ({ shape: 'lance', r0: 0.03, minSpan: 0.5, base: '#f8e8a0', midAt: 0.35, ...r })),
      centers: [
        { type: 'stamens', count: 6, length: 0.5, tilt: 0.45, spread: [0.8, 1], color: '#d8e8a0', tip: '#8a3b12', size: 0.03 },
        { type: 'spadix', length: 0.5, radius: 0.012, color: '#cfe08a', tip: '#a8c060' },
      ],
    },
    leaves: [0, 1, 2, 3].map((i) => ({ shape: 'lance', length: 0.45, width: 0.07, tilt: 0.9, curl: 0.4, y: -0.5 - i * 0.35, rotY: i * 2.4 })),
  },
  {
    id: 'orchidee',
    name: 'Orchidée',
    color: '#e85fb0',
    radius: 0.85,
    head: {
      tilt: 1.35,
      offset: [0, 0.08, 0],
      rings: [
        // Sépales (haut + deux en bas), pétales larges sur les côtés, labelle en bas.
        { n: 3, offset: Math.PI, length: 0.42, width: 0.13, shape: 'spathe', closed: [0.3, -0.6], open: [1.5, 0.1], minSpan: 0.3 },
        { n: 2, offset: Math.PI / 2, length: 0.42, width: 0.26, shape: 'broad', closed: [0.25, -0.6], open: [1.45, 0.05], minSpan: 0.3, delay: 0.1 },
        { n: 1, offset: 0, length: 0.22, width: 0.12, shape: 'spathe', color: ['#ffd23a', '#c8206a', '#901048'], open: [1.2, 0.8], minSpan: 1.4, maxSpan: 2.0, delay: 0.2 },
      ].map((r) => ({ r0: 0.04, tipLight: 0.45, ...r })),
      centers: [{ type: 'spadix', length: 0.12, radius: 0.025, color: '#fff2f8', tip: '#ffe24a' }],
    },
    stem: { color: '#3f7a3a', radius: 0.025, wobble: 0.08 },
    leaves: [
      { shape: 'spathe', length: 0.6, width: 0.22, tilt: 1.35, curl: 0.3, y: -2.2, rotY: 0.2, color: DARK_LEAF },
      { shape: 'spathe', length: 0.55, width: 0.2, tilt: 1.35, curl: 0.3, y: -2.25, rotY: 3.3, color: DARK_LEAF },
    ],
  },
  {
    id: 'coquelicot',
    name: 'Coquelicot',
    color: '#e8180c',
    radius: 0.9,
    head: {
      tilt: 0.15,
      rings: [
        { n: 2, length: 0.48, width: 0.36, open: [1.2, 0.4] },
        { n: 2, offset: Math.PI / 2, length: 0.44, width: 0.34, open: [1.0, 0.35], delay: 0.08 },
      ].map((r) => ({ shape: 'broad', r0: 0.05, closed: [0.35, -1.2], ruffle: 0.06, ruffleFreq: 5, eye: { color: '#120406', until: 0.14 }, minSpan: 0.8, maxSpan: 1.6, tipLight: 0.1, ...r })),
      centers: [
        { type: 'stamens', count: 60, length: 0.1, tilt: 1.0, color: '#1a0b14', tip: '#2a1838', size: 0.014 },
        { type: 'ball', radius: 0.06, squash: 1.2, color: '#5f8a4a', color2: '#2a3a1a', pattern: 'rays', y: 0.04 },
      ],
    },
    stem: { color: '#5e9a46', radius: 0.022, wobble: 0.08 },
    leaves: [{ length: 0.4, width: 0.08, tilt: 0.9, y: -1.6, rotY: 1.2 }],
  },
  {
    id: 'oeillet',
    name: 'Œillet',
    color: '#ff4f7b',
    radius: 0.8,
    head: {
      rings: layers(
        5,
        { n: 5, length: 0.24, width: 0.14, closed: [0.2, -0.5], open: [0.35, -0.2], delay: 0.35 },
        { n: 10, length: 0.42, width: 0.2, closed: [0.3, -0.6], open: [1.3, 0.4], delay: 0 },
        { shape: 'spatula', r0: 0.05, ruffle: 0.1, ruffleFreq: 8, tipLight: 0.35, segU: 12, segS: 10 },
      ),
      centers: [{ type: 'cup', radius: 0.05, r1: 0.07, height: 0.22, color: '#3f8a5a', rim: '#5aa070', y: -0.2, static: true }],
    },
    stem: { color: '#5e9a8a', radius: 0.022 },
    leaves: [0, 1, 2].map((i) => ({ shape: 'lance', length: 0.4, width: 0.04, tilt: 0.8, curl: 0.5, y: -0.6 - i * 0.5, rotY: i * 2.1, color: ['#1a4a3a', '#6aa090'] })),
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    color: '#e8174a',
    radius: 1.0,
    head: {
      tilt: 0.7,
      rings: [{ n: 5, length: 0.6, width: 0.33, shape: 'broad', r0: 0.03, closed: [0.3, -1.0], open: [1.25, 0.35], ruffle: 0.05, eye: { color: '#5a0014', until: 0.22 }, minSpan: 0.7, tipLight: 0.15 }],
      centers: [
        { type: 'spadix', length: 0.55, radius: 0.018, color: '#f2d0d8', tip: '#f8e0e8', tilt: 0.25 },
        { type: 'stamens', count: 25, length: 0.06, tilt: 1.3, color: '#f2d0d8', tip: '#ffcc00', position: [0, 0.48, 0.12] },
      ],
    },
    leaves: [
      { shape: 'spathe', length: 0.45, width: 0.2, tilt: 1.1, y: -0.6, rotY: 2.5, color: DARK_LEAF },
      { shape: 'spathe', length: 0.4, width: 0.18, tilt: 1.2, y: -1.1, rotY: 0.2, color: DARK_LEAF },
    ],
  },
  {
    id: 'magnolia',
    name: 'Magnolia',
    color: '#f6d8e6',
    radius: 0.9,
    head: {
      rings: layers(
        3,
        { n: 3, length: 0.5, width: 0.2, closed: [0.15, -0.45], open: [0.3, -0.3], delay: 0.25 },
        { n: 4, length: 0.62, width: 0.25, closed: [0.25, -0.55], open: [0.95, 0.15], delay: 0 },
        { shape: 'spathe', r0: 0.05, base: '#b8306e', midAt: 0.65, tipLight: 0.4, minSpan: 0.8 },
      ),
      centers: [{ type: 'spadix', length: 0.2, radius: 0.04, color: '#a8b83a', tip: '#d8d070' }],
    },
    stem: { color: WOOD, radius: 0.045, wobble: 0.12 },
  },
  {
    id: 'camelia',
    name: 'Camélia',
    color: '#d4143c',
    radius: 1.0,
    head: {
      tilt: 0.2,
      rings: layers(
        4,
        { n: 5, length: 0.28, width: 0.18, closed: [0.3, -0.9], open: [0.45, 0.0], delay: 0.3 },
        { n: 7, length: 0.5, width: 0.3, closed: [0.45, -1.0], open: [1.35, 0.2], delay: 0 },
        { shape: 'broad', r0: 0.06, minSpan: 0.6, tipLight: 0.2, segU: 10, segS: 12 },
      ),
      centers: [{ type: 'stamens', count: 40, length: 0.12, tilt: 0.45, color: '#ffe8a0', tip: '#ffc21a' }],
    },
    leaves: [
      { shape: 'spathe', length: 0.45, width: 0.18, tilt: 1.2, y: -0.4, rotY: 1.0, color: ['#041e0a', '#1f5a2a'] },
      { shape: 'spathe', length: 0.4, width: 0.16, tilt: 1.2, y: -0.55, rotY: 3.8, color: ['#041e0a', '#1f5a2a'] },
    ],
  },
  {
    id: 'dahlia',
    name: 'Dahlia',
    color: '#d1264e',
    radius: 1.1,
    head: {
      tilt: 0.25,
      rings: layers(
        8,
        { n: 5, length: 0.15, width: 0.08, r0: 0.01, closed: [0.1, -0.4], open: [0.15, -0.3], delay: 0.45 },
        { n: 13, length: 0.5, width: 0.11, r0: 0.05, closed: [0.3, -0.6], open: [1.6, 0.25], delay: 0 },
        { shape: 'spathe', minSpan: 1.0, maxSpan: 1.4, cupLift: 0, tipLight: 0.4, segU: 7, segS: 9 },
      ),
    },
    leaves: [{ length: 0.45, width: 0.14, tilt: 1.1, y: -1.0, rotY: 0.8, color: DARK_LEAF }],
  },
  {
    id: 'chrysantheme',
    name: 'Chrysanthème',
    color: '#f0b31f',
    radius: 1.0,
    head: {
      tilt: 0.2,
      rings: layers(
        7,
        { n: 6, length: 0.2, width: 0.05, closed: [0.05, -0.3], open: [0.1, -0.5], delay: 0.4 },
        { n: 16, length: 0.5, width: 0.05, closed: [0.15, -0.4], open: [1.45, -0.7], delay: 0 },
        { shape: 'strap', r0: 0.04, minSpan: 0.8, maxSpan: 1.2, cupLift: 0, tipLight: 0.3, segU: 4, segS: 10 },
      ),
    },
    leaves: [{ length: 0.4, width: 0.14, tilt: 1.1, y: -1.1, rotY: 2.0, color: ['#14401a', '#4a8a4a'] }],
  },
  {
    id: 'anemone',
    name: 'Anémone',
    color: '#7b2fd6',
    radius: 0.85,
    head: {
      tilt: 0.25,
      rings: [{ n: 6, length: 0.42, width: 0.25, shape: 'broad', r0: 0.05, closed: [0.35, -1.0], open: [1.3, 0.15], eye: { color: '#ffffff', until: 0.12, soft: 0.06 }, minSpan: 0.5, tipLight: 0.15 }],
      centers: [
        { type: 'ball', radius: 0.07, squash: 0.8, color: '#0d0a12', color2: '#2a2040', pattern: 'fuzz' },
        { type: 'stamens', count: 50, length: 0.09, tilt: 1.0, color: '#141018', tip: '#22183a' },
      ],
    },
    leaves: [{ shape: 'needle', length: 0.3, width: 0.03, tilt: 1.3, y: -0.35, rotY: 0.5 }, { shape: 'needle', length: 0.3, width: 0.03, tilt: 1.3, y: -0.35, rotY: 2.6 }, { shape: 'needle', length: 0.3, width: 0.03, tilt: 1.3, y: -0.35, rotY: 4.7 }],
  },
  {
    id: 'renoncule',
    name: 'Renoncule',
    color: '#ff8a3d',
    radius: 0.95,
    head: {
      rings: layers(
        9,
        { n: 4, length: 0.14, width: 0.12, r0: 0.01, closed: [0.25, -0.9], open: [0.2, -0.9], delay: 0.45 },
        { n: 9, length: 0.45, width: 0.27, r0: 0.06, closed: [0.45, -1.0], open: [0.95, -0.45], delay: 0 },
        { shape: 'broad', minSpan: 0.8, baseDark: 0.75, tipLight: 0.3, segU: 8, segS: 10 },
      ),
      centers: [{ type: 'ball', radius: 0.03, color: '#3f6b2a' }],
    },
    leaves: [{ length: 0.35, width: 0.1, tilt: 1.0, y: -1.3, rotY: 1.6 }],
  },
  {
    id: 'gerbera',
    name: 'Gerbera',
    color: '#ff5a1f',
    radius: 0.9,
    head: {
      tilt: 0.45,
      rings: [
        { n: 20, length: 0.5, width: 0.07, r0: 0.13, open: [1.5, 0.15] },
        { n: 20, offset: Math.PI / 20, length: 0.22, width: 0.035, r0: 0.12, open: [1.2, 0.2], delay: 0.15, tipLight: 0 },
      ].map((r) => ({ shape: 'strap', closed: [0.1, -0.3], minSpan: 0.15, maxSpan: 0.35, cupLift: 0, segU: 5, segS: 12, ...r })),
      centers: [{ type: 'disc', radius: 0.14, dome: 0.35, color: '#1a0d05', edge: '#c8a218', color2: '#4a2a08', pattern: 'rings' }],
    },
    leaves: [{ shape: 'spathe', length: 0.6, width: 0.16, tilt: 1.3, y: -2.2, rotY: 1.0 }],
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    color: '#e06aa8',
    radius: 0.9,
    head: {
      tilt: 0.35,
      rings: [{ n: 8, length: 0.5, width: 0.2, shape: 'spatula', r0: 0.07, closed: [0.2, -0.6], open: [1.45, 0.1], ruffle: 0.04, minSpan: 0.3, eye: { color: '#9c1a5a', until: 0.12, soft: 0.1 } }],
      centers: [{ type: 'disc', radius: 0.09, dome: 0.9, color: '#f2b30b', color2: '#c27a05', pattern: 'seeds' }],
    },
    stem: { radius: 0.018, wobble: 0.1 },
    leaves: [0, 1, 2, 3, 4].map((i) => ({ shape: 'needle', length: 0.3, width: 0.015, tilt: 1.0, curl: 0.6, y: -0.9 - i * 0.12, rotY: i * 1.3 })),
  },
  {
    id: 'iris',
    name: 'Iris',
    color: '#5b3bd6',
    radius: 0.9,
    head: {
      rings: [
        // Pétales dressés (étendards) et pétales retombants (sépales) avec la « barbe » jaune.
        { n: 3, length: 0.55, width: 0.22, shape: 'broad', closed: [0.15, -0.4], open: [0.15, -0.55], ruffle: 0.06, delay: 0.1, minSpan: 0.9 },
        { n: 3, offset: Math.PI / 3, length: 0.6, width: 0.24, shape: 'spatula', closed: [0.2, -0.4], open: [1.4, 1.2], ruffle: 0.05, eye: { color: '#ffffff', until: 0.3 }, stripe: { color: '#ffd21a', width: 0.18, until: 0.45 } },
      ].map((r) => ({ r0: 0.04, tipLight: 0.2, ...r })),
    },
    leaves: [0, 1, 2].map((i) => ({ shape: 'lance', length: 1.1, width: 0.09, tilt: 0.12, curl: 0.25, y: -2.3, rotY: i * 2.1, color: ['#1a4a3a', '#5a9a80'] })),
  },
  {
    id: 'jonquille',
    name: 'Jonquille',
    color: '#ffd21a',
    radius: 0.75,
    head: {
      tilt: 1.2,
      rings: [{ n: 6, length: 0.42, width: 0.16, shape: 'spathe', r0: 0.05, closed: [0.15, -0.4], open: [1.5, 0.1], minSpan: 0.3, tipLight: 0.2 }],
      centers: [{ type: 'cup', radius: 0.07, r1: 0.13, height: 0.28, ruffle: 0.015, freq: 12, color: '#ff9a12', rim: '#ff7a00', flare: 1.6 }],
    },
    leaves: [0, 1].map((i) => ({ shape: 'strap', length: 1.2, width: 0.06, tilt: 0.1, curl: 0.3, y: -2.3, rotY: i * 3, color: ['#1a4a2a', '#5a9a60'] })),
  },
  {
    id: 'hortensia',
    name: 'Hortensia',
    color: '#3f63f0',
    radius: 1.0,
    segU: 4,
    segS: 5,
    focus: 0.3,
    layout: { type: 'ball', count: 70, radius: 0.42, minY: -0.5 },
    head: {
      rings: [{ n: 4, length: 0.13, width: 0.09, shape: 'broad', r0: 0.01, closed: [0.3, -0.8], open: [1.45, 0.1], minSpan: 0.4, tipLight: 0.15 }],
    },
    stem: { color: '#4a6a2a', radius: 0.04 },
    leaves: [
      { shape: 'spathe', length: 0.55, width: 0.25, tilt: 1.3, y: -0.3, rotY: 0.4, color: DARK_LEAF },
      { shape: 'spathe', length: 0.55, width: 0.25, tilt: 1.3, y: -0.35, rotY: 3.5, color: DARK_LEAF },
    ],
  },
  {
    id: 'lavande',
    name: 'Lavande',
    color: '#8a63d2',
    radius: 0.65,
    focus: 0.0,
    layout: { type: 'spike', count: 40, bottom: -0.25, top: 0.5, offset: 0.035, tilt: 0.9, scaleBottom: 0.55, scaleTop: 0.35, twist: 1 },
    head: {
      rings: [{ n: 4, length: 0.1, width: 0.05, shape: 'tube', r0: 0.012, closed: [0.1, -0.2], open: [0.9, 0.5], minSpan: 0.8, tipLight: 0.3 }],
      centers: [{ type: 'ball', radius: 0.025, color: '#5a4a7a', static: true, y: -0.01 }],
    },
    stem: { color: '#6a8a5a', radius: 0.018, top: 0.5, height: 2.9 },
    leaves: [0, 1, 2, 3].map((i) => ({ shape: 'needle', length: 0.4, width: 0.025, tilt: 0.5, curl: 0.3, y: -2.2 + i * 0.05, rotY: i * 1.6, color: ['#3a5a3a', '#8aa88a'] })),
  },
  {
    id: 'cerisier',
    name: 'Fleur de cerisier',
    color: '#ffc0d6',
    radius: 0.75,
    focus: 0.15,
    layout: { type: 'ball', count: 8, radius: 0.32, y: 0, minY: 0.0, pedicels: true, pedicelColor: '#6a3a2a' },
    head: {
      rings: [{ n: 5, length: 0.13, width: 0.085, shape: 'spatula', r0: 0.015, closed: [0.3, -0.9], open: [1.35, 0.15], minSpan: 0.4, base: '#ff7fae', midAt: 0.5, tipLight: 0.5 }],
      centers: [{ type: 'stamens', count: 15, length: 0.06, tilt: 0.6, color: '#ffe0ea', tip: '#ffd24a', size: 0.01 }],
    },
    stem: { color: '#4a2c1c', radius: 0.035, wobble: 0.1 },
  },
  {
    id: 'pensee',
    name: 'Pensée',
    color: '#6a35c9',
    radius: 0.7,
    head: {
      tilt: 1.3,
      rings: [{ n: 5, length: 0.32, width: 0.24, shape: 'broad', r0: 0.02, closed: [0.3, -1.0], open: [1.5, 0.15], minSpan: 0.5, eye: { color: '#170826', until: 0.45, soft: 0.12 }, tipLight: 0.4 }],
      centers: [{ type: 'ball', radius: 0.025, color: '#ffd21a' }],
    },
    stem: { radius: 0.02, wobble: 0.08 },
    leaves: [{ shape: 'rounded', length: 0.3, width: 0.12, tilt: 1.2, y: -2.1, rotY: 1.0 }],
  },
  {
    id: 'frangipanier',
    name: 'Frangipanier',
    color: '#ffffff',
    radius: 0.75,
    head: {
      tilt: 0.3,
      rings: [{ n: 5, length: 0.38, width: 0.17, shape: 'spatula', r0: 0.02, closed: [0.1, -0.3], open: [1.4, 0.3], minSpan: 0.4, base: '#ffcc1f', midAt: 0.6, tipLight: 0 }],
    },
    stem: { color: '#6b5040', radius: 0.06 },
    leaves: [0, 1, 2, 3].map((i) => ({ shape: 'spathe', length: 0.6, width: 0.14, tilt: 1.2, curl: 0.2, y: -0.15, rotY: i * 1.57 + 0.4, color: DARK_LEAF })),
  },
  {
    id: 'clematite',
    name: 'Clématite',
    color: '#6b4fe0',
    radius: 1.0,
    head: {
      tilt: 0.9,
      rings: [{ n: 6, length: 0.5, width: 0.2, shape: 'spathe', r0: 0.04, closed: [0.3, -0.9], open: [1.55, 0.05], minSpan: 0.3, stripe: { color: '#c58cf5', width: 0.3 }, ruffle: 0.03 }],
      centers: [{ type: 'stamens', count: 40, length: 0.12, tilt: 0.5, color: '#f0eecf', tip: '#e8d34a' }],
    },
    stem: { radius: 0.016, wobble: 0.15, color: '#4a7a3a' },
    leaves: [{ length: 0.3, width: 0.1, tilt: 1.2, y: -0.9, rotY: 2.0 }],
  },
];

export { GREEN };
