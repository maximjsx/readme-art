import { EFFECTS, ICONS, LOOKS, renderButton } from '../lib/button.js';
import { BadRequest, choice, colors, flag, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

export default handle(query => {
  const label = text(query.text, 30, 'Download');
  if (!label) {
    throw new BadRequest('text must not be empty');
  }
  const theme = resolveTheme(choice(query.theme, THEMES, 'hologram'), colors(query.colors), colors(query.background));
  return renderButton({
    text: label,
    icon: choice(query.icon, ICONS, label.toLowerCase().startsWith('download') ? 'download' : 'none'),
    look: choice(query.look, LOOKS, 'solid'),
    theme,
    accent: colors(query.color)?.[0] ?? theme.text[1] ?? theme.text[0],
    height: number(query.height, 64, 32, 160),
    radius: query.radius === undefined ? undefined : number(query.radius, 0, 0, 80),
    effect: choice(query.effect, EFFECTS, flag(query.animate) ? 'shine' : 'none'),
  });
});
