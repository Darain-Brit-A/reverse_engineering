/*
 * Simple 3D stand-ins for the product page's "3D" view, built from boxes, cylinders and rings.
 * They're not accurate models, just recognisable shapes with a few inner parts.
 *
 * Each part: { shape, args, position, rotation?, explode, material }
 *  - shape/args: a three.js geometry (box: [w, h, d]; cylinder: [rTop, rBottom, h, segments];
 *    torus: [radius, tube, radialSegments, tubularSegments, arc]; sphere: [r, w, h]; capsule: [r, length, 8, 16])
 *  - explode:  where the part moves (added to its position) when "Open up" is on
 *  - material: 'body' (the chosen colour), 'screen', 'dark', 'metal', 'board', 'battery', 'soft' or 'glass'
 */
const HALF_PI = Math.PI / 2;

const phoneLike = (w, h, d) => [
  { shape: 'box', args: [w, h, d], position: [0, 0, 0], explode: [0, 0, 0], material: 'body' },
  { shape: 'box', args: [w * 0.94, h * 0.95, 0.012], position: [0, 0, d / 2 + 0.006], explode: [0, 0, 0.9], material: 'screen' },
  { shape: 'box', args: [w * 0.7, h * 0.45, 0.03], position: [0, -h * 0.12, 0], explode: [0, 0, 0.45], material: 'battery' },
  { shape: 'box', args: [w * 0.8, h * 0.22, 0.02], position: [0, h * 0.3, 0], explode: [w * 1.1, 0, 0.3], material: 'board' },
  { shape: 'box', args: [w, h, 0.012], position: [0, 0, -d / 2 - 0.006], explode: [0, 0, -0.6], material: 'glass' },
  { shape: 'box', args: [w * 0.38, w * 0.38, 0.04], position: [-w * 0.22, h * 0.36, -d / 2 - 0.02], explode: [0, 0, -1.1], material: 'dark' },
];

// Big models are shrunk (and moved down) so they still fit the box when opened up.
export const MODEL_FIT = {
  display: { scale: 0.6, y: -0.35 },
  laptop: { scale: 0.7, y: -0.25 },
  watch: { scale: 0.65 },
  fold: { scale: 0.8 },
  tablet: { scale: 0.85 },
  ssd: { scale: 0.85 },
  headphones: { scale: 0.85 },
};

export const PRODUCT_MODELS = {
  phone: phoneLike(0.78, 1.62, 0.08),
  tablet: phoneLike(1.7, 1.2, 0.06),

  fold: [
    { shape: 'box', args: [0.74, 1.5, 0.06], position: [-0.38, 0, 0], explode: [-0.45, 0, 0], material: 'body' },
    { shape: 'box', args: [0.74, 1.5, 0.06], position: [0.38, 0, 0], explode: [0.45, 0, 0], material: 'body' },
    { shape: 'box', args: [1.48, 1.44, 0.012], position: [0, 0, 0.036], explode: [0, 0, 0.8], material: 'screen' },
    { shape: 'cylinder', args: [0.04, 0.04, 1.5, 16], position: [0, 0, -0.03], explode: [0, 0, -0.6], material: 'metal' },
    { shape: 'box', args: [0.5, 0.6, 0.025], position: [-0.38, -0.2, 0], explode: [-0.45, 0, 0.45], material: 'battery' },
    { shape: 'box', args: [0.5, 0.6, 0.025], position: [0.38, -0.2, 0], explode: [0.45, 0, 0.45], material: 'battery' },
    { shape: 'box', args: [0.22, 0.42, 0.04], position: [-0.52, 0.42, -0.05], explode: [-0.45, 0, -0.7], material: 'dark' },
  ],

  laptop: [
    { shape: 'box', args: [2, 0.07, 1.36], position: [0, 0, 0], explode: [0, -0.35, 0], material: 'body' },
    { shape: 'box', args: [1.7, 0.012, 0.6], position: [0, 0.042, -0.2], explode: [0, 0.55, 0.1], material: 'dark' },
    { shape: 'box', args: [0.7, 0.008, 0.42], position: [0, 0.04, 0.38], explode: [0, 0.35, 0.3], material: 'glass' },
    { shape: 'box', args: [1.5, 0.03, 0.9], position: [0, 0, 0], explode: [0, 0.12, 0], material: 'board' },
    { shape: 'box', args: [2, 1.3, 0.05], position: [0, 0.66, -0.74], rotation: [-0.22, 0, 0], explode: [0, 0.2, -0.6], material: 'body' },
    { shape: 'box', args: [1.86, 1.18, 0.01], position: [0, 0.66, -0.71], rotation: [-0.22, 0, 0], explode: [0, 0.25, 0.25], material: 'screen' },
  ],

  watch: [
    { shape: 'box', args: [0.82, 0.96, 0.26], position: [0, 0, 0], explode: [0, 0, 0], material: 'body' },
    { shape: 'box', args: [0.72, 0.86, 0.02], position: [0, 0, 0.14], explode: [0, 0, 0.6], material: 'screen' },
    { shape: 'box', args: [0.56, 0.9, 0.06], position: [0, 0.92, -0.02], explode: [0, 0.45, 0], material: 'soft' },
    { shape: 'box', args: [0.56, 0.9, 0.06], position: [0, -0.92, -0.02], explode: [0, -0.45, 0], material: 'soft' },
    { shape: 'cylinder', args: [0.06, 0.06, 0.1, 20], position: [0.46, 0.16, 0], rotation: [0, 0, HALF_PI], explode: [0.4, 0, 0], material: 'metal' },
    { shape: 'cylinder', args: [0.24, 0.24, 0.05, 32], position: [0, 0, -0.15], rotation: [HALF_PI, 0, 0], explode: [0, 0, -0.55], material: 'glass' },
    { shape: 'box', args: [0.5, 0.5, 0.06], position: [0, 0, 0], explode: [0.75, 0, 0.3], material: 'battery' },
  ],

  headphones: [
    { shape: 'torus', args: [0.82, 0.06, 12, 48, Math.PI], position: [0, 0.15, 0], explode: [0, 0.45, 0], material: 'body' },
    { shape: 'cylinder', args: [0.36, 0.36, 0.24, 40], position: [-0.82, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [-0.4, 0, 0], material: 'body' },
    { shape: 'cylinder', args: [0.36, 0.36, 0.24, 40], position: [0.82, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [0.4, 0, 0], material: 'body' },
    { shape: 'cylinder', args: [0.32, 0.32, 0.12, 40], position: [-0.64, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [0.35, 0, 0], material: 'soft' },
    { shape: 'cylinder', args: [0.32, 0.32, 0.12, 40], position: [0.64, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [-0.35, 0, 0], material: 'soft' },
    { shape: 'cylinder', args: [0.2, 0.2, 0.03, 32], position: [-0.72, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [0.1, 0, 0.55], material: 'metal' },
    { shape: 'cylinder', args: [0.2, 0.2, 0.03, 32], position: [0.72, -0.1, 0], rotation: [0, 0, HALF_PI], explode: [-0.1, 0, 0.55], material: 'metal' },
  ],

  earbuds: [
    { shape: 'box', args: [1, 0.62, 0.46], position: [0, -0.3, 0], explode: [0, -0.3, 0], material: 'body' },
    { shape: 'box', args: [1, 0.18, 0.46], position: [0, 0.1, 0], explode: [0, 0.75, -0.2], material: 'body' },
    { shape: 'box', args: [0.7, 0.3, 0.3], position: [0, -0.38, 0], explode: [0, -0.3, 0.65], material: 'battery' },
    { shape: 'sphere', args: [0.17, 24, 16], position: [-0.24, -0.02, 0], explode: [-0.4, 0.95, 0.3], material: 'body' },
    { shape: 'sphere', args: [0.17, 24, 16], position: [0.24, -0.02, 0], explode: [0.4, 0.95, 0.3], material: 'body' },
    { shape: 'capsule', args: [0.05, 0.3, 8, 16], position: [-0.24, -0.2, 0], explode: [-0.4, 0.95, 0.3], material: 'body' },
    { shape: 'capsule', args: [0.05, 0.3, 8, 16], position: [0.24, -0.2, 0], explode: [0.4, 0.95, 0.3], material: 'body' },
  ],

  display: [
    { shape: 'box', args: [2.6, 1.5, 0.07], position: [0, 0.75, 0], explode: [0, 0, 0], material: 'body' },
    { shape: 'box', args: [2.5, 1.4, 0.01], position: [0, 0.75, 0.04], explode: [0, 0, 0.8], material: 'screen' },
    { shape: 'box', args: [2.2, 1.2, 0.03], position: [0, 0.75, -0.02], explode: [0, 0, -0.5], material: 'board' },
    { shape: 'box', args: [0.14, 0.75, 0.1], position: [0, -0.1, -0.12], explode: [0, -0.2, -0.6], material: 'metal' },
    { shape: 'box', args: [0.9, 0.04, 0.55], position: [0, -0.46, 0], explode: [0, -0.5, 0], material: 'metal' },
  ],

  controller: [
    { shape: 'box', args: [1.3, 0.24, 0.62], position: [0, 0, 0], explode: [0, 0, 0], material: 'body' },
    { shape: 'capsule', args: [0.2, 0.5, 8, 16], position: [-0.6, -0.05, 0.25], rotation: [HALF_PI - 0.4, 0, 0.3], explode: [-0.4, 0, 0.2], material: 'dark' },
    { shape: 'capsule', args: [0.2, 0.5, 8, 16], position: [0.6, -0.05, 0.25], rotation: [HALF_PI - 0.4, 0, -0.3], explode: [0.4, 0, 0.2], material: 'dark' },
    { shape: 'box', args: [0.55, 0.02, 0.3], position: [0, 0.13, -0.08], explode: [0, 0.55, 0], material: 'glass' },
    { shape: 'cylinder', args: [0.09, 0.09, 0.12, 24], position: [-0.26, 0.17, 0.16], explode: [0, 0.7, 0], material: 'dark' },
    { shape: 'cylinder', args: [0.09, 0.09, 0.12, 24], position: [0.26, 0.17, 0.16], explode: [0, 0.7, 0], material: 'dark' },
    { shape: 'box', args: [0.3, 0.1, 0.16], position: [-0.48, 0.08, -0.36], explode: [0, 0.2, -0.5], material: 'dark' },
    { shape: 'box', args: [0.3, 0.1, 0.16], position: [0.48, 0.08, -0.36], explode: [0, 0.2, -0.5], material: 'dark' },
    { shape: 'box', args: [0.9, 0.04, 0.4], position: [0, 0, 0], explode: [0, -0.55, 0], material: 'board' },
  ],

  charger: [
    { shape: 'box', args: [0.7, 0.8, 0.42], position: [0, 0, 0], explode: [0, 0, 0], material: 'body' },
    { shape: 'cylinder', args: [0.035, 0.035, 0.32, 12], position: [-0.15, 0, -0.36], rotation: [HALF_PI, 0, 0], explode: [0, 0, -0.45], material: 'metal' },
    { shape: 'cylinder', args: [0.035, 0.035, 0.32, 12], position: [0.15, 0, -0.36], rotation: [HALF_PI, 0, 0], explode: [0, 0, -0.45], material: 'metal' },
    { shape: 'cylinder', args: [0.045, 0.045, 0.38, 12], position: [0, 0.22, -0.38], rotation: [HALF_PI, 0, 0], explode: [0, 0, -0.45], material: 'metal' },
    { shape: 'box', args: [0.56, 0.66, 0.04], position: [0, 0, 0], explode: [0.85, 0, 0], material: 'board' },
    { shape: 'box', args: [0.18, 0.06, 0.04], position: [0, 0.2, 0.22], explode: [0, 0, 0.45], material: 'dark' },
    { shape: 'box', args: [0.18, 0.06, 0.04], position: [0, 0.02, 0.22], explode: [0, 0, 0.45], material: 'dark' },
    { shape: 'box', args: [0.24, 0.08, 0.04], position: [0, -0.18, 0.22], explode: [0, 0, 0.45], material: 'dark' },
  ],

  ssd: [
    { shape: 'box', args: [2.2, 0.04, 0.6], position: [0, 0, 0], explode: [0, 0, 0], material: 'board' },
    { shape: 'box', args: [0.5, 0.06, 0.4], position: [-0.5, 0.05, 0], explode: [0, 0.45, 0], material: 'dark' },
    { shape: 'box', args: [0.5, 0.06, 0.4], position: [0.15, 0.05, 0], explode: [0, 0.45, 0], material: 'dark' },
    { shape: 'box', args: [0.3, 0.06, 0.3], position: [0.7, 0.05, 0], explode: [0, 0.45, 0], material: 'dark' },
    { shape: 'box', args: [1.7, 0.01, 0.52], position: [0.05, 0.09, 0], explode: [0, 0.95, 0], material: 'body' },
    { shape: 'box', args: [0.12, 0.05, 0.5], position: [-1.13, 0, 0], explode: [-0.45, 0, 0], material: 'metal' },
  ],

  puck: [
    { shape: 'cylinder', args: [0.62, 0.62, 0.16, 48], position: [0, 0, 0], explode: [0, -0.35, 0], material: 'body' },
    { shape: 'cylinder', args: [0.58, 0.58, 0.03, 48], position: [0, 0.095, 0], explode: [0, 0.7, 0], material: 'glass' },
    { shape: 'torus', args: [0.38, 0.05, 12, 48], position: [0, 0.05, 0], rotation: [HALF_PI, 0, 0], explode: [0, 0.42, 0], material: 'metal' },
    { shape: 'cylinder', args: [0.3, 0.3, 0.05, 32], position: [0, 0.02, 0], explode: [0, 0.18, 0], material: 'battery' },
    { shape: 'cylinder', args: [0.5, 0.5, 0.02, 48], position: [0, -0.03, 0], explode: [0, -0.05, 0], material: 'board' },
  ],
};
