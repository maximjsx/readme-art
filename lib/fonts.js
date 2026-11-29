import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import opentype from 'opentype.js';

export const FONTS = {
  pixel: 'PressStart2P-Regular.ttf',
  silkscreen: 'Silkscreen-Bold.ttf',
  bungee: 'Bungee-Regular.ttf',
  poppins: 'Poppins-Black.ttf',
  'poppins-semibold': 'Poppins-SemiBold.ttf',
  lilita: 'LilitaOne-Regular.ttf',
  righteous: 'Righteous-Regular.ttf',
  mono: 'SpaceMono-Bold.ttf',
  rubik: 'RubikMonoOne-Regular.ttf',
};

const FALLBACK = 'poppins';
const loaded = new Map();

function font(name) {
  if (!loaded.has(name)) {
    const buffer = readFileSync(join(process.cwd(), 'fonts', FONTS[name]));
    loaded.set(name, opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength)));
  }
  return loaded.get(name);
}

// Glyphs the chosen font lacks (umlauts in pixel fonts, for example) are taken from the fallback font.
export function shapeText(text, fontName, size, letterSpacing = 0) {
  const primary = font(fontName);
  const path = new opentype.Path();
  let x = 0;
  let previous = null;

  for (const char of text) {
    let face = primary;
    let glyph = primary.charToGlyph(char);
    if (glyph.index === 0 && char.trim()) {
      face = font(FALLBACK);
      glyph = face.charToGlyph(char);
    }
    if (previous?.face === face) {
      x += face.getKerningValue(previous.glyph, glyph) * size / face.unitsPerEm;
    }
    path.extend(glyph.getPath(x, 0, size, {}, face));
    x += glyph.advanceWidth * size / face.unitsPerEm + letterSpacing;
    previous = { face, glyph };
  }

  const box = path.getBoundingBox();
  return {
    d: path.toPathData(2),
    left: box.x1,
    top: box.y1,
    width: Math.max(box.x2 - box.x1, 1),
    height: Math.max(box.y2 - box.y1, 1),
  };
}

export function shapeToFit(text, fontName, size, maxWidth, letterSpacing = 0) {
  const shape = shapeText(text, fontName, size, letterSpacing);
  if (shape.width <= maxWidth) {
    return { shape, size };
  }
  const fitted = Math.floor(size * maxWidth / shape.width);
  return { shape: shapeText(text, fontName, fitted, letterSpacing * fitted / size), size: fitted };
}
