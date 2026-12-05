import { createRose, ROSE_COLOR } from './rose.js';
import { createTulip, TULIP_COLOR } from './tulip.js';
import { createDaisy, DAISY_COLOR } from './daisy.js';
import { createSunflower } from './sunflower.js';
import { fromSpec } from './builder.js';
import { BELLES } from './catalog-belles.js';
import { RARES } from './catalog-rares.js';

/**
 * Catalogue des fleurs.
 *
 * Deux façons d'ajouter une fleur :
 *  - la décrire dans `catalog-belles.js` / `catalog-rares.js` (le plus simple) ;
 *  - ou écrire un module dédié comme `rose.js` qui retourne
 *    { object, update(bloom, time), focus, setColor? }.
 *
 * `radius` : demi-largeur de la fleur ouverte, pour cadrer la caméra.
 * `color`  : couleur par défaut des pétales, ou null si elle n'est pas modifiable.
 */
export const GROUPS = [
  { id: 'classiques', name: 'Classiques' },
  { id: 'belles', name: 'Belles fleurs' },
  { id: 'rares', name: 'Rares & uniques' },
];

export const FLOWERS = [
  { id: 'rose', name: 'Rose', group: 'classiques', create: createRose, bloomDuration: 9, radius: 1.2, color: ROSE_COLOR },
  { id: 'tulipe', name: 'Tulipe', group: 'classiques', create: createTulip, bloomDuration: 7, radius: 1.05, color: TULIP_COLOR },
  { id: 'marguerite', name: 'Marguerite', group: 'classiques', create: createDaisy, bloomDuration: 7, radius: 0.85, color: DAISY_COLOR },
  { id: 'tournesol', name: 'Tournesol', group: 'classiques', create: createSunflower, bloomDuration: 9, radius: 1.1, color: null },
  ...BELLES.map((s) => fromSpec(s, 'belles')),
  ...RARES.map((s) => fromSpec(s, 'rares')),
];
