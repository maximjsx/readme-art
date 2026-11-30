import { backdrop } from './backdrop.js';
import { gradientStops } from './colors.js';
import { shapeToFit } from './fonts.js';
import { bleed, lettering } from './lettering.js';
import { escapeXml } from './params.js';

export function renderBanner({ title, subtitle, tag, font, style, theme, width, height, radius, edge, animate, image, imageBlur, scene, seed, grain = true }) {
  const baseSize = height * (tag && subtitle ? 0.25 : 0.3);
  const blocks = [];
  let titleSize = baseSize;
  if (title) {
    const titleFit = shapeToFit(title, font, baseSize, width * 0.84);
    titleSize = titleFit.size;
    const titleBleed = bleed(style, titleSize);
    blocks.push({
      height: titleFit.shape.height + (style === '3d' ? titleBleed.bottom - titleBleed.top : 0),
      render: y => lettering({
        id: 'title', shape: titleFit.shape, size: titleSize, colors: theme.text, style,
        x: (width - titleFit.shape.width) / 2, y,
      }),
    });
  }

  if (tag) {
    const tagFit = shapeToFit(tag, font, baseSize * 0.36, width * 0.6);
    const padX = tagFit.size * 0.9;
    const padY = tagFit.size * 0.55;
    const pillWidth = tagFit.shape.width + padX * 2;
    const pillHeight = tagFit.shape.height + padY * 2;
    blocks.push({ height: pillHeight, render: y => {
      const pillX = (width - pillWidth) / 2;
      const text = lettering({
        id: 'tag', shape: tagFit.shape, size: tagFit.size, colors: ['#ffffff'], style: 'flat',
        x: pillX + padX, y: y + padY,
      });
      return {
        defs: text.defs + `<linearGradient id="tag-border">${gradientStops(theme.text)}</linearGradient>`,
        body: `<rect x="${pillX}" y="${y}" width="${pillWidth}" height="${pillHeight}" rx="${tagFit.size * 0.4}" fill="${theme.base}" fill-opacity="0.6" stroke="url(#tag-border)" stroke-width="${Math.max(2, tagFit.size * 0.14)}"/>`
          + text.body,
      };
    } });
  }

  if (subtitle) {
    const subtitleFit = shapeToFit(subtitle, 'poppins-semibold', Math.max(14, baseSize * 0.27), width * 0.8);
    blocks.push({ id: 'subtitle', height: subtitleFit.shape.height, render: y => {
      return lettering({
        id: 'subtitle', shape: subtitleFit.shape, size: subtitleFit.size, colors: ['#ffffff'], style: 'flat',
        x: (width - subtitleFit.shape.width) / 2, y, opacity: 0.88,
      });
    } });
  }

  const gap = titleSize * 0.26;
  const stackHeight = blocks.reduce((sum, block) => sum + block.height, 0) + gap * (blocks.length - 1);
  let y = (height - stackHeight) / 2;
  let defs = '';
  let body = '';
  let subtitleTop = null;
  for (const block of blocks) {
    if (block.id === 'subtitle') {
      subtitleTop = y;
    }
    const rendered = block.render(y);
    defs += rendered.defs;
    body += rendered.body;
    y += block.height + gap;
  }

  const background = backdrop({ width, height, theme, seed, animate, image, imageBlur, scene, tint: blocks.length > 0, grain });
  // Scenes and photos are busy where the subtitle sits; a shade rising from the bottom keeps it readable.
  const shade = subtitleTop !== null && (scene || image) ? scrim(width, height, subtitleTop, theme.base) : { defs: '', body: '' };
  const feather = Math.round(Math.min(width, height) * 0.06);
  const frame = edge === 'soft'
    ? `<filter id="feather" filterUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}"><feGaussianBlur stdDeviation="${feather / 2}"/></filter>`
      + `<mask id="frame"><rect x="${feather}" y="${feather}" width="${width - feather * 2}" height="${height - feather * 2}" rx="${radius}" fill="#ffffff" filter="url(#feather)"/></mask>`
    : `<clipPath id="frame"><rect width="${width}" height="${height}" rx="${radius}"/></clipPath>`;
  const border = edge === 'soft'
    ? ''
    : `<rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${radius}" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">`
    + `<title>${escapeXml(title || subtitle || tag || 'banner')}</title>`
    + `<defs>${frame}${background.defs}${shade.defs}${defs}</defs>`
    + `<g ${edge === 'soft' ? 'mask' : 'clip-path'}="url(#frame)">${background.body}${shade.body}${body}</g>`
    + border
    + '</svg>';
}

function scrim(width, height, subtitleTop, color) {
  const start = Math.max(0, (subtitleTop - height * 0.22) / height);
  const middle = Math.min(1, start + (1 - start) * 0.45);
  return {
    defs: `<linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">`
      + `<stop offset="${start.toFixed(3)}" stop-color="${color}" stop-opacity="0"/>`
      + `<stop offset="${middle.toFixed(3)}" stop-color="${color}" stop-opacity="0.62"/>`
      + `<stop offset="1" stop-color="${color}" stop-opacity="0.85"/></linearGradient>`,
    body: `<rect width="${width}" height="${height}" fill="url(#scrim)"/>`,
  };
}
