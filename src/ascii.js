import * as THREE from 'three';

// Caractères du plus sombre au plus clair.
export const DEFAULT_CHARSET = ' .:-=+*o%#@';

/**
 * Dessine tous les caractères côte à côte dans une texture (atlas).
 * Le shader ASCII pioche ensuite dedans selon la luminosité de chaque cellule.
 *
 * L'atlas est dessiné exactement à la taille d'une cellule à l'écran (en pixels
 * physiques) et lu sans filtrage : chaque pixel du caractère tombe pile sur un
 * pixel de l'écran, donc aucun flou.
 */
export function createGlyphAtlas(charset = DEFAULT_CHARSET, gw = 32, gh = 48) {
  gw = Math.max(2, Math.round(gw));
  gh = Math.max(2, Math.round(gh));
  const canvas = document.createElement('canvas');
  canvas.width = gw * charset.length;
  canvas.height = gh;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Taille limitée par la hauteur ET la largeur (un caractère mono ≈ 0,6 × sa taille).
  const size = Math.max(4, Math.floor(Math.min(gh * 0.9, gw / 0.58)));
  ctx.font = `bold ${size}px Consolas, "Cascadia Mono", Menlo, ui-monospace, monospace`;
  [...charset].forEach((ch, i) => ctx.fillText(ch, Math.round(i * gw + gw / 2), Math.round(gh / 2) + 1));

  // Renforce le contraste : les bords gris de l'anticrénelage deviennent nets.
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let k = 0; k < img.data.length; k += 4) {
    const v = img.data[k] / 255;
    const s = Math.min(1, Math.max(0, (v - 0.18) / 0.5));
    img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.round(s * 255);
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return { texture: tex, count: charset.length };
}

/**
 * Shader plein écran : découpe l'image en cellules, lit la couleur de la scène
 * au centre de chaque cellule et la remplace par un caractère coloré.
 * Ajoute aussi un ciel d'étoiles scintillantes dans les cellules vides.
 */
export const AsciiShader = {
  uniforms: {
    tScene: { value: null },
    tGlyphs: { value: null },
    glyphCount: { value: 11 },
    resolution: { value: new THREE.Vector2(1, 1) },
    cell: { value: new THREE.Vector2(7, 11) },
    time: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tScene;
    uniform sampler2D tGlyphs;
    uniform float glyphCount;
    uniform vec2 resolution;
    uniform vec2 cell;
    uniform float time;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float glyph(float idx, vec2 cuv) {
      return texture2D(tGlyphs, vec2((idx + cuv.x) / glyphCount, cuv.y)).r;
    }

    void main() {
      vec2 px = vUv * resolution;
      vec2 cid = floor(px / cell);
      vec2 cuv = fract(px / cell);
      vec2 center = (cid + 0.5) * cell / resolution;

      vec4 scene = texture2D(tScene, center);
      vec3 col = scene.rgb;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float peak = max(col.r, max(col.g, col.b));

      vec3 outc = vec3(0.0);

      if (scene.a > 0.01 && peak > 0.004) {
        // Luminosité perçue -> index de caractère.
        float l = clamp(pow(peak * 1.15, 0.6), 0.0, 1.0);
        float idx = clamp(floor(l * (glyphCount - 1.0)) + 1.0, 1.0, glyphCount - 1.0);
        float g = glyph(idx, cuv);

        // Garde la teinte, pousse la saturation, blanchit les reflets.
        vec3 hue = col / max(peak, 1e-4);
        hue = pow(hue, vec3(1.25));
        vec3 c = hue * (0.55 + 1.1 * l);
        c = mix(c, vec3(1.0, 0.92, 0.9) * 1.5, smoothstep(1.15, 2.4, peak));
        outc = c * g;
      } else {
        // Étoiles : quelques cellules vides au hasard, qui scintillent.
        float h = hash(cid);
        if (h > 0.9965) {
          float tw = 0.35 + 0.65 * (0.5 + 0.5 * sin(time * (1.0 + h * 3.0) + h * 80.0));
          float idx = h > 0.9993 ? 5.0 : 1.0; // '+' rare, sinon '.'
          outc = vec3(0.85, 0.88, 1.0) * glyph(idx, cuv) * tw;
        }
      }

      gl_FragColor = vec4(outc, 1.0);
    }
  `,
};
