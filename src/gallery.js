import * as THREE from 'three';
import { FLOWERS } from './flowers/index.js';

/**
 * Outil de développement : affiche toutes les fleurs en 3D brute, en grille.
 * galerie.html?page=0&bloom=1&cols=4   (bloom = état d'éclosion)
 */
const params = new URLSearchParams(location.search);
const page = Number(params.get('page') ?? 0);
const bloom = Number(params.get('bloom') ?? 1);
const cols = Number(params.get('cols') ?? 4);
const perPage = cols * cols;

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.setScissorTest(true);

const scene = new THREE.Scene();
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const key = new THREE.DirectionalLight(0xfff1e8, 2.2);
key.position.set(2.5, 3.5, 3);
scene.add(key);
const rim = new THREE.DirectionalLight(0xffe4e4, 1.4);
rim.position.set(-2, 2.5, -3.5);
scene.add(rim);

const list = FLOWERS.slice(page * perPage, (page + 1) * perPage);
const items = list.map((def) => {
  const f = def.create();
  f.update(bloom, 0);
  f.object.visible = false;
  scene.add(f.object);
  return { def, f };
});

const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 50);
const dir = new THREE.Vector3(0.3, 0.95, 3.0).normalize();
const tileW = innerWidth / cols;
const tileH = innerHeight / cols;

items.forEach(({ def, f }, i) => {
  const x = (i % cols) * tileW;
  const y = Math.floor(i / cols) * tileH;
  f.object.visible = true;
  camera.aspect = tileW / tileH;
  camera.updateProjectionMatrix();
  const dist = def.radius * 2.6;
  camera.position.copy(f.focus).addScaledVector(dir, dist);
  camera.lookAt(f.focus);
  renderer.setViewport(x, innerHeight - y - tileH, tileW, tileH);
  renderer.setScissor(x, innerHeight - y - tileH, tileW, tileH);
  renderer.setClearColor(i % 2 ? 0x181818 : 0x141414, 1);
  renderer.clear();
  renderer.render(scene, camera);
  f.object.visible = false;

  const label = document.createElement('div');
  label.className = 'label';
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  label.textContent = `${page * perPage + i + 1}. ${def.name}`;
  document.body.appendChild(label);
});
