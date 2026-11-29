import { FONTS } from '../lib/fonts.js';
import { renderHeading } from '../lib/heading.js';
import { STYLES } from '../lib/lettering.js';
import { BadRequest, choice, colors, number, text } from '../lib/params.js';
import { handle } from '../lib/respond.js';
import { THEMES, resolveTheme } from '../lib/themes.js';

const ALIGNMENTS = { left: true, center: true, right: true };

export default handle(query => {
  const content = text(query.text, 60);
  if (!content) {
    throw new BadRequest('text is required');
  }
  return renderHeading({
    text: content,
    font: choice(query.font, FONTS, 'poppins'),
    style: choice(query.style, STYLES, 'glow'),
    theme: resolveTheme(choice(query.theme, THEMES, 'sunset'), colors(query.colors)),
    size: number(query.size, 56, 16, 200),
    width: number(query.width, undefined, 50, 2000),
    align: choice(query.align, ALIGNMENTS, 'left'),
  });
});
