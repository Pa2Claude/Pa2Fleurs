<p align="center">
  <img src="assets/banniere.png" alt="Pa2Fleurs : 54 fleurs en 3D qui éclosent, en ASCII coloré ou en 3D" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/fleurs-54-ff3b4e?style=flat-square" alt="54 fleurs">
  <img src="https://img.shields.io/badge/affichage-ASCII%20%E2%86%94%203D-ff3b4e?style=flat-square" alt="ASCII ou 3D">
  <img src="https://img.shields.io/badge/installation-aucune-ff7a8f?style=flat-square" alt="Aucune installation">
  <img src="https://img.shields.io/badge/mises%20%C3%A0%20jour-automatiques-ff7a8f?style=flat-square" alt="Mises à jour automatiques">
  <img src="https://img.shields.io/badge/PC%20%C2%B7%20Mac%20%C2%B7%20t%C3%A9l%C3%A9phone-ok-ffa3b4?style=flat-square" alt="PC, Mac et téléphone">
</p>

<p align="center">
  <a href="https://pa2claude.github.io/Pa2Fleurs/">
    <img src="https://img.shields.io/badge/%E2%9C%BF%20%20Ouvrir%20Pa2Fleurs-dans%20le%20navigateur-ff3b4e?style=for-the-badge" alt="Ouvrir Pa2Fleurs dans le navigateur">
  </a>
</p>

<br>

```text
  .:-=+*o%#@   des fleurs en 3D, dessinées avec des caractères, qui éclosent sous tes yeux   @#%o*+=-:.
```

<p align="center">
  <img src="assets/eclosion.gif" alt="Une rose en ASCII qui éclot en tournant" width="420">
  <br>
  <sub><i>La rose qui éclot, entièrement dessinée avec les caractères <code>.:-=+*o%#@</code>.</i></sub>
</p>

<br>

## ✿ L'ouvrir : 1 clic, rien à installer

> [!TIP]
> **Le lien :** 👉 **https://pa2claude.github.io/Pa2Fleurs/** 👈
>
> Ça marche sur ordinateur (Windows, Mac) et sur téléphone, avec **Chrome**, **Edge**, **Firefox** ou **Safari**.

1. **Clique sur le lien** au-dessus, ou sur le gros bouton rouge **Ouvrir Pa2Fleurs**.
2. **Attends 2 secondes** : un fond noir étoilé apparaît, puis une rose qui s'ouvre en tournant. ✨
3. C'est tout ! Tu peux mettre le lien dans tes favoris : `Ctrl` + `D` sur ordinateur.

<br>

## ⤓ L'installer comme une vraie appli (facultatif)

Une fois installée, Pa2Fleurs a **sa propre icône** (dans le menu Démarrer, sur le bureau, sur l'écran du téléphone) et s'ouvre **dans sa propre fenêtre**, sans barre d'adresse. Elle reste gratuite et ne pèse presque rien.

<details open>
<summary><b>💻 Sur ordinateur, avec Chrome ou Edge</b></summary>
<br>

1. Ouvre **https://pa2claude.github.io/Pa2Fleurs/** dans **Google Chrome** ou **Microsoft Edge**.
2. En haut à droite de la page, clique sur le bouton **`⤓ installer`**.
   <br><sub>Pas de bouton ? Regarde à droite de la barre d'adresse : il y a une petite icône d'écran avec une flèche (« Installer Pa2Fleurs »). Clique dessus.</sub>
3. Une fenêtre demande **« Installer l'application ? »** : clique sur **Installer**.
4. Pa2Fleurs s'ouvre dans sa fenêtre. Tu la retrouves ensuite dans le **menu Démarrer** (touche `⊞ Windows`, puis tape « Pa2Fleurs »).
5. *(Bonus)* Pour l'avoir toujours sous la main : clic droit sur son icône dans la barre des tâches, puis **Épingler à la barre des tâches**.

</details>

<details>
<summary><b>📱 Sur un téléphone Android (Chrome)</b></summary>
<br>

1. Ouvre le lien dans **Chrome**.
2. Appuie sur les **3 petits points `⋮`** en haut à droite.
3. Appuie sur **Installer l'application** (ou **Ajouter à l'écran d'accueil**), puis sur **Installer**.
4. L'icône Pa2Fleurs apparaît sur ton écran d'accueil.

</details>

<details>
<summary><b>🍎 Sur un iPhone ou un iPad (Safari)</b></summary>
<br>

1. Ouvre le lien dans **Safari** (pas dans une autre appli).
2. Appuie sur le bouton **Partager** : le carré avec une flèche vers le haut, en bas de l'écran.
3. Fais défiler et appuie sur **Sur l'écran d'accueil**, puis sur **Ajouter**.
4. L'icône Pa2Fleurs apparaît sur ton écran d'accueil.

</details>

> [!NOTE]
> **Firefox** sur ordinateur ne sait pas installer les applis web : utilise simplement le lien, ou passe par Chrome ou Edge.

<br>

## ↻ Les mises à jour sont automatiques

**Tu n'as rien à faire.** À chaque ouverture, Pa2Fleurs (le site *et* l'appli installée) récupère toute seule la dernière version publiée ici, sur GitHub.

- Nouvelles fleurs, corrections… elles arrivent d'elles-mêmes, **sans rien réinstaller**.
- **Sans internet**, l'appli s'ouvre quand même, avec la dernière version que tu as vue.
- Si l'appli était déjà ouverte pendant une mise à jour, **ferme-la et rouvre-la** pour voir les nouveautés.

<details>
<summary><b>Pour le développeur : comment publier une mise à jour</b></summary>
<br>

Il suffit de pousser sur la branche `main` :

```powershell
git add -A
git commit -m "Nouvelle fleur"
git push
```

Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) construit le site et le publie sur GitHub Pages en **1 à 2 minutes**. Tu peux suivre ça dans l'onglet **Actions** du dépôt.
Le petit service worker [`public/sw.js`](public/sw.js) va toujours chercher la version en ligne en priorité (« réseau d'abord »). C'est grâce à lui que l'appli installée se met à jour toute seule.

</details>

<br>

## ✦ Comment s'en servir

Tous les boutons sont **en haut à droite** de l'écran.

| | Ce que ça fait |
|---|---|
| 🖱️ **Glisser** avec la souris (ou un doigt) | Faire tourner la fleur |
| 🖱️ **Molette** (ou pincer avec 2 doigts) | Zoomer / dézoomer |
| **`‹`** **`›`** ou les flèches **`←`** **`→`** | Fleur précédente / suivante |
| **Le menu déroulant** | Choisir directement une des 54 fleurs, classées par catégorie |
| **`☆ garder`** ou la touche **`G`** | Marquer tes fleurs préférées : elles ont une ★ dans le menu |
| **`◆ 3D`** ou la touche **`M`** | Passer de l'**ASCII** à la **vraie 3D**, et inversement |
| **`↻ auto`** | Éclosion automatique en boucle (allumé au départ) |
| **`éclosion`** | Ouvrir / fermer la fleur à la main |
| **`densité`** | Taille des caractères en mode ASCII (petit = plus de détails) |
| **`❚❚ pause`** ou **`Espace`** | Tout mettre en pause |

> [!TIP]
> Tes fleurs gardées ★ et ton mode préféré (ASCII ou 3D) sont **retenus** : tu les retrouves à la prochaine ouverture.

<br>

## ◆ Deux façons de voir

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/mode-ascii.jpg" alt="La rose en mode ASCII">
      <br><sub><b>Mode ASCII</b> · chaque point de l'image devient un caractère coloré</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/mode-3d.jpg" alt="La rose en mode 3D">
      <br><sub><b>Mode 3D</b> · la même fleur, en vraie 3D (bouton <code>◆ 3D</code>)</sub>
    </td>
  </tr>
</table>

<br>

## ❀ 54 fleurs à découvrir

<p align="center">
  <img src="assets/galerie.jpg" alt="Tournesol, lotus, orchidée, coquelicot, passiflore, oiseau de paradis, hortensia et pavot bleu en ASCII" width="100%">
</p>

<details>
<summary><b>🌹 Classiques (4)</b></summary>
<br>

Rose · Tulipe · Marguerite · Tournesol

</details>

<details>
<summary><b>🌸 Belles fleurs (24)</b></summary>
<br>

Pivoine · Lotus · Nénuphar · Lys · Orchidée · Coquelicot · Œillet · Hibiscus · Magnolia · Camélia · Dahlia · Chrysanthème · Anémone · Renoncule · Gerbera · Cosmos · Iris · Jonquille · Hortensia · Lavande · Fleur de cerisier · Pensée · Frangipanier · Clématite

</details>

<details>
<summary><b>🪷 Rares & uniques (26)</b></summary>
<br>

Passiflore · Oiseau de paradis · Protéa royale · Ancolie · Fuchsia · Perce-neige · Muguet · Digitale · Fritillaire pintade · Edelweiss · Allium géant · Hellébore · Cyclamen · Nigelle de Damas · Chardon · Bleuet · Échinacée · Agapanthe · Arum (calla) · Anthurium · Fleur de cactus · Rafflesia · Monotrope (plante fantôme) · Campanule · Pavot bleu de l'Himalaya · Lis glorieux

</details>

<br>

## ? Problèmes fréquents

<details>
<summary><b>L'écran reste tout noir</b></summary>
<br>

Pa2Fleurs a besoin de la carte graphique (WebGL).
1. Mets ton navigateur à jour, puis recharge la page avec `F5`.
2. Dans **Chrome** : `⋮` → **Paramètres** → **Système** → active **Utiliser l'accélération graphique si disponible**, puis redémarre Chrome.
3. Essaie un autre navigateur (Chrome ou Edge marchent très bien).

</details>

<details>
<summary><b>Ça rame ou ça saccade</b></summary>
<br>

Monte un peu le curseur **densité** : les caractères grossissent et il y a moins de calcul. Tu peux aussi réduire la taille de la fenêtre.

</details>

<details>
<summary><b>Je ne vois pas le bouton « ⤓ installer »</b></summary>
<br>

C'est normal dans 3 cas : tu es sur **Firefox** ou **Safari** (suis les étapes plus haut), l'appli est **déjà installée**, ou tu l'utilises **déjà dans sa fenêtre**.

</details>

<details>
<summary><b>Comment désinstaller l'appli ?</b></summary>
<br>

- **Ordinateur** : ouvre Pa2Fleurs, clique sur les 3 petits points (`⋮` ou `⋯`) en haut de sa fenêtre, puis sur **Désinstaller**. Tu peux aussi passer par **Paramètres Windows** → **Applications** → **Applications installées** → Pa2Fleurs → **Désinstaller**.
- **Téléphone** : appui long sur l'icône, puis **Supprimer** ou **Désinstaller**.

</details>

<br>

## ⌘ Le lancer sur ton PC (pour modifier le code)

Pas besoin pour simplement regarder les fleurs : ça, c'est le lien plus haut. Cette partie sert à **faire tourner le projet sur ton ordinateur** pour le modifier. Les étapes sont pour **Windows**.

<details>
<summary><b>Pas à pas, même si tu n'as jamais codé</b></summary>
<br>

**① Installer Node.js (une seule fois)**

1. Va sur **https://nodejs.org** et clique sur le gros bouton **LTS** pour télécharger.
2. Ouvre le fichier téléchargé et clique sur **Next** à chaque étape, puis **Install**. Garde tous les choix par défaut.

**② Télécharger le projet**

1. En haut de cette page GitHub, clique sur le bouton vert **`<> Code`**, puis sur **Download ZIP**.
2. Dans tes **Téléchargements**, fais un clic droit sur `Pa2Fleurs-main.zip` → **Extraire tout…** → **Extraire**.

**③ Ouvrir un terminal dans le dossier**

1. Ouvre le dossier extrait `Pa2Fleurs-main` (celui qui contient `package.json`).
2. Clique dans la **barre d'adresse** de l'explorateur (là où le chemin du dossier est écrit), efface tout, tape `powershell` puis appuie sur **Entrée**.
3. Une fenêtre bleue ou noire s'ouvre : c'est le terminal, déjà placé dans le bon dossier.

**④ Lancer**

Tape ces commandes une par une, en appuyant sur **Entrée** après chacune :

```powershell
npm install
```

<sub>La première fois seulement : ça télécharge ce dont le projet a besoin (environ 30 secondes).</sub>

```powershell
npm run dev
```

**⑤ Regarder**

Ouvre **http://localhost:5173** dans ton navigateur : la rose apparaît ! 🌹
Tant que le terminal reste ouvert, chaque modification du code s'affiche tout de suite dans la page.

**Pour arrêter**, clique dans le terminal et appuie sur `Ctrl` + `C`. **La fois suivante**, refais seulement l'étape ③ et `npm run dev`.

</details>

<details>
<summary><b>Avec Git (pour récupérer facilement les mises à jour)</b></summary>
<br>

```powershell
git clone https://github.com/Pa2Claude/Pa2Fleurs.git
```

```powershell
cd Pa2Fleurs
```

```powershell
npm install
```

```powershell
npm run dev
```

Plus tard, pour récupérer la dernière version : `git pull`, puis `npm install`.

</details>

<br>

## ⚙ Comment ça marche

```text
   fleur 3D (Three.js) ──▶ rendu basse résolution ──▶ shader ASCII ──▶ halo lumineux ──▶ écran
                                                       .:-=+*o%#@
```

1. **3D** (`src/flowers/`) : chaque fleur est modélisée avec [Three.js](https://threejs.org) à partir de pétales paramétriques (`petal.js`). `update(bloom)` la fait passer du bouton fermé (0) à la fleur ouverte (1).
2. **ASCII** (`src/ascii.js`) : la scène est rendue en basse résolution, puis un shader découpe l'écran en cellules et remplace chacune par un caractère selon sa luminosité, en gardant sa couleur. Il ajoute aussi les étoiles qui scintillent.
3. **Halo** : un effet de bloom (`UnrealBloomPass`) donne l'aspect néon.
4. **Mode 3D** : la même scène, rendue directement avec anticrénelage et halo léger.

<details>
<summary><b>Ajouter une fleur</b></summary>
<br>

Le plus simple : ajouter une description dans `src/flowers/catalog-belles.js` ou `catalog-rares.js`. Le constructeur générique (`builder.js`) sait faire :
- des couronnes de pétales, avec les formes `rounded`, `broad`, `lance`, `spathe`, `spatula`, `strap`, `tube`, `needle`…
- des cœurs : `disc`, `ball`, `cup`, `spadix`, `stamens` ;
- des épis (`layout: spike`) et des boules ou ombelles (`layout: ball`).

Les options sont documentées en haut de `builder.js`. Pour une fleur vraiment spéciale, on peut écrire un module dédié comme `rose.js`, puis l'ajouter dans `src/flowers/index.js`.

</details>

<details>
<summary><b>Outils de développement</b></summary>
<br>

- `npm run build` : construit le site statique dans `dist/` ; `npm run preview` le sert en local.
- `http://localhost:5173/galerie.html?page=0` : 16 fleurs en 3D brute par page (pages 0 à 3), pour vérifier les formes d'un coup d'œil.
- `?raw` : démarre en mode 3D.
- `?bloom=0.5` : fige l'éclosion à 50 %.
- `?fleur=tournesol` : ouvre directement une fleur (par son identifiant : `rose`, `lotus`, `passiflore`…).

</details>

<br>

<p align="center">
  <img src="public/icons/icon-192.png" alt="" width="72">
  <br>
  <b>Pa2Fleurs</b>
  <br>
  <sub><code>.:-=+*o%#@</code> · fait avec ❤️ et beaucoup de pétales</sub>
</p>
