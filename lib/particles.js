import { random } from './backdrop.js';

export const KINDS = { petals: true, snow: true, stars: true, embers: true };

function shape(kind, next, color) {
  switch (kind) {
    case 'petals': {
      const rx = 2.5 + next() * 2.5;
      return `<ellipse rx="${rx.toFixed(1)}" ry="${(rx * 0.55).toFixed(1)}" fill="${color}"/>`;
    }
    case 'stars': {
      const r = 1.5 + next() * 2.5;
      return `<path d="M0 ${-r * 2}L${r * 0.45} ${-r * 0.45}L${r * 2} 0L${r * 0.45} ${r * 0.45}L0 ${r * 2}L${-r * 0.45} ${r * 0.45}L${-r * 2} 0L${-r * 0.45} ${-r * 0.45}Z" fill="${color}"/>`;
    }
    default:
      return `<circle r="${(1 + next() * 2).toFixed(1)}" fill="${color}"/>`;
  }
}

// Every particle starts at a negative begin time, so the image is already full on the first frame.
export function renderParticles({ kind, colors, width, height, count, seed }) {
  const next = random(seed);
  let particles = '';

  for (let i = 0; i < count; i++) {
    const color = colors[i % colors.length];
    const x = next() * width;
    const duration = 5 + next() * 7;
    const begin = `-${(next() * duration).toFixed(2)}s`;
    const opacity = (0.45 + next() * 0.55).toFixed(2);

    if (kind === 'stars') {
      const y = next() * height;
      particles += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${opacity}">${shape(kind, next, color)}`
        + `<animate attributeName="opacity" values="0;${opacity};0" dur="${(2 + next() * 3).toFixed(1)}s" begin="${begin}" repeatCount="indefinite"/></g>`;
      continue;
    }

    const rising = kind === 'embers';
    const drift = (next() - 0.5) * width * 0.25;
    const from = rising ? height + 10 : -10;
    const to = rising ? -10 : height + 10;
    particles += `<g opacity="${opacity}">`
      + `<animateTransform attributeName="transform" type="translate" values="${x.toFixed(1)} ${from};${(x + drift).toFixed(1)} ${to}" dur="${duration.toFixed(1)}s" begin="${begin}" repeatCount="indefinite"/>`
      + `<g>${shape(kind, next, color)}<animateTransform attributeName="transform" type="rotate" values="0;${next() > 0.5 ? 360 : -360}" dur="${(3 + next() * 4).toFixed(1)}s" begin="${begin}" repeatCount="indefinite"/></g>`
      + '</g>';
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>${kind}</title>${particles}</svg>`;
}
