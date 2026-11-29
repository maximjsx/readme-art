import { FONTS } from '../lib/fonts.js';
import { STYLES } from '../lib/lettering.js';
import { THEMES } from '../lib/themes.js';

export default function options(request, response) {
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'public, max-age=3600');
  response.end(JSON.stringify({
    themes: THEMES,
    fonts: Object.keys(FONTS),
    styles: Object.keys(STYLES),
  }, null, 2));
}
