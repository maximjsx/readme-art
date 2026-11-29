<div align="center">

<img width="720" src="assets/banner.svg" alt="Tempest, weather you can see">

**A Paper plugin that adds tornadoes, thunderstorms, sandstorms and hail you can actually see, with different weather in different parts of the world.**

[![Modrinth downloads](https://img.shields.io/modrinth/dt/tempest-weather?style=flat&logo=modrinth&logoColor=white&labelColor=12161f&color=f5d04c)](https://modrinth.com/plugin/tempest-weather)
[![Modrinth version](https://img.shields.io/modrinth/v/tempest-weather?style=flat&logo=modrinth&logoColor=white&labelColor=12161f&color=6b7a99)](https://modrinth.com/plugin/tempest-weather)
[![Game versions](https://img.shields.io/modrinth/game-versions/tempest-weather?style=flat&labelColor=12161f&color=6b7a99)](https://modrinth.com/plugin/tempest-weather)
[![JitPack](https://img.shields.io/jitpack/version/com.github.maximjsx/Tempest?style=flat&logo=github&logoColor=white&labelColor=12161f&color=2b3a55)](https://jitpack.io/#maximjsx/Tempest)
[![License](https://img.shields.io/github/license/maximjsx/Tempest?style=flat&labelColor=12161f&color=2b3a55)](LICENSE)

[Modrinth](https://modrinth.com/plugin/tempest-weather) | [Releases](https://github.com/maximjsx/Tempest/releases) | [JitPack](https://jitpack.io/#maximjsx/Tempest)

</div>

<h2><img height="44" src="assets/h-weather-events.svg" alt="Weather events"></h2>

| Event | What happens |
|---|---|
| **Tornado** | A funnel of about 300 block displays wanders for 40 to 90 seconds, pulls in mobs, players and loose blocks within 12 blocks, then throws them out. |
| **Thunderstorm** | Lightning hits the highest block near players, about once every 3 seconds. A lightning rod redirects strikes from up to 32 blocks away. |
| **Sandstorm** | Desert biomes only. Fog cuts the view distance to 4 chunks, players without a helmet get Slowness I, and sand particles blow with the wind. |
| **Hail** | Small ice block displays fall and shatter, dealing 1 damage to players with no roof above them. |

The fog is sent to the client through packets, so players do not need a resource pack.

A tornado, roughly, from the ground up. Drag to rotate:

```stl
solid model
facet normal -1 0 0
outer loop
vertex 0 2 6
vertex 0 3 6
vertex 0 3 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 2 6
vertex 0 3 5
vertex 0 2 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 2 5
vertex 1 3 5
vertex 1 3 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 2 5
vertex 1 3 4
vertex 1 2 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 1 6
vertex 1 2 6
vertex 1 2 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 1 6
vertex 1 2 5
vertex 1 1 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 2 5
vertex 1 3 5
vertex 1 3 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 2 5
vertex 1 3 6
vertex 1 2 6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 3 6
vertex 1 4 6
vertex 1 4 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 3 6
vertex 1 4 5
vertex 1 3 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 2 4
vertex 2 3 4
vertex 2 3 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 2 4
vertex 2 3 3
vertex 2 2 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 1 5
vertex 2 2 5
vertex 2 2 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 1 5
vertex 2 2 4
vertex 2 1 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 2 4
vertex 2 3 4
vertex 2 3 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 2 4
vertex 2 3 5
vertex 2 2 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 3 5
vertex 2 4 5
vertex 2 4 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 3 5
vertex 2 4 4
vertex 2 3 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 0 6
vertex 2 1 6
vertex 2 1 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 0 6
vertex 2 1 5
vertex 2 0 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 1 5
vertex 2 2 5
vertex 2 2 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 1 5
vertex 2 2 6
vertex 2 1 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 3 5
vertex 2 4 5
vertex 2 4 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 3 5
vertex 2 4 6
vertex 2 3 6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 4 6
vertex 2 5 6
vertex 2 5 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 4 6
vertex 2 5 5
vertex 2 4 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 2 3
vertex 3 3 3
vertex 3 3 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 2 3
vertex 3 3 2
vertex 3 2 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 1 4
vertex 3 2 4
vertex 3 2 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 1 4
vertex 3 2 3
vertex 3 1 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 2 3
vertex 3 3 3
vertex 3 3 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 2 3
vertex 3 3 4
vertex 3 2 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 3 4
vertex 3 4 4
vertex 3 4 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 3 4
vertex 3 4 3
vertex 3 3 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 0 5
vertex 3 1 5
vertex 3 1 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 0 5
vertex 3 1 4
vertex 3 0 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 1 4
vertex 3 2 4
vertex 3 2 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 1 4
vertex 3 2 5
vertex 3 1 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 3 4
vertex 3 4 4
vertex 3 4 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 3 4
vertex 3 4 5
vertex 3 3 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 4 5
vertex 3 5 5
vertex 3 5 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 4 5
vertex 3 5 4
vertex 3 4 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 2 2
vertex 4 3 2
vertex 4 3 1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 2 2
vertex 4 3 1
vertex 4 2 1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 1 3
vertex 4 2 3
vertex 4 2 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 1 3
vertex 4 2 2
vertex 4 1 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 2 2
vertex 4 3 2
vertex 4 3 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 2 2
vertex 4 3 3
vertex 4 2 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 3 3
vertex 4 4 3
vertex 4 4 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 3 3
vertex 4 4 2
vertex 4 3 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 0 4
vertex 4 1 4
vertex 4 1 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 0 4
vertex 4 1 3
vertex 4 0 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 1 3
vertex 4 2 3
vertex 4 2 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 1 3
vertex 4 2 4
vertex 4 1 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 3 3
vertex 4 4 3
vertex 4 4 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 3 3
vertex 4 4 4
vertex 4 3 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 4 4
vertex 4 5 4
vertex 4 5 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 4 4
vertex 4 5 3
vertex 4 4 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 2 1
vertex 5 3 1
vertex 5 3 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 2 1
vertex 5 3 0
vertex 5 2 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 1 2
vertex 5 2 2
vertex 5 2 1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 1 2
vertex 5 2 1
vertex 5 1 1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 2 1
vertex 5 3 1
vertex 5 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 2 1
vertex 5 3 2
vertex 5 2 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 3 2
vertex 5 4 2
vertex 5 4 1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 3 2
vertex 5 4 1
vertex 5 3 1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 2 0
vertex 6 3 0
vertex 6 3 1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 2 0
vertex 6 3 1
vertex 6 2 1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 1 1
vertex 6 2 1
vertex 6 2 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 1 1
vertex 6 2 2
vertex 6 1 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 2 2
vertex 6 3 2
vertex 6 3 1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 2 2
vertex 6 3 1
vertex 6 2 1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 3 1
vertex 6 4 1
vertex 6 4 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 3 1
vertex 6 4 2
vertex 6 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 2 1
vertex 7 3 1
vertex 7 3 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 2 1
vertex 7 3 2
vertex 7 2 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 1 2
vertex 7 2 2
vertex 7 2 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 1 2
vertex 7 2 3
vertex 7 1 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 2 3
vertex 7 3 3
vertex 7 3 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 2 3
vertex 7 3 2
vertex 7 2 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 3 2
vertex 7 4 2
vertex 7 4 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 3 2
vertex 7 4 3
vertex 7 3 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 0 3
vertex 7 1 3
vertex 7 1 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 0 3
vertex 7 1 4
vertex 7 0 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 1 4
vertex 7 2 4
vertex 7 2 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 1 4
vertex 7 2 3
vertex 7 1 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 3 4
vertex 7 4 4
vertex 7 4 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 3 4
vertex 7 4 3
vertex 7 3 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 4 3
vertex 7 5 3
vertex 7 5 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 4 3
vertex 7 5 4
vertex 7 4 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 2 2
vertex 8 3 2
vertex 8 3 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 2 2
vertex 8 3 3
vertex 8 2 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 1 3
vertex 8 2 3
vertex 8 2 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 1 3
vertex 8 2 4
vertex 8 1 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 2 4
vertex 8 3 4
vertex 8 3 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 2 4
vertex 8 3 3
vertex 8 2 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 3 3
vertex 8 4 3
vertex 8 4 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 3 3
vertex 8 4 4
vertex 8 3 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 0 4
vertex 8 1 4
vertex 8 1 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 0 4
vertex 8 1 5
vertex 8 0 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 1 5
vertex 8 2 5
vertex 8 2 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 1 5
vertex 8 2 4
vertex 8 1 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 3 5
vertex 8 4 5
vertex 8 4 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 3 5
vertex 8 4 4
vertex 8 3 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 4 4
vertex 8 5 4
vertex 8 5 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 4 4
vertex 8 5 5
vertex 8 4 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 2 3
vertex 9 3 3
vertex 9 3 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 2 3
vertex 9 3 4
vertex 9 2 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 1 4
vertex 9 2 4
vertex 9 2 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 1 4
vertex 9 2 5
vertex 9 1 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 2 5
vertex 9 3 5
vertex 9 3 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 2 5
vertex 9 3 4
vertex 9 2 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 3 4
vertex 9 4 4
vertex 9 4 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 3 4
vertex 9 4 5
vertex 9 3 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 0 5
vertex 9 1 5
vertex 9 1 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 0 5
vertex 9 1 6
vertex 9 0 6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 1 6
vertex 9 2 6
vertex 9 2 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 1 6
vertex 9 2 5
vertex 9 1 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 3 6
vertex 9 4 6
vertex 9 4 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 3 6
vertex 9 4 5
vertex 9 3 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 4 5
vertex 9 5 5
vertex 9 5 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 4 5
vertex 9 5 6
vertex 9 4 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 2 4
vertex 10 3 4
vertex 10 3 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 2 4
vertex 10 3 5
vertex 10 2 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 1 5
vertex 10 2 5
vertex 10 2 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 1 5
vertex 10 2 6
vertex 10 1 6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 2 6
vertex 10 3 6
vertex 10 3 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 2 6
vertex 10 3 5
vertex 10 2 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 3 5
vertex 10 4 5
vertex 10 4 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 3 5
vertex 10 4 6
vertex 10 3 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 2 5
vertex 11 3 5
vertex 11 3 6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 2 5
vertex 11 3 6
vertex 11 2 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 0 5
vertex 9 0 6
vertex 2 0 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 0 5
vertex 2 0 6
vertex 2 0 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 0 4
vertex 8 0 5
vertex 3 0 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 0 4
vertex 3 0 5
vertex 3 0 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 0 3
vertex 7 0 4
vertex 4 0 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 0 3
vertex 4 0 4
vertex 4 0 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 1 5
vertex 2 1 6
vertex 1 1 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 1 5
vertex 1 1 6
vertex 1 1 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 1 4
vertex 3 1 5
vertex 2 1 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 1 4
vertex 2 1 5
vertex 2 1 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 1 5
vertex 2 1 6
vertex 9 1 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 1 5
vertex 9 1 6
vertex 9 1 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 1 3
vertex 4 1 4
vertex 3 1 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 1 3
vertex 3 1 4
vertex 3 1 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 1 4
vertex 3 1 5
vertex 8 1 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 1 4
vertex 8 1 5
vertex 8 1 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 1 2
vertex 7 1 3
vertex 4 1 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 1 2
vertex 4 1 3
vertex 4 1 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 1 3
vertex 4 1 4
vertex 7 1 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 1 3
vertex 7 1 4
vertex 7 1 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 1 1
vertex 6 1 2
vertex 5 1 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 1 1
vertex 5 1 2
vertex 5 1 1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 1 3
vertex 8 1 4
vertex 7 1 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 1 3
vertex 7 1 4
vertex 7 1 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 1 4
vertex 9 1 5
vertex 8 1 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 1 4
vertex 8 1 5
vertex 8 1 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 1 5
vertex 10 1 6
vertex 9 1 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 1 5
vertex 9 1 6
vertex 9 1 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 2 5
vertex 1 2 6
vertex 0 2 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 2 5
vertex 0 2 6
vertex 0 2 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 2 4
vertex 2 2 5
vertex 1 2 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 2 4
vertex 1 2 5
vertex 1 2 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 2 5
vertex 1 2 6
vertex 2 2 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 2 5
vertex 2 2 6
vertex 2 2 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 2 3
vertex 3 2 4
vertex 2 2 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 2 3
vertex 2 2 4
vertex 2 2 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 2 4
vertex 2 2 5
vertex 3 2 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 2 4
vertex 3 2 5
vertex 3 2 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 2 2
vertex 4 2 3
vertex 3 2 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 2 2
vertex 3 2 3
vertex 3 2 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 2 3
vertex 3 2 4
vertex 4 2 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 2 3
vertex 4 2 4
vertex 4 2 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 2 1
vertex 5 2 2
vertex 4 2 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 2 1
vertex 4 2 2
vertex 4 2 1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 2 2
vertex 4 2 3
vertex 7 2 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 2 2
vertex 7 2 3
vertex 7 2 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 2 0
vertex 6 2 1
vertex 5 2 1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 2 0
vertex 5 2 1
vertex 5 2 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 2 1
vertex 5 2 2
vertex 6 2 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 2 1
vertex 6 2 2
vertex 6 2 1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 2 1
vertex 7 2 2
vertex 6 2 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 2 1
vertex 6 2 2
vertex 6 2 1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 2 2
vertex 8 2 3
vertex 7 2 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 2 2
vertex 7 2 3
vertex 7 2 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 2 3
vertex 7 2 4
vertex 8 2 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 2 3
vertex 8 2 4
vertex 8 2 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 2 3
vertex 9 2 4
vertex 8 2 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 2 3
vertex 8 2 4
vertex 8 2 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 2 4
vertex 8 2 5
vertex 9 2 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 2 4
vertex 9 2 5
vertex 9 2 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 2 4
vertex 10 2 5
vertex 9 2 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 2 4
vertex 9 2 5
vertex 9 2 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 2 5
vertex 9 2 6
vertex 10 2 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 2 5
vertex 10 2 6
vertex 10 2 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 2 5
vertex 11 2 6
vertex 10 2 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 2 5
vertex 10 2 6
vertex 10 2 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 3 5
vertex 0 3 6
vertex 1 3 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 3 5
vertex 1 3 6
vertex 1 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 3 4
vertex 1 3 5
vertex 2 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 3 4
vertex 2 3 5
vertex 2 3 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 3 5
vertex 2 3 6
vertex 1 3 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 3 5
vertex 1 3 6
vertex 1 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 3 3
vertex 2 3 4
vertex 3 3 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 3 3
vertex 3 3 4
vertex 3 3 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 3 4
vertex 3 3 5
vertex 2 3 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 3 4
vertex 2 3 5
vertex 2 3 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 3 2
vertex 3 3 3
vertex 4 3 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 3 2
vertex 4 3 3
vertex 4 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 3 3
vertex 4 3 4
vertex 3 3 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 3 3
vertex 3 3 4
vertex 3 3 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 3 1
vertex 4 3 2
vertex 5 3 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 3 1
vertex 5 3 2
vertex 5 3 1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 3 2
vertex 7 3 3
vertex 4 3 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 3 2
vertex 4 3 3
vertex 4 3 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 3 0
vertex 5 3 1
vertex 6 3 1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 3 0
vertex 6 3 1
vertex 6 3 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 3 1
vertex 6 3 2
vertex 5 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 3 1
vertex 5 3 2
vertex 5 3 1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 3 1
vertex 6 3 2
vertex 7 3 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 3 1
vertex 7 3 2
vertex 7 3 1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 3 2
vertex 7 3 3
vertex 8 3 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 3 2
vertex 8 3 3
vertex 8 3 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 3 3
vertex 8 3 4
vertex 7 3 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 3 3
vertex 7 3 4
vertex 7 3 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 3 3
vertex 8 3 4
vertex 9 3 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 3 3
vertex 9 3 4
vertex 9 3 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 3 4
vertex 9 3 5
vertex 8 3 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 3 4
vertex 8 3 5
vertex 8 3 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 3 4
vertex 9 3 5
vertex 10 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 3 4
vertex 10 3 5
vertex 10 3 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 3 5
vertex 10 3 6
vertex 9 3 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 3 5
vertex 9 3 6
vertex 9 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 3 5
vertex 10 3 6
vertex 11 3 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 3 5
vertex 11 3 6
vertex 11 3 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 4 5
vertex 1 4 6
vertex 2 4 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 4 5
vertex 2 4 6
vertex 2 4 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 4 4
vertex 2 4 5
vertex 3 4 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 4 4
vertex 3 4 5
vertex 3 4 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 4 5
vertex 9 4 6
vertex 2 4 6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 4 5
vertex 2 4 6
vertex 2 4 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 4 3
vertex 3 4 4
vertex 4 4 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 4 3
vertex 4 4 4
vertex 4 4 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 4 4
vertex 8 4 5
vertex 3 4 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 4 4
vertex 3 4 5
vertex 3 4 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 4 2
vertex 4 4 3
vertex 7 4 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 4 2
vertex 7 4 3
vertex 7 4 2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 4 3
vertex 7 4 4
vertex 4 4 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 4 3
vertex 4 4 4
vertex 4 4 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 4 1
vertex 5 4 2
vertex 6 4 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 4 1
vertex 6 4 2
vertex 6 4 1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 4 3
vertex 7 4 4
vertex 8 4 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 4 3
vertex 8 4 4
vertex 8 4 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 4 4
vertex 8 4 5
vertex 9 4 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 4 4
vertex 9 4 5
vertex 9 4 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 4 5
vertex 9 4 6
vertex 10 4 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 4 5
vertex 10 4 6
vertex 10 4 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 5 5
vertex 2 5 6
vertex 9 5 6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 5 5
vertex 9 5 6
vertex 9 5 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 5 4
vertex 3 5 5
vertex 8 5 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 5 4
vertex 8 5 5
vertex 8 5 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 5 3
vertex 4 5 4
vertex 7 5 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 5 3
vertex 7 5 4
vertex 7 5 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 3 0
vertex 6 3 0
vertex 6 2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 3 0
vertex 6 2 0
vertex 5 2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 2 1
vertex 6 2 1
vertex 6 1 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 2 1
vertex 6 1 1
vertex 5 1 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 3 1
vertex 5 3 1
vertex 5 2 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 3 1
vertex 5 2 1
vertex 4 2 1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 2 1
vertex 6 2 1
vertex 6 3 1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 2 1
vertex 6 3 1
vertex 5 3 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 3 1
vertex 7 3 1
vertex 7 2 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 3 1
vertex 7 2 1
vertex 6 2 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 4 1
vertex 6 4 1
vertex 6 3 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 4 1
vertex 6 3 1
vertex 5 3 1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 2 2
vertex 5 2 2
vertex 5 1 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 2 2
vertex 5 1 2
vertex 4 1 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 2 2
vertex 7 2 2
vertex 7 1 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 2 2
vertex 7 1 2
vertex 6 1 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 3 2
vertex 4 3 2
vertex 4 2 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 3 2
vertex 4 2 2
vertex 3 2 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 2 2
vertex 5 2 2
vertex 5 3 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 2 2
vertex 5 3 2
vertex 4 3 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 2 2
vertex 7 2 2
vertex 7 3 2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 2 2
vertex 7 3 2
vertex 6 3 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 3 2
vertex 8 3 2
vertex 8 2 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 3 2
vertex 8 2 2
vertex 7 2 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 4 2
vertex 5 4 2
vertex 5 3 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 4 2
vertex 5 3 2
vertex 4 3 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 4 2
vertex 7 4 2
vertex 7 3 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 4 2
vertex 7 3 2
vertex 6 3 2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 1 3
vertex 7 1 3
vertex 7 0 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 1 3
vertex 7 0 3
vertex 4 0 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 2 3
vertex 4 2 3
vertex 4 1 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 2 3
vertex 4 1 3
vertex 3 1 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 1 3
vertex 7 1 3
vertex 7 2 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 1 3
vertex 7 2 3
vertex 4 2 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 2 3
vertex 8 2 3
vertex 8 1 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 2 3
vertex 8 1 3
vertex 7 1 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 3 3
vertex 3 3 3
vertex 3 2 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 3 3
vertex 3 2 3
vertex 2 2 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 2 3
vertex 4 2 3
vertex 4 3 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 2 3
vertex 4 3 3
vertex 3 3 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 2 3
vertex 8 2 3
vertex 8 3 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 2 3
vertex 8 3 3
vertex 7 3 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 3 3
vertex 9 3 3
vertex 9 2 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 3 3
vertex 9 2 3
vertex 8 2 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 4 3
vertex 4 4 3
vertex 4 3 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 4 3
vertex 4 3 3
vertex 3 3 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 3 3
vertex 7 3 3
vertex 7 4 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 3 3
vertex 7 4 3
vertex 4 4 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 4 3
vertex 8 4 3
vertex 8 3 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 4 3
vertex 8 3 3
vertex 7 3 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 5 3
vertex 7 5 3
vertex 7 4 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 5 3
vertex 7 4 3
vertex 4 4 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 1 4
vertex 4 1 4
vertex 4 0 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 1 4
vertex 4 0 4
vertex 3 0 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 1 4
vertex 8 1 4
vertex 8 0 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 1 4
vertex 8 0 4
vertex 7 0 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 2 4
vertex 3 2 4
vertex 3 1 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 2 4
vertex 3 1 4
vertex 2 1 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 1 4
vertex 4 1 4
vertex 4 2 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 1 4
vertex 4 2 4
vertex 3 2 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 1 4
vertex 8 1 4
vertex 8 2 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 1 4
vertex 8 2 4
vertex 7 2 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 2 4
vertex 9 2 4
vertex 9 1 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 2 4
vertex 9 1 4
vertex 8 1 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 3 4
vertex 2 3 4
vertex 2 2 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 3 4
vertex 2 2 4
vertex 1 2 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 2 4
vertex 3 2 4
vertex 3 3 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 2 4
vertex 3 3 4
vertex 2 3 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 2 4
vertex 9 2 4
vertex 9 3 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 2 4
vertex 9 3 4
vertex 8 3 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 3 4
vertex 10 3 4
vertex 10 2 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 3 4
vertex 10 2 4
vertex 9 2 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 4 4
vertex 3 4 4
vertex 3 3 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 4 4
vertex 3 3 4
vertex 2 3 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 3 4
vertex 4 3 4
vertex 4 4 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 3 4
vertex 4 4 4
vertex 3 4 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 3 4
vertex 8 3 4
vertex 8 4 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 3 4
vertex 8 4 4
vertex 7 4 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 4 4
vertex 9 4 4
vertex 9 3 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 4 4
vertex 9 3 4
vertex 8 3 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 5 4
vertex 4 5 4
vertex 4 4 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 5 4
vertex 4 4 4
vertex 3 4 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 5 4
vertex 8 5 4
vertex 8 4 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 5 4
vertex 8 4 4
vertex 7 4 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 1 5
vertex 3 1 5
vertex 3 0 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 1 5
vertex 3 0 5
vertex 2 0 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 1 5
vertex 9 1 5
vertex 9 0 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 1 5
vertex 9 0 5
vertex 8 0 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 2 5
vertex 2 2 5
vertex 2 1 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 2 5
vertex 2 1 5
vertex 1 1 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 1 5
vertex 3 1 5
vertex 3 2 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 1 5
vertex 3 2 5
vertex 2 2 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 1 5
vertex 9 1 5
vertex 9 2 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 1 5
vertex 9 2 5
vertex 8 2 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 2 5
vertex 10 2 5
vertex 10 1 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 2 5
vertex 10 1 5
vertex 9 1 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 3 5
vertex 1 3 5
vertex 1 2 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 3 5
vertex 1 2 5
vertex 0 2 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 2 5
vertex 2 2 5
vertex 2 3 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 2 5
vertex 2 3 5
vertex 1 3 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 2 5
vertex 10 2 5
vertex 10 3 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 2 5
vertex 10 3 5
vertex 9 3 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 3 5
vertex 11 3 5
vertex 11 2 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 3 5
vertex 11 2 5
vertex 10 2 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 4 5
vertex 2 4 5
vertex 2 3 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 4 5
vertex 2 3 5
vertex 1 3 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 3 5
vertex 3 3 5
vertex 3 4 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 3 5
vertex 3 4 5
vertex 2 4 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 3 5
vertex 9 3 5
vertex 9 4 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 3 5
vertex 9 4 5
vertex 8 4 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 4 5
vertex 10 4 5
vertex 10 3 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 4 5
vertex 10 3 5
vertex 9 3 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 5 5
vertex 3 5 5
vertex 3 4 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 5 5
vertex 3 4 5
vertex 2 4 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 5 5
vertex 9 5 5
vertex 9 4 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 5 5
vertex 9 4 5
vertex 8 4 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 0 6
vertex 9 0 6
vertex 9 1 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 0 6
vertex 9 1 6
vertex 2 1 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 1 6
vertex 2 1 6
vertex 2 2 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 1 6
vertex 2 2 6
vertex 1 2 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 1 6
vertex 10 1 6
vertex 10 2 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 1 6
vertex 10 2 6
vertex 9 2 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 2 6
vertex 1 2 6
vertex 1 3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 2 6
vertex 1 3 6
vertex 0 3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 2 6
vertex 11 2 6
vertex 11 3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 2 6
vertex 11 3 6
vertex 10 3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 3 6
vertex 2 3 6
vertex 2 4 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 3 6
vertex 2 4 6
vertex 1 4 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 3 6
vertex 10 3 6
vertex 10 4 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 3 6
vertex 10 4 6
vertex 9 4 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 4 6
vertex 9 4 6
vertex 9 5 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 4 6
vertex 9 5 6
vertex 2 5 6
endloop
endfacet
endsolid model
```

<h2><img height="44" src="assets/h-how-it-works.svg" alt="How it works"></h2>

The world is split into regions of 512x512 blocks, and each region rolls its own weather. A tornado can tear through the plains while it hails by the coast and the desert disappears in sand.

The chances live in `weather.yml`, one section per biome group: `plains`, `desert`, `ocean` and `mountains`. Players can check what is coming with `/tempest forecast`, which shows the next 3 events for their region.

> [!WARNING]
> Tempest runs on Paper 1.21.1 to 1.21.4. Folia is not supported.

<h2><img height="44" src="assets/h-commands.svg" alt="Commands"></h2>

| Command | Permission | Does |
|---|---|---|
| `/tempest start <type> [region]` | `tempest.admin` | Starts a weather event, in your region or the one given |
| `/tempest stop [region]` | `tempest.admin` | Ends the current event |
| `/tempest forecast` | `tempest.forecast` | Shows the next 3 events in your region |
| `/tempest reload` | `tempest.admin` | Reloads `weather.yml` |

<h2><img height="44" src="assets/h-for-developers.svg" alt="For developers"></h2>

Tempest is published on JitPack.

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:Tempest:1.3.0")
}
```

<details>
<summary>Maven</summary>

```xml
<repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
</repository>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>Tempest</artifactId>
    <version>1.3.0</version>
    <scope>provided</scope>
</dependency>
```

</details>

Start a one-minute tornado wherever you like:

```java
Tempest.api().start(WeatherType.TORNADO, location, Duration.ofSeconds(60));
```

| Event | Cancellable |
|---|---|
| `WeatherStartEvent` | Yes |
| `WeatherEndEvent` | No |
| `TornadoPickupEvent` | Yes |

One tornado costs about 0.6 ms per tick, measured by the author on a Ryzen 5 5600.

<h2><img height="44" src="assets/h-releases.svg" alt="Releases"></h2>

| Version | Date | Added |
|---|---|---|
| 1.3.0 | 2026-04-22 | Hail, forecast, developer API |
| 1.2.0 | 2026-01-10 | Sandstorms, regions |
| 1.0.0 | 2025-09-02 | Thunderstorms and tornadoes |

<div align="center">
<sub>
<a href="https://modrinth.com/plugin/tempest-weather">Modrinth</a> | <a href="https://github.com/maximjsx/Tempest/releases">GitHub releases</a>
<br>
MIT license, made by <a href="https://github.com/maximjsx">maximjsx</a>
</sub>
</div>
