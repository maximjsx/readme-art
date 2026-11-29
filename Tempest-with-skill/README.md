<div align="center">

<img width="720" src="assets/banner.svg" alt="Tempest, weather you can see">

**A Paper plugin that adds tornadoes, thunderstorms, sandstorms and hail you can actually see, with different weather in different parts of the world.**

![Version](https://img.shields.io/badge/version-1.3.0-f5d04c?style=flat&labelColor=12161f)
![Paper](https://img.shields.io/badge/Paper-1.21.1--1.21.4-6b7a99?style=flat&labelColor=12161f)
![License](https://img.shields.io/badge/license-MIT-2b3a55?style=flat&labelColor=12161f)

<a href="#commands"><img height="52" src="assets/btn-commands.svg" alt="Commands"></a>
<a href="#for-developers"><img height="52" src="assets/btn-developers.svg" alt="For developers"></a>

</div>

<h2><img height="44" src="assets/h-weather-events.svg" alt="Weather events"></h2>

| Event | What happens |
|---|---|
| Tornado | A funnel of about 300 block displays wanders for 40 to 90 seconds, pulls in mobs, players and loose blocks within 12 blocks, then throws them out. |
| Thunderstorm | Lightning hits the highest block near players, about once every 3 seconds. A lightning rod redirects strikes from up to 32 blocks away. |
| Sandstorm | Desert biomes only. Fog cuts the view distance to 4 chunks, players without a helmet get Slowness I, and sand particles blow with the wind. |
| Hail | Small ice block displays fall and shatter, dealing 1 damage to players with no roof above them. |

The fog is sent to the client through packets, so players do not need a resource pack.

<h2><img height="44" src="assets/h-how-it-works.svg" alt="How it works"></h2>

The world is split into regions of 512x512 blocks, and each region rolls its own weather. A tornado can tear through the plains while it hails by the coast and the desert disappears in sand.

The chances live in `weather.yml`, one section per biome group: `plains`, `desert`, `ocean` and `mountains`. Players can check what is coming with `/tempest forecast`, which shows the next 3 events for their region.

> [!WARNING]
> Tempest runs on Paper 1.21.1 to 1.21.4. Folia is not supported.

<h2 id="commands"><img height="44" src="assets/h-commands.svg" alt="Commands"></h2>

| Command | Permission | Does |
|---|---|---|
| `/tempest start <type> [region]` | `tempest.admin` | Starts a weather event, in your region or the one given |
| `/tempest stop [region]` | `tempest.admin` | Ends the current event |
| `/tempest forecast` | `tempest.forecast` | Shows the next 3 events in your region |
| `/tempest reload` | `tempest.admin` | Reloads `weather.yml` |

<h2 id="for-developers"><img height="44" src="assets/h-for-developers.svg" alt="For developers"></h2>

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

```mermaid
timeline
    1.0.0 (2025-09-02) : Thunderstorms and tornadoes
    1.2.0 (2026-01-10) : Sandstorms, regions
    1.3.0 (2026-04-22) : Hail, forecast, developer API
```

<div align="center">
<sub>MIT license, made by <a href="https://github.com/maximjsx">maximjsx</a></sub>
</div>
