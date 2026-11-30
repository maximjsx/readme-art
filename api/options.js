import { FONTS } from '../lib/fonts.js';
import { STYLES } from '../lib/lettering.js';
import { EFFECTS, ICONS, LOOKS } from '../lib/button.js';
import { KINDS } from '../lib/particles.js';
import { sceneNames } from '../lib/scenes.js';
import { THEMES } from '../lib/themes.js';

export default function options(request, response) {
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'public, max-age=3600');
  response.end(JSON.stringify({
    themes: THEMES,
    fonts: Object.keys(FONTS),
    styles: Object.keys(STYLES),
    scenes: sceneNames(),
    particles: Object.keys(KINDS),
    buttons: { looks: Object.keys(LOOKS), icons: Object.keys(ICONS), effects: Object.keys(EFFECTS) },
  }, null, 2));
}
