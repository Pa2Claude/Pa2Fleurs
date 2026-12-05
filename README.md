# Fleur ASCII

Une rose en 3D qui éclot, affichée en caractères ASCII colorés et lumineux.

## Lancer

```
npm install
npm run dev      # http://localhost:5173
npm run build    # site statique dans dist/
```

## Comment ça marche

1. **3D** (`src/flowers/`) : la fleur est modélisée avec Three.js à partir de pétales paramétriques (`petal.js`). `update(bloom)` passe du bouton (0) à la fleur ouverte (1).
2. **ASCII** (`src/ascii.js`) : la scène est rendue en basse résolution, puis un shader découpe l'écran en cellules et remplace chacune par un caractère (` .:-=+*o%#@`) selon sa luminosité, en gardant la couleur. Il ajoute aussi les étoiles.
3. **Halo** : un effet de bloom (`UnrealBloomPass`) donne l'aspect néon.

## Ajouter une fleur

54 fleurs, en 3 catégories : Classiques (4), Belles fleurs (24, `catalog-belles.js`), Rares & uniques (26, `catalog-rares.js`).

Le plus simple : ajouter une description dans `catalog-belles.js` ou `catalog-rares.js`. Le constructeur générique (`builder.js`) sait faire des couronnes de pétales (formes : `rounded`, `broad`, `lance`, `spathe`, `spatula`, `strap`, `tube`, `needle`…), des cœurs (`disc`, `ball`, `cup`, `spadix`, `stamens`), des épis (`layout: spike`) et des boules / ombelles (`layout: ball`). Les options sont documentées en haut de `builder.js`.

Pour une fleur vraiment spéciale, on peut aussi écrire un module dédié comme `rose.js`, puis l'ajouter dans `src/flowers/index.js`.

`color` donne la couleur des pétales.

## Contrôles

- `‹ ›` ou les flèches du clavier : fleur précédente / suivante
- `☆ garder` (ou touche `G`) : marque la fleur d'une ★ dans le menu
- `◆ 3D` (ou touche `M`) : passe de l'ASCII à la 3D normale, et inversement
- `↻ auto`, `éclosion`, `densité` (ASCII seulement), `❚❚ pause` (ou `espace`)

Les fleurs gardées et le mode (ASCII / 3D) sont retenus dans le navigateur.

## Galerie (outil de dev)

`http://localhost:5173/galerie.html?page=0` affiche 16 fleurs en 3D brute (pages 0 à 3), pratique pour vérifier les formes d'un coup d'œil.

## Réglages (debug)

- `?raw` : démarre en mode 3D
- `?bloom=0.5` : fige l'éclosion à 50 %
- `?fleur=tournesol` : ouvre directement une fleur (`rose`, `tulipe`, `marguerite`, `tournesol`)
