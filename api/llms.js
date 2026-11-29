import { FONTS } from '../lib/fonts.js';
import { STYLES } from '../lib/lettering.js';
import { THEMES } from '../lib/themes.js';

const guide = base => `# readme-art

Banners and section headings for GitHub READMEs. Every image is a plain GET request, rendered as SVG by default or PNG with format=png. Text is converted to vector paths, so it looks the same everywhere and needs no installed font.

Base URL: ${base}

## Banner

${base}/api/banner?title=HologramLib&tag=%3C%20LIB%20%3E&font=pixel&theme=hologram

A rounded card with a blurred gradient background and the project name in front. Use it once, at the top of the README.

| Parameter | Default | Notes |
|---|---|---|
| title | required | Project name, up to 40 characters. Shrinks to fit. |
| subtitle | | One line under the title, up to 90 characters. |
| tag | | Small pill under the title, like "< LIB >", "API", "BETA". Up to 24 characters. |
| theme | hologram | ${Object.keys(THEMES).join(', ')} |
| font | bungee | ${Object.keys(FONTS).join(', ')} |
| style | 3d | ${Object.keys(STYLES).join(', ')} |
| colors | theme | Text gradient as hex list without #, e.g. colors=ff5f6d,ffc371 |
| background | theme | Background as hex list: first is the base, the rest are the blurred blobs |
| bg | | https URL of a screenshot to use as blurred background instead of the blobs |
| animate | false | true makes the background blobs drift slowly (SVG only) |
| width, height | 1000, 300 | 300-2000 and 120-800 |
| radius | 8% of height | Corner radius |
| seed | title | Change it to get another blob arrangement |

## Heading

${base}/api/heading?text=Features&theme=sunset&style=glow

Transparent lettering for section titles. Make every heading of one README with the same theme, font, style and size.

| Parameter | Default | Notes |
|---|---|---|
| text | required | Up to 60 characters |
| theme | sunset | Only the text colors of the theme are used |
| font | poppins | |
| style | glow | |
| colors | theme | Hex list without # |
| size | 56 | Font size in px, 16-200 |
| width | fits text | Fixed canvas width, so all headings line up |
| align | left | left, center, right inside the canvas |

## 3D model (STL)

${base}/api/stl?text=HologramLib&format=markdown

GitHub renders an \`\`\`stl code block as a 3D model readers can rotate and zoom. This endpoint builds one out of blocks and returns ASCII STL as text (with format=markdown already inside the code fence). Paste the response into the README.

| Parameter | Default | Notes |
|---|---|---|
| text | | Project name as blocky letters, A-Z, 0-9, space, - . ! up to 20 characters |
| depth | 2 | How many blocks deep the letters are, 1-8 |
| layers | | A structure instead of text, see below |
| name | model | Name inside the STL file |
| format | | markdown wraps the model in an \`\`\`stl fence |

layers: one layer per height level from the ground up, separated by a pipe. Inside a layer, rows are separated by a slash, \`#\` is a block and anything else is air. A 5x3 ring with pillars on top:

    ${base}/api/stl?layers=%23%23%23%23%23/%23...%23/%23%23%23%23%23|%23...%23/...../%23...%23

Models over 4000 facets are refused. Use one model per README, for something worth turning around: the name as a logo, an arena layout, a structure the plugin builds.

## Output

- format=png renders a PNG, scale=1-3 (default 2) for sharp images on high-density screens.
- Errors come back as a red SVG with the reason, status 400.
- ${base}/api/options lists themes, fonts and styles as JSON.

## Putting it in a README

Prefer downloading the image into the repository, so the README does not depend on this service:

    curl -sfo assets/banner.svg "${base}/api/banner?title=MyPlugin&theme=ocean"

    <div align="center">
      <img width="700" src="assets/banner.svg" alt="MyPlugin">
    </div>

Linking the URL directly also works; GitHub caches it. Use format=png when the image goes to Modrinth, Hangar or SpigotMC, which do not render SVG reliably. Always set alt to the plain text, and keep a real Markdown heading when the anchor matters:

    <h2><img height="48" src="assets/features.svg" alt="Features"></h2>

Combinations that work well:

- Minecraft plugin: font=pixel or font=bungee, style=3d, theme=hologram, grass or ocean
- Library or API: font=bungee, style=3d, tag=API or tag=%3C%20LIB%20%3E
- Visual plugin (particles, effects): font=poppins, style=glow, theme=sunset or candy
- Tooling and CLIs: font=mono, style=flat, theme=mono or mint
`;

export default function llms(request, response) {
  const host = request.headers['x-forwarded-host'] ?? request.headers.host;
  const protocol = request.headers['x-forwarded-proto'] ?? (host.startsWith('localhost') ? 'http' : 'https');
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
  response.setHeader('Cache-Control', 'public, max-age=3600');
  response.end(guide(`${protocol}://${host}`));
}
