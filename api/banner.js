import { renderBanner } from '../lib/banner.js';
import { fetchImage } from '../lib/backdrop.js';
import { FONTS } from '../lib/fonts.js';
import { STYLES } from '../lib/lettering.js';
import { BadRequest, choice, colors, flag, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { loadScene, sceneOptions } from '../lib/scenes.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

const EDGES = { round: true, soft: true };

export default handle(async query => {
  const title = text(query.title, 40);
  const sceneName = choice(query.scene, sceneOptions(), undefined);
  if (!title && !query.bg && !sceneName) {
    throw new BadRequest('title is required unless bg or scene is set');
  }
  const width = number(query.width, 1000, 300, 2000);
  const height = number(query.height, 300, 120, 800);
  const theme = resolveTheme(choice(query.theme, THEMES, 'hologram'), colors(query.colors), colors(query.background));
  const seed = text(query.seed, 40, title || sceneName || 'banner');
  const scene = sceneName ? loadScene(sceneName, { width, height, theme, seed }) : {};
  const image = query.bg ? await fetchImage(query.bg) : scene.image;

  return renderBanner({
    title,
    subtitle: text(query.subtitle, 90),
    tag: text(query.tag, 24),
    font: choice(query.font, FONTS, 'bungee'),
    style: choice(query.style, STYLES, '3d'),
    theme,
    width,
    height,
    radius: number(query.radius, Math.round(height * 0.08), 0, 400),
    edge: choice(query.edge, EDGES, 'round'),
    animate: flag(query.animate),
    image,
    imageBlur: number(query.blur, query.bg ? Math.round(height * 0.035) : 0, 0, 60),
    scene: scene.markup,
    seed,
    grain: query.format !== 'png',
  });
});
