import { shapeText } from './fonts.js';
import { bleed, lettering } from './lettering.js';
import { escapeXml } from './params.js';

export function renderHeading({ text, font, style, theme, size, width, align }) {
  const shape = shapeText(text, font, size);
  const margin = bleed(style, size);
  const height = Math.ceil(shape.height + margin.top + margin.bottom);
  const canvasWidth = Math.ceil(Math.max(width ?? 0, shape.width + margin.x * 2));

  const x = {
    left: margin.x,
    center: (canvasWidth - shape.width) / 2,
    right: canvasWidth - margin.x - shape.width,
  }[align];
  const { defs, body } = lettering({ id: 'heading', shape, size, colors: theme.text, style, x, y: margin.top });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${height}" viewBox="0 0 ${canvasWidth} ${height}" role="img">`
    + `<title>${escapeXml(text)}</title><defs>${defs}</defs>${body}</svg>`;
}
