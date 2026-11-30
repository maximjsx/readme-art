import { darken, gradientStops, lighten, luminance } from './colors.js';
import { shapeText } from './fonts.js';
import { lettering } from './lettering.js';
import { escapeXml } from './params.js';

export const LOOKS = { solid: true, dark: true, outline: true, gradient: true };
export const EFFECTS = { none: true, shine: true, ring: true, pulse: true };

// 24x24 stroke icons.
export const ICONS = {
  none: '',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  docs: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z',
  play: 'M8 5v14l11-7z',
  chat: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-5 4v-4H6a2 2 0 0 1-2-2z',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z',
  code: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  box: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
};

export function renderButton({ text, icon, look, theme, accent, height, radius, effect }) {
  const margin = Math.round(height * (effect === 'ring' || effect === 'pulse' ? 0.3 : 0.18));
  const fontSize = height * 0.36;
  const shape = shapeText(text, 'poppins-semibold', fontSize);
  const iconSize = icon === 'none' ? 0 : fontSize * 1.25;
  const gap = iconSize ? fontSize * 0.55 : 0;
  const padX = height * 0.42;
  const width = Math.round(padX * 2 + iconSize + gap + shape.width);
  const canvasWidth = width + margin * 2;
  const canvasHeight = height + margin * 2;
  const rx = Math.min(radius ?? height / 2, height / 2);
  const filled = look === 'solid' || look === 'gradient';
  const fillTone = look === 'gradient' ? theme.text[1] ?? accent : accent;
  const ink = filled ? [luminance(fillTone) > 0.4 ? darken(fillTone, 0.75) : '#ffffff'] : [accent];
  const border = look === 'gradient' ? 'url(#border)' : accent;
  const contentX = margin + padX;
  const label = lettering({
    id: 'label', shape, size: fontSize, colors: ink, style: 'flat',
    x: contentX + iconSize + gap, y: margin + (height - shape.height) / 2,
  });
  const iconMarkup = iconSize
    ? `<g transform="translate(${contentX} ${margin + (height - iconSize) / 2}) scale(${(iconSize / 24).toFixed(3)})">`
      + `<path d="${ICONS[icon]}" fill="none" stroke="${ink[0]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`
    : '';

  const box = `x="${margin}" y="${margin}" width="${width}" height="${height}" rx="${rx}"`;
  const inner = `x="${margin + 1.5}" y="${margin + 1.5}" width="${width - 3}" height="${height - 3}" rx="${Math.max(0, rx - 1.5)}"`;
  const fill = look === 'gradient'
    ? `<linearGradient id="fill" x1="0" y1="0" x2="1" y2="0.4">${gradientStops(theme.text)}</linearGradient>`
    : `<linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(accent, 0.1)}"/><stop offset="1" stop-color="${darken(accent, 0.12)}"/></linearGradient>`;
  const glow = { ring: ring(box, width, height, rx, accent, margin), pulse: pulse(box, accent, margin) }[effect] ?? { defs: '', below: '', above: '' };
  const defs = fill
    + `<linearGradient id="border">${gradientStops(theme.text)}</linearGradient>`
    + '<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.45"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.08"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
    + `<radialGradient id="shadow"><stop offset="0" stop-color="${look === 'outline' ? '#000000' : fillTone}" stop-opacity="0.4"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>`
    + '<linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
    + `<clipPath id="pill"><rect ${box}/></clipPath>`
    + label.defs + glow.defs;

  const shadow = look === 'outline'
    ? ''
    : `<ellipse cx="${canvasWidth / 2}" cy="${margin + height * 0.95}" rx="${width * 0.48}" ry="${margin}" fill="url(#shadow)"/>`;
  const surface = {
    solid: `<rect ${box} fill="url(#fill)"/><rect ${inner} fill="url(#gloss)" opacity="0.6"/>`
      + `<rect ${box} fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5"/>`,
    gradient: `<rect ${box} fill="url(#fill)"/><rect ${inner} fill="url(#gloss)"/>`
      + `<rect ${box} fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5"/>`,
    dark: `<rect ${box} fill="${theme.base}"/><rect ${inner} fill="url(#gloss)" opacity="0.35"/>`
      + `<rect ${inner} fill="none" stroke="${border}" stroke-width="2"/>`,
    outline: `<rect ${inner} fill="none" stroke="${border}" stroke-width="2"/>`,
  }[look];
  const shine = effect === 'shine'
    ? `<g clip-path="url(#pill)"><rect x="${-height}" y="${margin}" width="${height}" height="${height}" fill="url(#shine)" transform="skewX(-20)">`
      + `<animate attributeName="x" values="${-height * 1.5};${canvasWidth + height};${canvasWidth + height}" keyTimes="0;0.35;1" dur="4s" repeatCount="indefinite"/></rect></g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}" role="img">`
    + `<title>${escapeXml(text)}</title><defs>${defs}</defs>`
    + glow.below + shadow + surface + shine + glow.above + iconMarkup + label.body
    + '</svg>';
}

// Two bright segments chase each other around the border, with a blurred copy as glow.
function ring(box, width, height, rx, accent, margin) {
  const perimeter = 2 * (width + height) - (8 - 2 * Math.PI) * rx;
  const segment = perimeter * 0.22;
  const gap = perimeter / 2 - segment;
  const light = lighten(accent, 0.55);
  const dash = `stroke-dasharray="${segment.toFixed(1)} ${gap.toFixed(1)}" stroke-linecap="round"`;
  const motion = `<animate attributeName="stroke-dashoffset" values="0;${(-perimeter).toFixed(1)}" dur="5s" repeatCount="indefinite"/>`;
  return {
    defs: `<filter id="ring-blur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${(margin * 0.28).toFixed(1)}"/></filter>`,
    below: `<rect ${box} fill="none" stroke="${accent}" stroke-width="${(margin * 0.5).toFixed(1)}" ${dash} filter="url(#ring-blur)" opacity="0.9">${motion}</rect>`,
    above: `<rect ${box} fill="none" stroke="${light}" stroke-width="2.5" ${dash}>${motion}</rect>`,
  };
}

// A soft halo that breathes around the whole button.
function pulse(box, accent, margin) {
  return {
    defs: `<filter id="pulse-blur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${(margin * 0.35).toFixed(1)}"/></filter>`,
    below: `<rect ${box} fill="none" stroke="${accent}" stroke-width="${(margin * 0.6).toFixed(1)}" filter="url(#pulse-blur)">`
      + '<animate attributeName="opacity" values="0.25;0.9;0.25" dur="2.6s" repeatCount="indefinite"/></rect>',
    above: '',
  };
}
