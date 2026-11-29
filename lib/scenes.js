import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { darken, gradientStops, lighten, mix } from './colors.js';
import { random } from './backdrop.js';

const SCENE_DIR = join(process.cwd(), 'scenes');
const IMAGE_TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

const BUILT_IN = {
  mountains: renderMountains,
  forest: renderForest,
  ocean: renderOcean,
  night: renderNight,
  city: renderCity,
  dunes: renderDunes,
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

const fixed = value => value.toFixed(1);

function palette(theme) {
  return {
    sky: [theme.blobs[2] ?? theme.base, theme.blobs[0], theme.blobs[1] ?? theme.blobs[0]],
    night: darken(theme.base, 0.6),
    sun: lighten(theme.text[0], 0.85),
  };
}

function skyAndSun({ width, height, sky, sun, sunX, sunY, sunRadius }) {
  return `<defs><linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">${gradientStops(sky)}</linearGradient>`
    + `<radialGradient id="scene-halo"><stop offset="0.35" stop-color="${sun}" stop-opacity="0.55"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect width="${width}" height="${height}" fill="url(#scene-sky)"/>`
    + `<circle cx="${fixed(sunX)}" cy="${fixed(sunY)}" r="${fixed(sunRadius * 2.2)}" fill="url(#scene-halo)"/>`
    + `<circle cx="${fixed(sunX)}" cy="${fixed(sunY)}" r="${fixed(sunRadius)}" fill="${sun}"/>`;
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
  return points.map(([x, y]) => `${fixed(x)},${fixed(y)}`).join(' ');
}

// A smooth hill line through evenly spaced points, closed along the bottom edge.
function hills(next, width, height, baseline, amplitude, bumps) {
  const points = Array.from({ length: bumps + 1 }, (_, i) => [i / bumps * width, height * (baseline - amplitude * next())]);
  let d = `M0 ${height}L0 ${fixed(points[0][1])}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const middle = (x0 + x1) / 2;
    d += `C${fixed(middle)} ${fixed(y0)} ${fixed(middle)} ${fixed(y1)} ${fixed(x1)} ${fixed(y1)}`;
  }
  return d + `L${width} ${height}Z`;
}

function pine(x, base, size) {
  const half = size * 0.32;
  let d = '';
  for (let tier = 0; tier < 3; tier++) {
    const top = base - size * (0.45 + tier * 0.27);
    const bottom = base - size * tier * 0.24;
    const spread = half * (1 - tier * 0.22);
    d += `M${fixed(x)} ${fixed(top)}L${fixed(x + spread)} ${fixed(bottom)}L${fixed(x - spread)} ${fixed(bottom)}Z`;
  }
  return d + `M${fixed(x - size * 0.04)} ${fixed(base)}h${fixed(size * 0.08)}v${fixed(size * 0.1)}h${fixed(-size * 0.08)}Z`;
}

function renderMountains({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  return skyAndSun({ width, height, sky, sun, sunX: width * (0.35 + next() * 0.3), sunY: height * 0.56, sunRadius: height * 0.22 })
    + `<polygon points="${ridge(next, width, height, 0.8, 0.32, 10)}" fill="${mix(sky[2], night, 0.55)}"/>`
    + `<polygon points="${ridge(next, width, height, 0.9, 0.3, 8)}" fill="${mix(sky[2], night, 0.8)}"/>`
    + `<polygon points="${ridge(next, width, height, 0.99, 0.18, 14)}" fill="${night}"/>`;
}

function renderForest({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  let body = skyAndSun({ width, height, sky, sun, sunX: width * (0.3 + next() * 0.4), sunY: height * 0.45, sunRadius: height * 0.16 });
  for (const [base, size, shade] of [[0.8, 0.26, 0.5], [0.92, 0.34, 0.75], [1.03, 0.44, 1]]) {
    const color = mix(sky[2], night, 0.45 + shade * 0.5);
    let trees = '';
    for (let x = -10; x < width + 20; x += height * size * (0.35 + next() * 0.45)) {
      trees += pine(x, height * base, height * size * (0.75 + next() * 0.4));
    }
    body += `<path d="${hills(next, width, height, base + 0.02, 0.04, 6)}" fill="${color}"/><path d="${trees}" fill="${color}"/>`;
  }
  return body;
}

function renderOcean({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  const horizon = height * 0.62;
  const sunX = width * (0.3 + next() * 0.4);
  const sunRadius = height * 0.2;
  let body = skyAndSun({ width, height, sky, sun, sunX, sunY: horizon - sunRadius * 0.35, sunRadius });
  body += `<defs><linearGradient id="scene-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(sky[2], night, 0.35)}"/><stop offset="1" stop-color="${night}"/></linearGradient></defs>`
    + `<rect y="${fixed(horizon)}" width="${width}" height="${fixed(height - horizon)}" fill="url(#scene-sea)"/>`;
  for (let i = 0; i < 9; i++) {
    const y = horizon + 6 + i * (height - horizon) / 9;
    const span = sunRadius * (1.6 - i * 0.12) * (0.7 + next() * 0.3);
    body += `<rect x="${fixed(sunX - span / 2)}" y="${fixed(y)}" width="${fixed(span)}" height="${fixed(2 + i * 0.4)}" rx="2" fill="${sun}" fill-opacity="${(0.75 - i * 0.07).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 14; i++) {
    const x = next() * width;
    const y = horizon + 10 + next() * (height - horizon - 12);
    const w = 20 + next() * 50;
    body += `<path d="M${fixed(x)} ${fixed(y)}q${fixed(w / 4)} -3 ${fixed(w / 2)} 0t${fixed(w / 2)} 0" fill="none" stroke="${sun}" stroke-opacity="0.18" stroke-width="1.5"/>`;
  }
  return body;
}

function renderNight({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  const top = darken(theme.base, 0.3);
  let body = `<defs><linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${mix(sky[0], top, 0.4)}"/></linearGradient>`
    + `<radialGradient id="scene-halo"><stop offset="0.3" stop-color="${sun}" stop-opacity="0.35"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect width="${width}" height="${height}" fill="url(#scene-sky)"/>`;
  for (let i = 0; i < Math.round(width * height / 2500); i++) {
    body += `<circle cx="${fixed(next() * width)}" cy="${fixed(next() * height * 0.75)}" r="${(0.5 + next() * 1.3).toFixed(2)}" fill="#ffffff" fill-opacity="${(0.3 + next() * 0.7).toFixed(2)}"/>`;
  }
  const moonX = width * (0.65 + next() * 0.2);
  const moonY = height * 0.3;
  const moon = height * 0.11;
  return body
    + `<circle cx="${fixed(moonX)}" cy="${fixed(moonY)}" r="${fixed(moon * 3)}" fill="url(#scene-halo)"/>`
    + `<mask id="scene-moon"><circle cx="${fixed(moonX)}" cy="${fixed(moonY)}" r="${fixed(moon)}" fill="#ffffff"/><circle cx="${fixed(moonX + moon * 0.45)}" cy="${fixed(moonY - moon * 0.2)}" r="${fixed(moon * 0.9)}" fill="#000000"/></mask>`
    + `<circle cx="${fixed(moonX)}" cy="${fixed(moonY)}" r="${fixed(moon)}" fill="${sun}" mask="url(#scene-moon)"/>`
    + `<path d="${hills(next, width, height, 0.82, 0.12, 5)}" fill="${mix(sky[0], night, 0.75)}"/>`
    + `<path d="${hills(next, width, height, 0.94, 0.08, 7)}" fill="${night}"/>`;
}

function renderCity({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  let body = skyAndSun({ width, height, sky, sun, sunX: width * (0.3 + next() * 0.4), sunY: height * 0.5, sunRadius: height * 0.2 });
  const glow = lighten(theme.text[0], 0.4);
  for (const [shade, minHeight, maxHeight, windows] of [[0.55, 0.3, 0.55, false], [0.92, 0.2, 0.6, true]]) {
    const color = mix(sky[2], night, shade);
    let x = -5;
    while (x < width) {
      const w = height * (0.08 + next() * 0.1);
      const h = height * (minHeight + next() * (maxHeight - minHeight));
      body += `<rect x="${fixed(x)}" y="${fixed(height - h)}" width="${fixed(w + 1)}" height="${fixed(h)}" fill="${color}"/>`;
      if (windows) {
        const size = Math.max(2, w * 0.13);
        for (let wy = height - h + size * 1.5; wy < height - size; wy += size * 2.2) {
          for (let wx = x + size; wx < x + w - size; wx += size * 2) {
            if (next() < 0.3) {
              body += `<rect x="${fixed(wx)}" y="${fixed(wy)}" width="${fixed(size)}" height="${fixed(size)}" fill="${glow}" fill-opacity="${(0.5 + next() * 0.5).toFixed(2)}"/>`;
            }
          }
        }
      }
      x += w + height * next() * 0.02;
    }
  }
  return body;
}

function renderDunes({ width, height, theme, next }) {
  const { sky, night, sun } = palette(theme);
  let body = skyAndSun({ width, height, sky, sun, sunX: width * (0.3 + next() * 0.4), sunY: height * 0.42, sunRadius: height * 0.24 });
  for (const [base, amplitude, shade] of [[0.68, 0.12, 0.25], [0.8, 0.14, 0.5], [0.93, 0.12, 0.8]]) {
    body += `<path d="${hills(next, width, height, base, amplitude, 3)}" fill="${mix(theme.blobs[0], night, shade)}"/>`;
  }
  return body;
}
