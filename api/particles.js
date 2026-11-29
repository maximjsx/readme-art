import { KINDS, renderParticles } from '../lib/particles.js';
import { choice, colors, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

const DEFAULT_COLORS = {
  petals: ['#ffc4dd', '#ff9ac6', '#ffe3ef'],
  snow: ['#ffffff', '#e3f2ff'],
  stars: ['#ffffff', '#fff3b0'],
  embers: ['#ffb347', '#ff6a3d', '#ffd166'],
};

export default handle(query => {
  const kind = choice(query.kind, KINDS, 'petals');
  const palette = query.theme ? resolveTheme(choice(query.theme, THEMES, 'hologram')).text : DEFAULT_COLORS[kind];
  return renderParticles({
    kind,
    colors: colors(query.colors) ?? palette,
    width: number(query.width, 300, 50, 2000),
    height: number(query.height, 130, 30, 800),
    count: number(query.count, 28, 1, 150),
    seed: text(query.seed, 40, kind),
  });
});
