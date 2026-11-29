import { random } from './backdrop.js';

const LEAF = r => `M0 ${-r}C${r * 0.9} ${-r * 0.4} ${r * 0.7} ${r * 0.6} 0 ${r}C${-r * 0.7} ${r * 0.6} ${-r * 0.9} ${-r * 0.4} 0 ${-r}Z`;
const HEART = r => `M0 ${r * 0.9}C${-r * 1.6} 0 ${-r * 0.9} ${-r * 1.3} 0 ${-r * 0.4}C${r * 0.9} ${-r * 1.3} ${r * 1.6} 0 0 ${r * 0.9}Z`;

export const KINDS = {
  petals: {
    colors: ['#ffc4dd', '#ff9ac6', '#ffe3ef'], count: 28, motion: 'fall', sway: 0.12, speed: [5, 12], spin: true,
    shape: (next, color) => {
      const rx = 2.5 + next() * 2.5;
      return `<ellipse rx="${rx.toFixed(1)}" ry="${(rx * 0.55).toFixed(1)}" fill="${color}"/>`;
    },
  },
  leaves: {
    colors: ['#7cb342', '#558b2f', '#a1745a', '#8d5a3b', '#f48fb1'], count: 20, motion: 'fall', sway: 0.18, speed: [6, 12], spin: true,
    shape: (next, color) => {
      const r = 4 + next() * 3;
      return `<path d="${LEAF(r)}" fill="${color}"/><path d="M0 ${-r * 0.8}L0 ${r * 0.9}" stroke="#000000" stroke-opacity="0.25" stroke-width="0.7"/>`;
    },
  },
  snow: {
    colors: ['#ffffff', '#e3f2ff'], count: 36, motion: 'fall', sway: 0.08, speed: [6, 13], spin: false,
    shape: (next, color) => `<circle r="${(1 + next() * 2.2).toFixed(1)}" fill="${color}"/>`,
  },
  rain: {
    colors: ['#a8c8ff', '#d6e4ff'], count: 60, motion: 'rain', speed: [0.6, 1.1],
  },
  confetti: {
    colors: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'], count: 30, motion: 'fall', sway: 0.15, speed: [4, 8], spin: true,
    shape: (next, color) => {
      const w = 3 + next() * 3;
      return `<rect x="${(-w / 2).toFixed(1)}" y="-1.5" width="${w.toFixed(1)}" height="3" fill="${color}"/>`;
    },
  },
  bubbles: {
    colors: ['#9be7ff', '#c3f0ff', '#ffffff'], count: 18, motion: 'rise', sway: 0.1, speed: [5, 10], spin: false,
    shape: (next, color) => {
      const r = 2.5 + next() * 4;
      return `<circle r="${r.toFixed(1)}" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1"/>`
        + `<circle cx="${(-r * 0.35).toFixed(1)}" cy="${(-r * 0.35).toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="#ffffff" fill-opacity="0.8"/>`;
    },
  },
  hearts: {
    colors: ['#ff4d6d', '#ff8fa3', '#ffccd5'], count: 16, motion: 'rise', sway: 0.12, speed: [5, 10], spin: false,
    shape: (next, color) => `<path d="${HEART(3 + next() * 3)}" fill="${color}"/>`,
  },
  embers: {
    colors: ['#ffb347', '#ff6a3d', '#ffd166'], count: 28, motion: 'rise', sway: 0.12, speed: [5, 12], spin: false,
    shape: (next, color) => `<circle r="${(1 + next() * 2).toFixed(1)}" fill="${color}"/>`,
  },
  fireflies: {
    colors: ['#f4ff81', '#c6ff00', '#fff59d'], count: 16, motion: 'wander',
  },
  stars: {
    colors: ['#ffffff', '#fff3b0'], count: 28, motion: 'twinkle',
    shape: (next, color) => {
      const r = 1.5 + next() * 2.5;
      return `<path d="M0 ${-r * 2}L${r * 0.45} ${-r * 0.45}L${r * 2} 0L${r * 0.45} ${r * 0.45}L0 ${r * 2}L${-r * 0.45} ${r * 0.45}L${-r * 2} 0L${-r * 0.45} ${-r * 0.45}Z" fill="${color}"/>`;
    },
  },
  fireworks: {
    colors: ['#ff595e', '#ffca3a', '#8ac926', '#4cc9f0', '#f72585'], count: 4, motion: 'burst',
  },
};

const fixed = value => value.toFixed(1);

function falling(kind, next, color, width, height) {
  const x = next() * width;
  const duration = kind.speed[0] + next() * (kind.speed[1] - kind.speed[0]);
  const begin = `-${(next() * duration).toFixed(2)}s`;
  const opacity = (0.45 + next() * 0.55).toFixed(2);
  const rising = kind.motion === 'rise';
  const from = rising ? height + 12 : -12;
  const to = rising ? -12 : height + 12;
  const sway = width * kind.sway * (0.5 + next() * 0.5);
  const drift = (next() - 0.5) * width * 0.2;
  const path = [0, 1, 2, 3, 4].map(step => {
    const t = step / 4;
    const side = step === 0 || step === 4 ? 0 : (step % 2 ? sway : -sway);
    return `${fixed(x + drift * t + side)} ${fixed(from + (to - from) * t)}`;
  }).join(';');
  const spin = kind.spin
    ? `<animateTransform attributeName="transform" type="rotate" values="0;${next() > 0.5 ? 360 : -360}" dur="${(2 + next() * 4).toFixed(1)}s" begin="${begin}" repeatCount="indefinite"/>`
    : '';
  return `<g opacity="${opacity}"><animateTransform attributeName="transform" type="translate" values="${path}" dur="${duration.toFixed(1)}s" begin="${begin}" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"/>`
    + `<g>${kind.shape(next, color)}${spin}</g></g>`;
}

function raindrop(kind, next, color, width, height) {
  const slant = width * 0.08;
  const x = next() * (width + slant) - slant;
  const duration = kind.speed[0] + next() * (kind.speed[1] - kind.speed[0]);
  const length = 8 + next() * 8;
  const ratio = slant / (height + 24);
  return `<g opacity="${(0.35 + next() * 0.5).toFixed(2)}">`
    + `<animateTransform attributeName="transform" type="translate" values="${fixed(x)} -12;${fixed(x + slant)} ${height + 12}" dur="${duration.toFixed(2)}s" begin="-${(next() * duration).toFixed(2)}s" repeatCount="indefinite"/>`
    + `<line x1="0" y1="0" x2="${fixed(-length * ratio)}" y2="${fixed(-length)}" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/></g>`;
}

function twinkle(kind, next, color, width, height) {
  const opacity = (0.45 + next() * 0.55).toFixed(2);
  return `<g transform="translate(${fixed(next() * width)} ${fixed(next() * height)})" opacity="${opacity}">${kind.shape(next, color)}`
    + `<animate attributeName="opacity" values="0;${opacity};0" dur="${(2 + next() * 3).toFixed(1)}s" begin="-${(next() * 5).toFixed(2)}s" repeatCount="indefinite"/></g>`;
}

function firefly(index, next, color, width, height) {
  const points = Array.from({ length: 5 }, () => `${fixed(next() * width)} ${fixed(next() * height)}`);
  points.push(points[0]);
  const duration = (10 + next() * 10).toFixed(1);
  return `<radialGradient id="glow-${index}"><stop offset="0" stop-color="${color}"/><stop offset="0.3" stop-color="${color}" stop-opacity="0.6"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
    + `<g><animateTransform attributeName="transform" type="translate" values="${points.join(';')}" dur="${duration}s" begin="-${(next() * duration).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keySplines="${Array(5).fill('0.4 0 0.6 1').join(';')}"/>`
    + `<circle r="${fixed(5 + next() * 3)}" fill="url(#glow-${index})"><animate attributeName="opacity" values="0.15;1;0.15" dur="${(1.5 + next() * 2).toFixed(1)}s" begin="-${(next() * 3).toFixed(2)}s" repeatCount="indefinite"/></circle></g>`;
}

// Each burst is visible for the first third of its cycle and dark for the rest, so the bursts take turns.
function burst(next, colors, width, height, total) {
  const x = width * (0.15 + next() * 0.7);
  const y = height * (0.15 + next() * 0.45);
  const radius = Math.min(width, height) * (0.2 + next() * 0.15);
  const color = colors[Math.floor(next() * colors.length)];
  const duration = 0.9 * total + next();
  const begin = `-${(next() * duration).toFixed(2)}s`;
  const sparks = 14;
  let body = '';
  for (let i = 0; i < sparks; i++) {
    const angle = i / sparks * Math.PI * 2;
    const dx = Math.cos(angle) * radius;
    const dy = Math.sin(angle) * radius;
    body += `<circle r="2" fill="${color}">`
      + `<animateTransform attributeName="transform" type="translate" values="0 0;${fixed(dx)} ${fixed(dy)};${fixed(dx * 1.1)} ${fixed(dy * 1.1 + radius * 0.35)};${fixed(dx * 1.1)} ${fixed(dy * 1.1 + radius * 0.35)}" keyTimes="0;0.15;0.5;1" dur="${duration.toFixed(2)}s" begin="${begin}" repeatCount="indefinite"/>`
      + `<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.15;0.5;1" dur="${duration.toFixed(2)}s" begin="${begin}" repeatCount="indefinite"/></circle>`;
  }
  body += `<circle r="${fixed(radius * 0.25)}" fill="${color}" opacity="0"><animate attributeName="opacity" values="0.5;0;0" keyTimes="0;0.08;1" dur="${duration.toFixed(2)}s" begin="${begin}" repeatCount="indefinite"/></circle>`;
  return `<g transform="translate(${fixed(x)} ${fixed(y)})">${body}</g>`;
}

// Every particle starts at a negative begin time, so the image is already full on the first frame.
export function renderParticles({ kind: name, colors, width, height, count, seed }) {
  const kind = KINDS[name];
  const next = random(seed);
  let particles = '';

  for (let i = 0; i < count; i++) {
    const color = colors[i % colors.length];
    switch (kind.motion) {
      case 'rain':
        particles += raindrop(kind, next, color, width, height);
        break;
      case 'twinkle':
        particles += twinkle(kind, next, color, width, height);
        break;
      case 'wander':
        particles += firefly(i, next, color, width, height);
        break;
      case 'burst':
        particles += burst(next, colors, width, height, count);
        break;
      default:
        particles += falling(kind, next, color, width, height);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>${name}</title>${particles}</svg>`;
}
