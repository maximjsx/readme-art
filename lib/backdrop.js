import { BadRequest } from './params.js';

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

function random(seedText) {
  let seed = 0;
  for (const char of seedText) {
    seed = Math.imul(seed ^ char.charCodeAt(0), 2654435761);
  }
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function fetchImage(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new BadRequest(`bg is not a valid URL: ${url}`);
  }
  if (parsed.protocol !== 'https:' || parsed.hostname === 'localhost' || /^[\d.:[\]]+$/.test(parsed.hostname)) {
    throw new BadRequest('bg must be a public https URL');
  }

  const response = await fetch(parsed, { signal: AbortSignal.timeout(5000) });
  const type = response.headers.get('content-type')?.split(';')[0];
  if (!response.ok || !IMAGE_TYPES.includes(type)) {
    throw new BadRequest(`bg did not return an image (status ${response.status}, type ${type})`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > MAX_IMAGE_BYTES) {
    throw new BadRequest('bg image is larger than 4 MB');
  }
  return `data:${type};base64,${bytes.toString('base64')}`;
}

export function backdrop({ width, height, theme, seed, animate, image, grain }) {
  const next = random(seed);
  const blur = Math.round(Math.min(width, height) * 0.22);
  let blobs = '';
  const count = theme.blobs.length + 2;

  for (let i = 0; i < count; i++) {
    const cx = (i + 0.5) / count * width + (next() - 0.5) * width * 0.15;
    const cy = next() * height;
    const r = height * (0.45 + next() * 0.45);
    const color = theme.blobs[i % theme.blobs.length];
    const motion = animate
      ? `<animateTransform attributeName="transform" type="translate" values="0 0;${Math.round((next() - 0.5) * width * 0.25)} ${Math.round((next() - 0.5) * height * 0.5)};0 0" dur="${(9 + next() * 9).toFixed(1)}s" repeatCount="indefinite"/>`
      : '';
    blobs += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" opacity="${(0.55 + next() * 0.35).toFixed(2)}">${motion}</circle>`;
  }

  const defs = `<filter id="bg-blur" filterUnits="userSpaceOnUse" x="${-width}" y="${-height}" width="${width * 3}" height="${height * 3}"><feGaussianBlur stdDeviation="${blur}"/></filter>`
    + `<filter id="bg-photo-blur"><feGaussianBlur stdDeviation="${Math.round(height * 0.035)}"/></filter>`
    + '<filter id="bg-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>'
    + '<radialGradient id="bg-vignette" cx="50%" cy="50%" r="75%"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.55"/></radialGradient>';

  const margin = height * 0.1;
  const photo = image
    ? `<image href="${image}" x="${-margin}" y="${-margin}" width="${width + margin * 2}" height="${height + margin * 2}" preserveAspectRatio="xMidYMid slice" filter="url(#bg-photo-blur)"/>`
      + `<rect width="${width}" height="${height}" fill="${theme.base}" opacity="0.3"/>`
    : '';

  const body = `<rect width="${width}" height="${height}" fill="${theme.base}"/>`
    + (image ? photo : `<g filter="url(#bg-blur)">${blobs}</g>`)
    + (grain ? `<rect width="${width}" height="${height}" filter="url(#bg-grain)" opacity="0.07"/>` : '')
    + `<rect width="${width}" height="${height}" fill="url(#bg-vignette)"/>`;

  return { defs, body };
}
