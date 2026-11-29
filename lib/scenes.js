import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { darken, gradientStops, lighten, mix } from './colors.js';
import { random } from './backdrop.js';

const SCENE_DIR = join(process.cwd(), 'scenes');
const IMAGE_TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

const BUILT_IN = {
  mountains: renderMountains,
};

function sceneFiles() {
  if (!existsSync(SCENE_DIR)) {
    return {};
  }
  return Object.fromEntries(readdirSync(SCENE_DIR)
    .filter(file => extname(file).toLowerCase() in IMAGE_TYPES)
    .map(file => [file.slice(0, -extname(file).length).toLowerCase(), file]));
}

export function sceneNames() {
  return [...Object.keys(BUILT_IN), ...Object.keys(sceneFiles())];
}

export function sceneOptions() {
  return Object.fromEntries(sceneNames().map(name => [name, true]));
}

export function loadScene(name, { width, height, theme, seed }) {
  if (BUILT_IN[name]) {
    return { markup: BUILT_IN[name]({ width, height, theme, next: random(seed) }) };
  }
  const file = sceneFiles()[name];
  const bytes = readFileSync(join(SCENE_DIR, file));
  return { image: `data:${IMAGE_TYPES[extname(file).toLowerCase()]};base64,${bytes.toString('base64')}` };
}

function ridge(next, width, height, baseline, roughness, peaks) {
  const points = [[0, height]];
  for (let i = 0; i <= peaks; i++) {
    const x = Math.min(width, Math.max(0, (i + (next() - 0.5) * 0.6) / peaks * width));
    const peak = i % 2 === 1;
    const y = height * (baseline - roughness * (peak ? 0.55 + next() * 0.45 : next() * 0.3));
    points.push([x, y]);
  }
  points.push([width, height]);
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

function renderMountains({ width, height, theme, next }) {
  const sky = [theme.blobs[2] ?? theme.base, theme.blobs[0], theme.blobs[1] ?? theme.blobs[0]];
  const night = darken(theme.base, 0.6);
  const sunX = width * (0.35 + next() * 0.3);
  const sunY = height * 0.56;
  const sunRadius = height * 0.22;
  const sun = lighten(theme.text[0], 0.85);

  return `<defs><linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">${gradientStops(sky)}</linearGradient>`
    + `<radialGradient id="scene-halo"><stop offset="0.35" stop-color="${sun}" stop-opacity="0.55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect width="${width}" height="${height}" fill="url(#scene-sky)"/>`
    + `<circle cx="${sunX}" cy="${sunY}" r="${sunRadius * 2.2}" fill="url(#scene-halo)"/>`
    + `<circle cx="${sunX}" cy="${sunY}" r="${sunRadius}" fill="${sun}"/>`
    + `<polygon points="${ridge(next, width, height, 0.8, 0.32, 10)}" fill="${mix(sky[2], night, 0.55)}"/>`
    + `<polygon points="${ridge(next, width, height, 0.9, 0.3, 8)}" fill="${mix(sky[2], night, 0.8)}"/>`
    + `<polygon points="${ridge(next, width, height, 0.99, 0.18, 14)}" fill="${night}"/>`;
}
