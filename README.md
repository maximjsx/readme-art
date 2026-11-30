<div align="center">
  <img width="760" src="assets/hero.svg" alt="readme-art">

**Banners, headings, buttons, particles and 3D models for GitHub READMEs, one GET request each.**

[![License](https://img.shields.io/github/license/maximjsx/readme-art?style=flat&color=7209b7)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/maximjsx/readme-art?style=flat&color=4361ee)](https://github.com/maximjsx/readme-art/commits)
[![Node](https://img.shields.io/badge/node-%3E%3D20-f72585?style=flat&logo=nodedotjs&logoColor=white)](package.json)
[![Vercel](https://img.shields.io/badge/runs_on-Vercel-3a0ca3?style=flat&logo=vercel&logoColor=white)](https://art.maximjsx.com)

[Builder](https://art.maximjsx.com) | [llms.txt](https://art.maximjsx.com/llms.txt) | [Options JSON](https://art.maximjsx.com/api/options)

</div>

Built as the image backend of the [ultimate-readme skill](https://github.com/maximjsx/ultimate-readme-skill), whose agents read [llms.txt](https://art.maximjsx.com/llms.txt) and design READMEs with it. It works just as well on its own: every image is a plain URL.

Every image on this page came out of the service. Text is turned into vector paths on the server, so it looks the same in every browser and needs no installed font. Images are SVG, or PNG with `format=png` for Modrinth, Hangar and SpigotMC.

```html
<div align="center">
  <img width="700" src="https://art.maximjsx.com/api/banner?title=MyPlugin&theme=ocean" alt="MyPlugin">
</div>
```

## Banners

`/api/banner` draws a rounded card with a blurred gradient, a scene or a screenshot behind the project name. The one at the top is `theme=galaxy&font=righteous&style=glow&animate=true`; open it on its own and the background drifts.

<table>
  <tr>
    <th>A tag in a pixel font</th>
    <th>A scene with soft edges</th>
  </tr>
  <tr>
    <td><img src="assets/pixel.svg" alt="HologramLib banner"></td>
    <td><img src="assets/scene.svg" alt="Sundown banner"></td>
  </tr>
  <tr>
    <td><code>title=HologramLib&tag=%3C%20LIB%20%3E&font=pixel</code></td>
    <td><code>title=Sundown&scene=mountains&theme=sunset&edge=soft</code></td>
  </tr>
</table>

Six built-in scenes, drawn in the colors of any theme:

<table>
  <tr>
    <td align="center"><img src="assets/scene-mountains.svg" alt="mountains"><br><code>scene=mountains&theme=sunset</code></td>
    <td align="center"><img src="assets/scene-forest.svg" alt="forest"><br><code>scene=forest&theme=forest</code></td>
    <td align="center"><img src="assets/scene-ocean.svg" alt="ocean"><br><code>scene=ocean&theme=peach</code></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/scene-night.svg" alt="night"><br><code>scene=night&theme=galaxy</code></td>
    <td align="center"><img src="assets/scene-city.svg" alt="city"><br><code>scene=city&theme=neon</code></td>
    <td align="center"><img src="assets/scene-dunes.svg" alt="dunes"><br><code>scene=dunes&theme=ember</code></td>
  </tr>
</table>

Leave out the title and a scene becomes a decoration strip:

<img width="100%" src="assets/strip.svg" alt="Mountain strip">

<sub><code>scene=mountains&theme=ice&edge=soft&height=200</code></sub>

`bg=<url>` puts a real screenshot (PNG or JPG under 4 MB) behind the title instead, blurred by `blur`. Images dropped into [`scenes/`](scenes) become `scene=` values.

### Thirteen themes

<table>
  <tr>
    <td><img src="assets/theme-hologram.svg" alt="hologram"></td>
    <td><img src="assets/theme-sunset.svg" alt="sunset"></td>
    <td><img src="assets/theme-ocean.svg" alt="ocean"></td>
  </tr>
  <tr>
    <td><img src="assets/theme-forest.svg" alt="forest"></td>
    <td><img src="assets/theme-grass.svg" alt="grass"></td>
    <td><img src="assets/theme-candy.svg" alt="candy"></td>
  </tr>
  <tr>
    <td><img src="assets/theme-ember.svg" alt="ember"></td>
    <td><img src="assets/theme-galaxy.svg" alt="galaxy"></td>
    <td><img src="assets/theme-mint.svg" alt="mint"></td>
  </tr>
  <tr>
    <td><img src="assets/theme-neon.svg" alt="neon"></td>
    <td><img src="assets/theme-peach.svg" alt="peach"></td>
    <td><img src="assets/theme-ice.svg" alt="ice"></td>
  </tr>
  <tr>
    <td><img src="assets/theme-mono.svg" alt="mono"></td>
    <td colspan="2">Or your own: <code>colors=ff5f6d,ffc371</code> for the text gradient, <code>background=1a0b2e,7b2ff7,f107a3</code> for the base and the blobs.</td>
  </tr>
</table>

## Headings

`/api/heading` is transparent lettering for section titles, in the same themes. Four styles:

<p>
  <img height="64" src="assets/style-3d.svg" alt="3d">&nbsp;&nbsp;
  <img height="64" src="assets/style-glow.svg" alt="glow">&nbsp;&nbsp;
  <img height="64" src="assets/style-flat.svg" alt="flat">&nbsp;&nbsp;
  <img height="64" src="assets/style-outline.svg" alt="outline">
</p>

Eight fonts, all from Google Fonts:

<p>
  <img height="44" src="assets/font-pixel.svg" alt="pixel">&nbsp;&nbsp;
  <img height="44" src="assets/font-silkscreen.svg" alt="silkscreen">&nbsp;&nbsp;
  <img height="44" src="assets/font-bungee.svg" alt="bungee">&nbsp;&nbsp;
  <img height="44" src="assets/font-poppins.svg" alt="poppins">
  <br>
  <img height="44" src="assets/font-lilita.svg" alt="lilita">&nbsp;&nbsp;
  <img height="44" src="assets/font-righteous.svg" alt="righteous">&nbsp;&nbsp;
  <img height="44" src="assets/font-mono.svg" alt="mono">&nbsp;&nbsp;
  <img height="44" src="assets/font-rubik.svg" alt="rubik">
</p>

Keep a real heading around the image so the anchor still works:

```html
<h2><img height="48" src="https://art.maximjsx.com/api/heading?text=Features&theme=candy&font=bungee&style=3d" alt="Features"></h2>
```

## Particles

`/api/particles` is a transparent animated SVG: falling, rising, wandering or bursting. Float two of them left and right of a centered title, with a different `seed` on each.

<table>
  <tr>
    <td align="center"><img src="assets/particles-petals.svg" alt="petals"><br><code>petals</code></td>
    <td align="center"><img src="assets/particles-leaves.svg" alt="leaves"><br><code>leaves</code></td>
    <td align="center"><img src="assets/particles-snow.svg" alt="snow"><br><code>snow</code></td>
    <td align="center"><img src="assets/particles-rain.svg" alt="rain"><br><code>rain</code></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/particles-confetti.svg" alt="confetti"><br><code>confetti</code></td>
    <td align="center"><img src="assets/particles-bubbles.svg" alt="bubbles"><br><code>bubbles</code></td>
    <td align="center"><img src="assets/particles-hearts.svg" alt="hearts"><br><code>hearts</code></td>
    <td align="center"><img src="assets/particles-embers.svg" alt="embers"><br><code>embers</code></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/particles-fireflies.svg" alt="fireflies"><br><code>fireflies</code></td>
    <td align="center"><img src="assets/particles-stars.svg" alt="stars"><br><code>stars</code></td>
    <td align="center"><img src="assets/particles-fireworks.svg" alt="fireworks"><br><code>fireworks</code></td>
  </tr>
</table>

## Buttons

`/api/button` is a pill in one accent color (`color=e2539e`) for download and link buttons, made to stand apart from the banner. Three looks, nine icons (download, docs, play, chat, star, heart, code, arrow, box):

<p>
  <img height="56" src="assets/button-solid.svg" alt="Download">
  <img height="56" src="assets/button-dark.svg" alt="Documentation">
  <img height="56" src="assets/button-outline.svg" alt="Discord">
</p>

```html
<a href="https://github.com/OWNER/REPO/releases/latest"><img height="56" src="https://art.maximjsx.com/api/button?text=Download&theme=hologram" alt="Download"></a>
```

For the one button a visitor should not miss, `effect=ring` sends light around the border and `effect=pulse` lets a glow breathe (`effect=shine` is a sweep across). Keep it to one animated button per page:

<p>
  <img height="72" src="assets/button-ring.svg" alt="Install with effect=ring">
  <img height="72" src="assets/button-pulse.svg" alt="Docs with effect=pulse">
</p>

## 3D models

GitHub shows an ```` ```stl ```` block as a model you can turn and zoom. `/api/stl?text=ART&format=markdown` builds one out of blocks and returns the whole block to paste. This is that response:

```stl
solid model
facet normal -1 0 0
outer loop
vertex 0 0 2
vertex 0 6 2
vertex 0 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 0 2
vertex 0 6 0
vertex 0 0 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 0 0
vertex 1 3 0
vertex 1 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 0 0
vertex 1 3 2
vertex 1 0 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 4 0
vertex 1 6 0
vertex 1 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 4 0
vertex 1 6 2
vertex 1 4 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 6 2
vertex 1 7 2
vertex 1 7 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 6 2
vertex 1 7 0
vertex 1 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 0 2
vertex 4 3 2
vertex 4 3 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 0 2
vertex 4 3 0
vertex 4 0 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 4 2
vertex 4 6 2
vertex 4 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 4 2
vertex 4 6 0
vertex 4 4 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 6 0
vertex 4 7 0
vertex 4 7 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 6 0
vertex 4 7 2
vertex 4 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 0 0
vertex 5 6 0
vertex 5 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 0 0
vertex 5 6 2
vertex 5 0 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 0 2
vertex 6 7 2
vertex 6 7 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 0 2
vertex 6 7 0
vertex 6 0 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 0 0
vertex 7 3 0
vertex 7 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 0 0
vertex 7 3 2
vertex 7 0 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 4 0
vertex 7 6 0
vertex 7 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 4 0
vertex 7 6 2
vertex 7 4 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 2 2
vertex 8 3 2
vertex 8 3 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 2 2
vertex 8 3 0
vertex 8 2 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 1 2
vertex 9 2 2
vertex 9 2 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 1 2
vertex 9 2 0
vertex 9 1 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 2 0
vertex 9 3 0
vertex 9 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 2 0
vertex 9 3 2
vertex 9 2 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 0 2
vertex 10 1 2
vertex 10 1 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 0 2
vertex 10 1 0
vertex 10 0 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 1 0
vertex 10 2 0
vertex 10 2 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 1 0
vertex 10 2 2
vertex 10 1 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 3 0
vertex 10 4 0
vertex 10 4 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 3 0
vertex 10 4 2
vertex 10 3 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 4 2
vertex 10 6 2
vertex 10 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 4 2
vertex 10 6 0
vertex 10 4 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 6 0
vertex 10 7 0
vertex 10 7 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 6 0
vertex 10 7 2
vertex 10 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 0 0
vertex 11 1 0
vertex 11 1 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 0 0
vertex 11 1 2
vertex 11 0 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 4 0
vertex 11 6 0
vertex 11 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 4 0
vertex 11 6 2
vertex 11 4 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12 6 2
vertex 12 7 2
vertex 12 7 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12 6 2
vertex 12 7 0
vertex 12 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 14 0 2
vertex 14 6 2
vertex 14 6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 14 0 2
vertex 14 6 0
vertex 14 0 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 15 0 0
vertex 15 6 0
vertex 15 6 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 15 0 0
vertex 15 6 2
vertex 15 0 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 17 6 0
vertex 17 7 0
vertex 17 7 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 17 6 0
vertex 17 7 2
vertex 17 6 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 0 0
vertex 1 0 2
vertex 0 0 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 0 0
vertex 0 0 2
vertex 0 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 0 0
vertex 5 0 2
vertex 4 0 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 0 0
vertex 4 0 2
vertex 4 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 0 0
vertex 7 0 2
vertex 6 0 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 0 0
vertex 6 0 2
vertex 6 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 0 0
vertex 11 0 2
vertex 10 0 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 0 0
vertex 10 0 2
vertex 10 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 15 0 0
vertex 15 0 2
vertex 14 0 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 15 0 0
vertex 14 0 2
vertex 14 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 1 0
vertex 10 1 2
vertex 9 1 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 1 0
vertex 9 1 2
vertex 9 1 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 1 0
vertex 10 1 2
vertex 11 1 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 1 0
vertex 11 1 2
vertex 11 1 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 2 0
vertex 9 2 2
vertex 8 2 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 2 0
vertex 8 2 2
vertex 8 2 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 2 0
vertex 9 2 2
vertex 10 2 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 2 0
vertex 10 2 2
vertex 10 2 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 3 0
vertex 4 3 2
vertex 1 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 3 0
vertex 1 3 2
vertex 1 3 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 3 0
vertex 8 3 2
vertex 7 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 3 0
vertex 7 3 2
vertex 7 3 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 3 0
vertex 10 3 2
vertex 9 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 3 0
vertex 9 3 2
vertex 9 3 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 4 0
vertex 1 4 2
vertex 4 4 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 4 0
vertex 4 4 2
vertex 4 4 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 4 0
vertex 7 4 2
vertex 10 4 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 4 0
vertex 10 4 2
vertex 10 4 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 4 0
vertex 11 4 2
vertex 10 4 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 4 0
vertex 10 4 2
vertex 10 4 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 6 0
vertex 0 6 2
vertex 1 6 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 6 0
vertex 1 6 2
vertex 1 6 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 6 0
vertex 4 6 2
vertex 1 6 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 6 0
vertex 1 6 2
vertex 1 6 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 6 0
vertex 4 6 2
vertex 5 6 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 6 0
vertex 5 6 2
vertex 5 6 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 6 0
vertex 10 6 2
vertex 7 6 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 6 0
vertex 7 6 2
vertex 7 6 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 6 0
vertex 10 6 2
vertex 11 6 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 6 0
vertex 11 6 2
vertex 11 6 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 14 6 0
vertex 14 6 2
vertex 12 6 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 14 6 0
vertex 12 6 2
vertex 12 6 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17 6 0
vertex 17 6 2
vertex 15 6 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17 6 0
vertex 15 6 2
vertex 15 6 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 7 0
vertex 1 7 2
vertex 4 7 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 7 0
vertex 4 7 2
vertex 4 7 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 7 0
vertex 6 7 2
vertex 10 7 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 7 0
vertex 10 7 2
vertex 10 7 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 7 0
vertex 12 7 2
vertex 17 7 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 7 0
vertex 17 7 2
vertex 17 7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 6 0
vertex 1 6 0
vertex 1 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 6 0
vertex 1 0 0
vertex 0 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 6 0
vertex 5 6 0
vertex 5 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 6 0
vertex 5 0 0
vertex 4 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 7 0
vertex 7 7 0
vertex 7 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 7 0
vertex 7 0 0
vertex 6 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 1 0
vertex 11 1 0
vertex 11 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 1 0
vertex 11 0 0
vertex 10 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 14 7 0
vertex 15 7 0
vertex 15 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 14 7 0
vertex 15 0 0
vertex 14 0 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 2 0
vertex 10 2 0
vertex 10 1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 2 0
vertex 10 1 0
vertex 9 1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 4 0
vertex 9 4 0
vertex 9 2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 4 0
vertex 9 2 0
vertex 8 2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 4 0
vertex 4 4 0
vertex 4 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 4 0
vertex 4 3 0
vertex 1 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 4 0
vertex 8 4 0
vertex 8 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 4 0
vertex 8 3 0
vertex 7 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 4 0
vertex 10 4 0
vertex 10 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 4 0
vertex 10 3 0
vertex 9 3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 6 0
vertex 11 6 0
vertex 11 4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 6 0
vertex 11 4 0
vertex 10 4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 7 0
vertex 4 7 0
vertex 4 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 7 0
vertex 4 6 0
vertex 1 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 7 0
vertex 10 7 0
vertex 10 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 7 0
vertex 10 6 0
vertex 7 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 7 0
vertex 14 7 0
vertex 14 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 7 0
vertex 14 6 0
vertex 12 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 15 7 0
vertex 17 7 0
vertex 17 6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 15 7 0
vertex 17 6 0
vertex 15 6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 2
vertex 1 0 2
vertex 1 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 2
vertex 1 6 2
vertex 0 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 0 2
vertex 5 0 2
vertex 5 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 0 2
vertex 5 6 2
vertex 4 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 0 2
vertex 7 0 2
vertex 7 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 0 2
vertex 7 7 2
vertex 6 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 0 2
vertex 11 0 2
vertex 11 1 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 0 2
vertex 11 1 2
vertex 10 1 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 14 0 2
vertex 15 0 2
vertex 15 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 14 0 2
vertex 15 7 2
vertex 14 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 1 2
vertex 10 1 2
vertex 10 2 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 1 2
vertex 10 2 2
vertex 9 2 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 2 2
vertex 9 2 2
vertex 9 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 2 2
vertex 9 4 2
vertex 8 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 3 2
vertex 4 3 2
vertex 4 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 3 2
vertex 4 4 2
vertex 1 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 3 2
vertex 8 3 2
vertex 8 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 3 2
vertex 8 4 2
vertex 7 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 3 2
vertex 10 3 2
vertex 10 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 3 2
vertex 10 4 2
vertex 9 4 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 4 2
vertex 11 4 2
vertex 11 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 4 2
vertex 11 6 2
vertex 10 6 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 6 2
vertex 4 6 2
vertex 4 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 6 2
vertex 4 7 2
vertex 1 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 6 2
vertex 10 6 2
vertex 10 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 6 2
vertex 10 7 2
vertex 7 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12 6 2
vertex 14 6 2
vertex 14 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12 6 2
vertex 14 7 2
vertex 12 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 15 6 2
vertex 17 6 2
vertex 17 7 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 15 6 2
vertex 17 7 2
vertex 15 7 2
endloop
endfacet
endsolid model
```

`layers=` builds a structure instead of letters: layers from the ground up separated by `|`, rows by `/`, `#` is a block. Models over 4000 facets are refused.

## Endpoints

| Path | Returns |
|---|---|
| `/api/banner` | The card, SVG or PNG |
| `/api/heading` | Transparent lettering, SVG or PNG |
| `/api/button` | Download and link buttons, SVG or PNG |
| `/api/particles` | Animated transparent SVG, 11 kinds |
| `/api/stl` | ASCII STL, or a ready ```` ```stl ```` block with `format=markdown` |
| `/api/options` | Themes, fonts and styles as JSON |
| `/llms.txt` | Every parameter with examples, for agents |

<details>
<summary>Banner parameters</summary>

| Parameter | Default | Notes |
|---|---|---|
| `title` | | Up to 40 characters, shrinks to fit. Optional with `bg` or `scene` |
| `subtitle` | | One line, up to 90 characters |
| `tag` | | Short pill like `API` or `< LIB >`, up to 24 characters |
| `theme` | `hologram` | See the grid above |
| `font` | `bungee` | pixel, silkscreen, bungee, poppins, lilita, righteous, mono, rubik |
| `style` | `3d` | 3d, glow, flat, outline |
| `colors`, `background` | theme | Hex lists without `#` |
| `bg`, `blur` | | Screenshot URL behind the title, and its blur in px |
| `scene` | | mountains, forest, ocean, night, city, dunes, or a file from `scenes/` |
| `edge` | `round` | `round` or `soft` |
| `animate` | `false` | Drifting background, SVG only |
| `width`, `height` | 1000, 300 | 300-2000 and 120-800 |
| `radius` | 8% of height | 0-400 |
| `seed` | title | Another blob layout |
| `format`, `scale` | svg, 2 | `png`, scaled 1-3 |

</details>

<details>
<summary>Heading, particles and STL parameters</summary>

| Endpoint | Parameters |
|---|---|
| heading | `text` (required, up to 60), `theme` (sunset), `font` (poppins), `style` (glow), `colors`, `size` (56, 16-200), `width` and `align` (left, center, right) for a fixed canvas |
| particles | `kind` (petals, leaves, snow, rain, confetti, bubbles, hearts, embers, fireflies, stars, fireworks), `colors` or `theme`, `width` (300), `height` (130), `count` (per kind, 1-150), `seed` |
| stl | `text` (A-Z, 0-9, space, `-` `.` `!`, up to 20), `depth` (2, 1-8), `layers`, `name`, `format=markdown` |

Bad parameters come back as a red SVG with the reason and status 400.

</details>

## How a banner is drawn

```mermaid
flowchart LR
    Q[GET /api/banner] --> P[params.js<br>validate]
    P --> T[themes.js<br>resolveTheme]
    P --> F[fonts.js<br>opentype.js glyph paths]
    T --> B[backdrop.js, scenes.js<br>blobs, scene or bg]
    F --> L[lettering.js<br>3d, glow, flat, outline]
    B --> S[banner.js<br>SVG]
    L --> S
    S --> R{format}
    R -- svg --> O1[image/svg+xml]
    R -- png --> O2[resvg<br>image/png]
```

Responses are cached for a day in the browser and a week on the CDN.

## Run it

```
npm install
npm run dev
```

Opens the builder on `http://localhost:3000` (`PORT` changes it). To deploy, import the repository on Vercel, no settings needed: `vercel.json` ships `fonts/` and `scenes/` with the functions and maps `/llms.txt`. For a custom domain like `art.maximjsx.com`, add it under Domains and point a `CNAME` to `cname.vercel-dns.com`.

<div align="center">
<sub>MIT License | fonts under the SIL Open Font License, see <a href="fonts/licenses">fonts/licenses</a> | by <a href="https://github.com/maximjsx">maximjsx</a></sub>
</div>
