import { ICONS, LOOKS, renderButton } from '../lib/button.js';
import { BadRequest, choice, colors, flag, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

export default handle(query => {
  const label = text(query.text, 30, 'Download');
  if (!label) {
    throw new BadRequest('text must not be empty');
  }
  return renderButton({
    text: label,
    icon: choice(query.icon, ICONS, label.toLowerCase().startsWith('download') ? 'download' : 'none'),
    look: choice(query.look, LOOKS, 'solid'),
    theme: resolveTheme(choice(query.theme, THEMES, 'hologram'), colors(query.colors), colors(query.background)),
    height: number(query.height, 64, 32, 160),
    radius: query.radius === undefined ? undefined : number(query.radius, 0, 0, 80),
    animate: flag(query.animate),
  });
});
