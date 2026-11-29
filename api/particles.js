import { KINDS, renderParticles } from '../lib/particles.js';
import { choice, colors, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

export default handle(query => {
  const kind = choice(query.kind, KINDS, 'petals');
  const palette = query.theme ? resolveTheme(choice(query.theme, THEMES, 'hologram')).text : KINDS[kind].colors;
  return renderParticles({
    kind,
    colors: colors(query.colors) ?? palette,
    width: number(query.width, 300, 50, 2000),
    height: number(query.height, 130, 30, 800),
    count: number(query.count, KINDS[kind].count, 1, 150),
    seed: text(query.seed, 40, kind),
  });
});
