import { darken, gradientStops } from './colors.js';

export const STYLES = { flat: true, glow: true, '3d': true, outline: true };

const depthOf = size => Math.max(3, Math.round(size * 0.11));

export function bleed(style, size) {
  switch (style) {
    case 'glow':
      return { x: size * 0.4, top: size * 0.4, bottom: size * 0.4 };
    case '3d':
      return { x: size * 0.15, top: size * 0.12, bottom: size * 0.2 + depthOf(size) };
    case 'outline':
      return { x: size * 0.05, top: size * 0.05, bottom: size * 0.05 };
    default:
      return { x: size * 0.02, top: size * 0.02, bottom: size * 0.02 };
  }
}

export function lettering({ id, shape, size, colors, style, x, y, opacity = 1 }) {
  const { d, left, top, width, height } = shape;
  const horizontal = `<linearGradient id="${id}-fill" gradientUnits="userSpaceOnUse" x1="${left}" y1="0" x2="${left + width}" y2="0">${gradientStops(colors)}</linearGradient>`;
  const vertical = `<linearGradient id="${id}-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="${top + height}">${gradientStops(colors)}</linearGradient>`;
  const place = `translate(${(x - left).toFixed(2)} ${(y - top).toFixed(2)})`;

  switch (style) {
    case 'glow': {
      const defs = horizontal
        + `<filter id="${id}-glow" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="${(size * 0.11).toFixed(1)}"/></filter>`;
      const body = `<g transform="${place}">`
        + `<path d="${d}" fill="url(#${id}-fill)" filter="url(#${id}-glow)" opacity="0.9"/>`
        + `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${(size * 0.07).toFixed(1)}" stroke-linejoin="round" opacity="0.85"/>`
        + `<path d="${d}" fill="url(#${id}-fill)"/>`
        + '</g>';
      return { defs, body };
    }
    case '3d': {
      const depth = depthOf(size);
      const last = colors[colors.length - 1];
      const side = darken(last, 0.55);
      const rim = darken(last, 0.78);
      const outlineWidth = (size * 0.09).toFixed(1);
      const defs = vertical
        + `<path id="${id}-glyphs" d="${d}"/>`
        + `<filter id="${id}-shadow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="${(size * 0.06).toFixed(1)}"/></filter>`;
      let extrusion = '';
      for (let step = 1; step <= depth; step++) {
        extrusion += `<use href="#${id}-glyphs" y="${step}" fill="${side}"/>`;
      }
      const body = `<g transform="${place}">`
        + `<use href="#${id}-glyphs" y="${depth + size * 0.06}" fill="#000000" opacity="0.45" filter="url(#${id}-shadow)"/>`
        + `<use href="#${id}-glyphs" y="${depth}" fill="${rim}" stroke="${rim}" stroke-width="${outlineWidth}" stroke-linejoin="round"/>`
        + `<use href="#${id}-glyphs" fill="${rim}" stroke="${rim}" stroke-width="${outlineWidth}" stroke-linejoin="round"/>`
        + extrusion
        + `<use href="#${id}-glyphs" fill="url(#${id}-fill)"/>`
        + `<use href="#${id}-glyphs" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="${Math.max(1, size * 0.015).toFixed(1)}"/>`
        + '</g>';
      return { defs, body };
    }
    case 'outline':
      return {
        defs: horizontal,
        body: `<path transform="${place}" d="${d}" fill="none" stroke="url(#${id}-fill)" stroke-width="${Math.max(1.5, size * 0.04).toFixed(1)}" stroke-linejoin="round"/>`,
      };
    default:
      return { defs: horizontal, body: `<path transform="${place}" d="${d}" fill="url(#${id}-fill)" fill-opacity="${opacity}"/>` };
  }
}
