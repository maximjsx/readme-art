<div align="center">

<img width="720" src="assets/banner.svg" alt="HologramLib">

**Packet-based holograms, leaderboards and animations for Paper and Folia, as a Java API and a standalone plugin.**

Packet-based ✔ Folia ✔ Versions 1.19.4 - 26.3 ✔

[![Release](https://img.shields.io/github/v/release/maximjsx/HologramLib?style=flat&color=7b2ff7&label=release)](https://github.com/maximjsx/HologramLib/releases/latest)
[![GitHub downloads](https://img.shields.io/github/downloads/maximjsx/HologramLib/total?style=flat&color=5b8cff&logo=github&logoColor=white)](https://github.com/maximjsx/HologramLib/releases)
[![Modrinth](https://img.shields.io/modrinth/dt/hologramlib?style=flat&color=5b8cff&logo=modrinth&logoColor=white)](https://modrinth.com/plugin/hologramlib)
[![SpigotMC](https://img.shields.io/spiget/downloads/111746?style=flat&color=5b8cff&label=spigotmc)](https://www.spigotmc.org/resources/111746/)
[![Servers](https://img.shields.io/bstats/servers/19375?style=flat&color=22d3ee&label=servers)](https://bstats.org/plugin/bukkit/HologramAPI/19375)

[![Wiki](https://img.shields.io/badge/wiki-guides-7b2ff7?style=flat&logo=github&logoColor=white)](https://github.com/maximjsx/HologramLib/wiki)
[![Javadocs](https://img.shields.io/badge/javadocs-API-7b2ff7?style=flat&logo=openjdk&logoColor=white)](https://HologramLib.github.io/HologramLib/)
[![Discord](https://img.shields.io/badge/discord-support-5b8cff?style=flat&logo=discord&logoColor=white)](https://discord.gg/2UTkYj26B4)
[![License](https://img.shields.io/github/license/maximjsx/HologramLib?style=flat&color=22d3ee)](LICENSE)

<a href="https://github.com/maximjsx/HologramLib/releases/latest"><img width="240" src="assets/download.svg" alt="Download HologramLib"></a>

[Installation](#installation) | [Usage](#usage) | [Commands](#commands) | [How it works](#how-it-works) | [Releases](#releases) | [Wiki](https://github.com/maximjsx/HologramLib/wiki)

</div>

HologramLib sends display entities to each player as packets, so nothing is placed in the world and every viewer can see their own text. Plugins use it through the API; server owners can drop it in and manage saved holograms with `/holo`.

<table>
  <tr>
    <th>Leaderboards with player heads</th>
    <th>Text, items, passengers and MiniMessage</th>
  </tr>
  <tr>
    <td><img src="assets/leaderboard.png" alt="A top ten kills leaderboard at sunset"></td>
    <td><img src="assets/hologram_banner.png" alt="A leaderboard, a passenger hologram and code"></td>
  </tr>
</table>

## What you can build

| Class | What players see |
|---|---|
| `TextHologram` | MiniMessage text, per-player through a text provider or PlaceholderAPI, inline `<head:Name>` heads on 1.21.9+ |
| `ItemHologram`, `BlockHologram` | Any item or block state, glowing, on fire, player heads from a UUID, Base64, URL or HeadDatabase |
| `LeaderboardHologram`, `TextLeaderboard` | Top lists with heads, or a whole board in one display with dotted score columns and toggles |
| `PagedLeaderboard`, `SwitchableLeaderboard` | Arrow buttons that flip pages or stats per player, without flicker |
| `Podium`, `ProgressBar`, `Backdrop` | Top three on pedestals, a block bar that grows, a framed panel |
| `HologramMenu`, `PagedHologram` | Buttons that light up when looked at, pages turned with a click |
| `ParticleHologram`, `ItemLabels` | Text or an image drawn in dust particles, name tags over dropped items |

On top of every type:

- Text animations: typing, blink, moving gradient, shine, scramble, rainbow, reveal, cycle
- Motions interpolated by the client, one packet per keyframe: spin, floating, bounce, pulse, stretch, swing, shake, jelly, pop in and out, or your own keyframes
- Paths, page transitions (flip, turn, squash, pop, slide, flap, drop, spin) and a shatter effect
- Attach to any entity, per-player visibility, view permissions and conditions
- Click boxes with a cancellable `HologramInteractEvent`
- ItemsAdder emojis, Folia scheduling built in

## Compatibility

| Server | Versions | |
|---|---|---|
| Paper | 1.19.4 - 26.3 | ✔️ |
| Purpur | 1.19.4 - 26.3 | ✔️ |
| Folia | 1.20.1 - 26.3 | ✔️ |
| Spigot | | ❌ |
| Bedrock | | ❌ |
| Legacy (1.8 - 1.19.3) | | ❌ |

> [!IMPORTANT]
> HologramLib needs [PacketEvents](https://www.spigotmc.org/resources/80279/) 2.14.0 or newer on the server. PlaceholderAPI, ItemsAdder and HeadDatabase are picked up when installed.

## Installation

**Server owners:** put the [latest jar](https://github.com/maximjsx/HologramLib/releases/latest) and PacketEvents into `plugins/` and restart.

**Developers:** install it on the server as above and depend on it as `compileOnly`.

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:HologramLib:2.0.0")
}
```

<details>
<summary>Gradle (Groovy)</summary>

```gradle
repositories {
    maven { url 'https://jitpack.io' }
}

dependencies {
    compileOnly 'com.github.maximjsx:HologramLib:2.0.0'
}
```

</details>

<details>
<summary>Maven</summary>

```xml
<repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
</repository>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>HologramLib</artifactId>
    <version>2.0.0</version>
    <scope>provided</scope>
</dependency>
```

</details>

Then add the dependency to your `plugin.yml`:

```yaml
depend: [HologramLib]
```

Shading is not recommended. If you do it anyway, call `HologramLib.onLoad(this)` in `onLoad()` and never use Shadow's `minimize()`.

## Usage

Get the manager once in `onEnable` and pass it to the classes that spawn holograms.

```java
HologramManager manager = HologramLib.getManager().orElseThrow();

TextHologram hologram = new TextHologram("welcome")
        .setMiniMessageText("<aqua>Hello world!")
        .setShadow(true)
        .setScale(1.5F, 1.5F, 1.5F)
        .setBackgroundColor(Color.fromARGB(60, 255, 236, 222).asARGB())
        .setTextProvider(viewer -> "<gold>Hey " + viewer.getName())
        .onInteract(clicker -> clicker.sendMessage("You clicked the welcome sign"));

manager.spawn(hologram, player.getLocation());
manager.applyMotion(hologram, MotionAnimation.floating(0.2F, 40));
```

Setters only change the Java object; call `hologram.update()` after changing a spawned hologram. Everything is packets, so holograms are gone after a restart unless they are saved through the standalone plugin.

Run `/holo demo` on a test server to see every type and animation spawned around you.

Every class and option is in the [wiki](https://github.com/maximjsx/HologramLib/wiki) and the [Javadocs](https://HologramLib.github.io/HologramLib/). Using an AI assistant? Give it [`llms.txt`](llms.txt), a compact reference of the whole API.

<details>
<summary>Wiki pages</summary>

1. [Installation](https://github.com/maximjsx/HologramLib/wiki/1.-Installation)
2. [Getting Started](https://github.com/maximjsx/HologramLib/wiki/2.-Getting-Started)
3. [Creating Holograms](https://github.com/maximjsx/HologramLib/wiki/3.-Creating-Holograms)
4. [Hologram Management](https://github.com/maximjsx/HologramLib/wiki/4.-Hologram-Management)
5. [Leaderboards](https://github.com/maximjsx/HologramLib/wiki/5.-Leaderboards)
6. [Animations](https://github.com/maximjsx/HologramLib/wiki/6.-Animations)
7. [Interactions](https://github.com/maximjsx/HologramLib/wiki/7.-Interactions)
8. [More Hologram Types](https://github.com/maximjsx/HologramLib/wiki/8.-More-Hologram-Types)
9. [Persistent Holograms and Commands](https://github.com/maximjsx/HologramLib/wiki/9.-Persistent-Holograms-and-Commands)

</details>

## Commands

`/hologramlib`, aliases `/holo` and `/hl`, permission `hologramlib.admin` (op by default). Saved holograms live in `plugins/HologramLib/holograms.yml`, messages in `messages.yml`.

| Command | What it does |
|---|---|
| `/holo create <id> <text\|item\|block> [content]` | Saves a new hologram where you stand |
| `/holo content <id> <content>` | Replaces the text, item or block |
| `/holo scale\|billboard\|background\|shadow\|placeholders\|permission <id> <value>` | Edits one setting |
| `/holo info\|tp\|movehere\|delete <id>` | Inspects, visits, moves or deletes a hologram |
| `/holo copy <id> <new id>` | Copies a hologram |
| `/holo list`, `/holo near [radius]` | Lists all holograms or the ones close to you |
| `/holo action <id> add <type:data>`, `/holo action <id> clear` | Click actions, run in order |
| `/holo import <decentholograms\|fancyholograms\|holographicdisplays>` | Imports holograms from another plugin |
| `/holo demo [clear]` | Spawns a showcase of every feature, not saved |

<details>
<summary>Click action types</summary>

`{player}` is replaced with the name of the player who clicked.

| Action | Example |
|---|---|
| `message:<MiniMessage>` | `message:<green>Welcome, {player}` |
| `command:<command>` (run by the player) | `command:spawn` |
| `console:<command>` | `console:give {player} diamond` |
| `sound:<name>[:volume[:pitch]]` | `sound:ui.button.click:1:1.2` |
| `teleport:<world>:<x>:<y>:<z>[:yaw:pitch]` | `teleport:world:0:80:0` |
| `connect:<server>` (BungeeCord or Velocity) | `connect:lobby` |
| `permission:<node>` (stops the following actions if missing) | `permission:server.vip` |

</details>

> [!WARNING]
> Persistent holograms are new in 2.0.0. Keep a backup of `holograms.yml` when you update.

## How it works

The server never sees a hologram entity. HologramLib keeps the hologram in memory and talks to each client directly through PacketEvents.

```mermaid
sequenceDiagram
    autonumber
    participant Plugin as Your plugin
    participant Lib as HologramManager
    participant Client as Player client
    Plugin->>Lib: spawn(hologram, location)
    Lib->>Client: spawn + metadata packets, per viewer in range
    Plugin->>Lib: applyMotion(hologram, motion)
    Lib->>Client: one transformation packet per keyframe
    Note over Client: the client interpolates between keyframes
    Client-->>Lib: interact packet on the click box
    Lib-->>Plugin: HologramInteractEvent, then onInteract
```

## Releases

```mermaid
timeline
    2025-07 : 1.7.6 NOT_ATTACHED_PLAYER render mode
            : 1.7.7 attachment updater
    2025-08 : 1.8.0 interaction boxes, PagedLeaderboard, PlaceholderAPI
    2026-03 : 1.8.5 player head components, Bedrock-safe heads, clickable holograms
            : 1.8.5.1 more advanced SwitchableLeaderboard
    2026-11 : 2.0.0 persistent holograms, /holo, imports, animation presets, 26.3
```

Planned next: `HologramSpawnEvent` and `HologramRemoveEvent`, multi-line editing and `/holo reload`, more leaderboard options.

## Used by

| Server or plugin | |
|---|---|
| [rangemc](https://www.rangemc.net/) | <img src="https://github.com/user-attachments/assets/c65bc715-02da-4c69-94f7-7c3b96ab9d14" width="40" alt="rangemc"> |
| [hysteria](https://hysteria-gaming.org/) | <img src="https://github.com/user-attachments/assets/de4eaf62-267b-4b11-95e2-7e3ad275c0cc" width="40" alt="hysteria"> |
| [TypingInChat](https://modrinth.com/plugin/typinginchat-plugin) | shows players typing in real time |

Using HologramLib on your server or in a plugin? Open a pull request or tell us on [Discord](https://discord.gg/2UTkYj26B4). The [example plugin](https://github.com/HologramLib/ExamplePlugin) is a good place to start.

[![bStats](https://bstats.org/signatures/bukkit/HologramAPI.svg)](https://bstats.org/plugin/bukkit/HologramAPI/19375)

## Contributing

Issues and pull requests are welcome, here or in the [example plugin](https://github.com/HologramLib/ExamplePlugin). Questions go to [Discord](https://discord.gg/2UTkYj26B4).

<a href="https://github.com/maximjsx/HologramLib/graphs/contributors"><img src="https://contrib.rocks/image?repo=maximjsx/HologramLib" alt="Contributors"></a>

<div align="center">

<a href="https://o7.studio"><img src="https://i.imgur.com/pniirmi.png" alt="o7studios"></a>

<sub>Leave a ⭐ if you like this library :octocat:</sub><br>
<sub><a href="https://www.spigotmc.org/resources/111746/">SpigotMC</a> | <a href="https://hangar.papermc.io/maximjsx/HologramLib">Hangar</a> | <a href="https://modrinth.com/plugin/hologramlib">Modrinth</a> | <a href="https://maximjsx.com/projects/hologramlib">maximjsx.com</a> | <a href="https://github.com/maximjsx/HologramLib/releases/latest">Latest release</a></sub><br>
<sub>GPL-3.0 | © 2026 <a href="https://github.com/maximjsx">Maxim</a></sub>

</div>
