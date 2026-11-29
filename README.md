<div align="center">
  <img width="700" src="assets/banner.svg" alt="readme-art">
</div>

Banners, section headings and 3D models for GitHub READMEs. Every image is one GET request and comes back as SVG, or PNG with `format=png`. Text is turned into vector paths on the server, so it looks the same in every browser.

```markdown
<div align="center">
  <img width="700" src="https://art.maximjsx.com/api/banner?title=HologramLib&tag=%3C%20LIB%20%3E&font=pixel" alt="HologramLib">
</div>

<h2><img height="48" src="https://art.maximjsx.com/api/heading?text=Features&theme=sunset" alt="Features"></h2>
```

The root page has a builder with live previews. Agents read `/llms.txt`, which lists every parameter with examples.

## Endpoints

| Path | Returns |
|---|---|
| `/api/banner` | Rounded card with a blurred gradient or screenshot background and the project name in front |
| `/api/heading` | Transparent lettering for section titles |
| `/api/stl` | ASCII STL of the project name or a block structure, for an ```` ```stl ```` block GitHub shows as a rotatable model |
| `/api/options` | Themes, fonts and styles as JSON |
| `/llms.txt` | The full reference for agents |

Themes: hologram, sunset, ocean, forest, grass, candy, ember, galaxy, mint, neon, peach, ice, mono. Styles: `3d`, `glow`, `flat`, `outline`. Fonts: pixel, silkscreen, bungee, poppins, lilita, righteous, mono, rubik.

## Run it

```
npm install
npm run dev
```

Opens on `http://localhost:3000`. To deploy, import the repository on Vercel, no settings needed. `vercel.json` ships the fonts with the functions. The skill expects the service at `art.maximjsx.com`: add it under Domains in the Vercel project and point a `CNAME` for `art` to `cname.vercel-dns.com`.

## Fonts

All fonts are from Google Fonts under the SIL Open Font License, see `fonts/licenses`.
