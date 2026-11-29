function channels(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map(offset => parseInt(value.slice(offset, offset + 2), 16));
}

function toHex(rgb) {
  return '#' + rgb.map(channel => Math.round(channel).toString(16).padStart(2, '0')).join('');
}

export function mix(hex, target, amount) {
  const from = channels(hex);
  const to = channels(target);
  return toHex(from.map((channel, i) => channel + (to[i] - channel) * amount));
}

export const darken = (hex, amount) => mix(hex, '#000000', amount);
export const lighten = (hex, amount) => mix(hex, '#ffffff', amount);

export function gradientStops(colors) {
  return colors
    .map((color, i) => `<stop offset="${colors.length === 1 ? 0 : i / (colors.length - 1)}" stop-color="${color}"/>`)
    .join('');
}

export function luminance(hex) {
  const [r, g, b] = channels(hex).map(channel => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
