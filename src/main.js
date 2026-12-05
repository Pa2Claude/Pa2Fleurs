import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { AsciiShader, createGlyphAtlas } from './ascii.js';
import { FLOWERS, GROUPS } from './flowers/index.js';
import './style.css';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');

// ---------- Rendu ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 50);
camera.position.set(0.3, 0.95, 3.0);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.9;
controls.minDistance = 1.2;
controls.maxDistance = 6;
controls.minPolarAngle = 0.25;
controls.maxPolarAngle = 2.1;

// Lumières : clé chaude, contre-jour blanc pour les reflets sur les bords.
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const key = new THREE.DirectionalLight(0xfff1e8, 2.2);
key.position.set(2.5, 3.5, 3);
scene.add(key);
const fill = new THREE.DirectionalLight(0xffc8c8, 0.9);
fill.position.set(-3, 0.5, 2);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xffe4e4, 1.4);
rim.position.set(-2, 2.5, -3.5);
scene.add(rim);
const top = new THREE.PointLight(0xffd6d6, 2.5, 6, 1.5);
top.position.set(0, 1.6, 0.6);
scene.add(top);

// La scène 3D est rendue en basse résolution dans une texture,
// puis le shader ASCII la transforme en caractères.
const sceneTarget = new THREE.WebGLRenderTarget(2, 2, {
  type: THREE.HalfFloatType,
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
});

const composer = new EffectComposer(renderer);
const asciiPass = new ShaderPass(AsciiShader, 'tUnused');
asciiPass.uniforms.tScene.value = sceneTarget.texture;
composer.addPass(asciiPass);

// Halo léger et serré : il fait briller les caractères sans les noyer.
const bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.32, 0.12, 0.35);
composer.addPass(bloomPass);

// --- Rendu 3D classique (sans ASCII) : anticrénelage, léger halo, étoiles ---
const target3d = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
const composer3d = new EffectComposer(renderer, target3d);
composer3d.addPass(new RenderPass(scene, camera));
composer3d.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.25, 0.4, 0.6));
composer3d.addPass(new OutputPass());

// Ciel étoilé (visible seulement en mode 3D ; le mode ASCII a ses propres étoiles).
const stars = (() => {
  const n = 900;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 10);
    pos.set([v.x, v.y, v.z], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xc8d0ff, size: 1.6, sizeAttenuation: false }));
  pts.visible = false;
  scene.add(pts);
  return pts;
})();

// L'atlas de caractères est recréé à la taille exacte des cellules.
let atlas = null;
function rebuildAtlas(cellX, cellY) {
  atlas?.texture.dispose();
  atlas = createGlyphAtlas(undefined, cellX, cellY);
  asciiPass.uniforms.tGlyphs.value = atlas.texture;
  asciiPass.uniforms.glyphCount.value = atlas.count;
}

// Outils de réglage : ?raw (démarre en 3D), ?bloom=0.5 (fige l'éclosion),
// ?fleur=tulipe (ouvre directement une fleur).
const params = new URLSearchParams(location.search);
const DEBUG = {
  raw: params.has('raw'),
  bloom: params.has('bloom') ? Number(params.get('bloom')) : null,
};
const startIndex = Math.max(0, FLOWERS.findIndex((f) => f.id === params.get('fleur')));

// ---------- État ----------
const state = {
  flowerIndex: startIndex,
  flower: null,
  bloom: 0,
  // auto : l'éclosion se joue toute seule, en boucle (ouvre → attend → referme).
  auto: true,
  // pause : fige la rotation et l'éclosion.
  paused: false,
  phase: 'delay', // delay | opening | hold | closing
  timer: 0.8,
  animTime: 0,
  // Cellules plus petites sur téléphone pour garder du détail.
  density: window.innerWidth < 640 ? 6 : 9,
  mode: 'ascii', // 'ascii' | '3d'
};
$('density').value = String(state.density);

// ---------- Préférences gardées dans le navigateur ----------
// (sélection de fleurs et couleurs choisies ; ignorées si le stockage est bloqué)
function loadPref(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
function savePref(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible : tant pis */
  }
}
const kept = new Set(loadPref('fleur.kept', []));

function loadFlower(index) {
  if (state.flower) {
    scene.remove(state.flower.object);
    state.flower.object.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose?.();
    });
  }
  const def = FLOWERS[index];
  state.flowerIndex = index;
  state.flower = def.create();
  scene.add(state.flower.object);

  controls.target.copy(state.flower.focus);
  fitCamera();
  $('flower-name').textContent = def.name;
  $('flower-select').value = String(index);
  updateKeepUI();
  replay();
}

function replay() {
  state.bloom = 0;
  state.phase = 'delay';
  state.timer = 0.8;
  if (DEBUG.bloom !== null) {
    state.bloom = DEBUG.bloom;
    setAuto(false);
  }
  $('bloom').value = String(state.bloom);
}

function setAuto(on) {
  state.auto = on;
  $('auto').setAttribute('aria-pressed', String(on));
  // En réactivant, on repart de l'état actuel de la fleur.
  if (on) state.phase = state.bloom >= 1 ? 'hold' : 'opening';
  if (on) state.timer = 2;
}

function setPaused(on) {
  state.paused = on;
  $('pause').setAttribute('aria-pressed', String(on));
  controls.autoRotate = !on;
}

// Avance la boucle d'éclosion automatique.
function advanceBloom(dt) {
  const duration = FLOWERS[state.flowerIndex].bloomDuration;
  switch (state.phase) {
    case 'delay':
      if ((state.timer -= dt) <= 0) state.phase = 'opening';
      break;
    case 'opening':
      state.bloom = Math.min(1, state.bloom + dt / duration);
      if (state.bloom >= 1) {
        state.phase = 'hold';
        state.timer = 4;
      }
      break;
    case 'hold':
      if ((state.timer -= dt) <= 0) state.phase = 'closing';
      break;
    case 'closing':
      state.bloom = Math.max(0, state.bloom - dt / (duration * 0.5));
      if (state.bloom <= 0) {
        state.phase = 'delay';
        state.timer = 1;
      }
      break;
  }
}

// ---------- Taille ----------
// Recule la caméra pour que la fleur ouverte tienne en largeur (utile en portrait).
function fitCamera() {
  const radius = FLOWERS[state.flowerIndex].radius ?? 1.2;
  const halfV = THREE.MathUtils.degToRad(camera.fov / 2);
  const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
  const dist = Math.max(radius * 2.6, radius / Math.tan(Math.min(halfV, halfH)));
  const dir = camera.position.clone().sub(controls.target).normalize();
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  controls.maxDistance = Math.max(6, dist * 1.6);
}

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  composer3d.setPixelRatio(dpr);
  composer3d.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  fitCamera();

  // Cellules en pixels physiques entiers : indispensable pour des caractères nets.
  const cellX = Math.round(state.density * dpr);
  const cellY = Math.round(state.density * 1.6 * dpr);
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const pw = size.x;
  const ph = size.y;
  asciiPass.uniforms.resolution.value.set(pw, ph);
  asciiPass.uniforms.cell.value.set(cellX, cellY);
  rebuildAtlas(cellX, cellY);
  // 2×2 échantillons par cellule, lissés par le filtrage linéaire.
  sceneTarget.setSize(Math.ceil(pw / cellX) * 2, Math.ceil(ph / cellY) * 2);
}
window.addEventListener('resize', resize);

// ---------- Interface ----------
const bloomInput = $('bloom');
const densityInput = $('density');
const select = $('flower-select');

// Menu des fleurs, rangé par catégorie. ★ = fleur gardée.
function buildSelect() {
  select.innerHTML = '';
  for (const g of GROUPS) {
    const og = document.createElement('optgroup');
    og.label = g.name;
    FLOWERS.forEach((f, i) => {
      if (f.group !== g.id) return;
      og.appendChild(new Option(`${kept.has(f.id) ? '★ ' : ''}${f.name}`, String(i)));
    });
    select.appendChild(og);
  }
  select.value = String(state.flowerIndex);
}
buildSelect();
select.addEventListener('change', () => loadFlower(Number(select.value)));

const step = (d) => loadFlower((state.flowerIndex + d + FLOWERS.length) % FLOWERS.length);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));

// ---------- Sélection (fleurs gardées) ----------
function updateKeepUI() {
  const on = kept.has(FLOWERS[state.flowerIndex].id);
  const btn = $('keep');
  btn.setAttribute('aria-pressed', String(on));
  btn.textContent = on ? '★ gardée' : '☆ garder';
}

function toggleKeep() {
  const id = FLOWERS[state.flowerIndex].id;
  if (kept.has(id)) kept.delete(id);
  else kept.add(id);
  savePref('fleur.kept', [...kept]);
  updateKeepUI();
  buildSelect();
}
$('keep').addEventListener('click', toggleKeep);

// ---------- Mode d'affichage : ASCII ou 3D ----------
function setMode(mode) {
  state.mode = mode;
  const is3d = mode === '3d';
  $('mode').setAttribute('aria-pressed', String(is3d));
  $('density-field').hidden = is3d;
  stars.visible = is3d;
  savePref('fleur.mode', mode);
}
$('mode').addEventListener('click', () => setMode(state.mode === '3d' ? 'ascii' : '3d'));

// Raccourcis clavier : ← → changer de fleur, G garder, M mode 3D/ASCII, espace pause.
window.addEventListener('keydown', (e) => {
  const tag = e.target.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'g' || e.key === 'G') toggleKeep();
  else if (e.key === 'm' || e.key === 'M') setMode(state.mode === '3d' ? 'ascii' : '3d');
  else if (e.key === ' ' && tag !== 'BUTTON') {
    e.preventDefault();
    setPaused(!state.paused);
  } else return;
});

$('auto').addEventListener('click', () => setAuto(!state.auto));
$('pause').addEventListener('click', () => setPaused(!state.paused));

// Bouger le curseur à la main désactive l'éclosion automatique.
bloomInput.addEventListener('input', () => {
  setAuto(false);
  state.bloom = Number(bloomInput.value);
});

densityInput.addEventListener('input', () => {
  state.density = Number(densityInput.value);
  resize();
});

const hint = $('hint');
const hideHint = () => hint.classList.add('is-hidden');
controls.addEventListener('start', hideHint, { once: true });
setTimeout(hideHint, 7000);

// ---------- Boucle ----------
const clock = new THREE.Clock();

function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  const t = clock.elapsedTime;

  if (!state.paused) {
    state.animTime += dt;
    if (state.auto) {
      advanceBloom(dt);
      bloomInput.value = String(state.bloom);
    }
  }

  render(dt, t);
  requestAnimationFrame(frame);
}

function render(dt, t) {
  state.flower.update(state.bloom, state.animTime);
  controls.update(dt);

  asciiPass.uniforms.time.value = t;

  if (state.mode === '3d') {
    composer3d.render(dt);
  } else {
    renderer.setRenderTarget(sceneTarget);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    composer.render(dt);
  }
}

// ---------- Application installable ----------
// Le service worker va chercher la dernière version sur GitHub à chaque
// ouverture : l'appli installée se met à jour toute seule.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Bouton « installer », visible seulement quand le navigateur le permet.
let installPrompt = null;
const installBtn = $('install');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener('appinstalled', () => {
  installBtn.hidden = true;
});

// Accès aux réglages internes pour les outils de dev (captures du README).
if (import.meta.env.DEV) {
  window.__fleur = { state, controls, camera, setMode, setAuto, setPaused, loadFlower, FLOWERS, render, canvas };
}

resize();
setMode(DEBUG.raw ? '3d' : loadPref('fleur.mode', 'ascii'));
loadFlower(startIndex);
requestAnimationFrame(frame);
