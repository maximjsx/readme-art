import { renderBanner } from '../lib/banner.js';
import { fetchImage } from '../lib/backdrop.js';
import { FONTS } from '../lib/fonts.js';
import { STYLES } from '../lib/lettering.js';
import { BadRequest, choice, colors, flag, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

export default handle(async query => {
  const title = text(query.title, 40);
  if (!title) {
    throw new BadRequest('title is required');
  }
  const height = number(query.height, 300, 120, 800);
  return renderBanner({
    title,
    subtitle: text(query.subtitle, 90),
    tag: text(query.tag, 24),
    font: choice(query.font, FONTS, 'bungee'),
    style: choice(query.style, STYLES, '3d'),
    theme: resolveTheme(choice(query.theme, THEMES, 'hologram'), colors(query.colors), colors(query.background)),
    width: number(query.width, 1000, 300, 2000),
    height,
    radius: number(query.radius, Math.round(height * 0.08), 0, 200),
    animate: flag(query.animate),
    image: query.bg ? await fetchImage(query.bg) : undefined,
    seed: text(query.seed, 40, title),
    grain: query.format !== 'png',
  });
});
