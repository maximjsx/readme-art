<div align="center">

<img width="760" src="assets/banner.svg" alt="Wardrobe, packet-based cosmetics for Paper and Folia">

**Hats, backpacks, balloons, trails and emotes for Paper, drawn with packets for each viewer.**

Packet-based ✔ Paper and Folia ✔ 1.21.4 ✔

![Version](https://img.shields.io/badge/version-2.4.0-ff9a9e?style=flat)
![PacketEvents](https://img.shields.io/badge/PacketEvents-2.7.0%2B-a18cd1?style=flat)
![License](https://img.shields.io/badge/license-GPL--3.0-a18cd1?style=flat)

<a href="#installation"><img height="52" src="assets/btn-install.svg" alt="Install"></a>
<a href="#developer-api"><img height="52" src="assets/btn-api.svg" alt="Developer API"></a>

</div>

Players type `/wardrobe`, pick a cosmetic and watch it on a rotating preview mannequin. No entity is ever spawned on the server: every viewer gets their own packets, and a cosmetic only exists on the clients that can see it.

<h2><img height="40" src="assets/heading-cosmetics.svg" alt="Cosmetics"></h2>

| Slot | What the viewer sees |
|---|---|
| Hats | An item on the player's head |
| Backpacks | An item display riding on the player, turning with the body yaw |
| Balloons | A mob or item on a lead, floating 2.5 blocks above the player and swaying with a spring motion |
| Trails | Particles behind the player while they move |
| Emotes | Short keyframed animations of item displays around the player |

The GUI has a page for each slot. Each cosmetic is unlocked by its own permission, `wardrobe.cosmetic.<id>`.

Cosmetics live in `cosmetics/*.yml` and point at item model ids, so they work with any resource pack, including Nexo and ItemsAdder. What a player has equipped is stored in SQLite or MySQL and loaded and saved off the main thread.

<h2><img height="40" src="assets/heading-how-it-renders.svg" alt="How it renders"></h2>

```mermaid
sequenceDiagram
    autonumber
    participant Player
    participant Wardrobe
    participant Viewer as Each nearby viewer
    Player->>Wardrobe: equips red_balloon in /wardrobe
    Wardrobe->>Wardrobe: CosmeticEquipEvent (cancellable)
    Wardrobe->>Viewer: spawn + metadata packets (PacketEvents)
    loop while the player moves
        Wardrobe->>Viewer: position and rotation packets
    end
    Note over Wardrobe,Viewer: hidden past 48 blocks, while invisible or in spectator
    Player->>Wardrobe: unequips
    Wardrobe->>Viewer: destroy packets
```

The 48 block view distance is configurable.

<h2 id="installation"><img height="40" src="assets/heading-installation.svg" alt="Installation"></h2>

| Server | 1.21.4 |
|---|:---:|
| Paper | ✔️ |
| Folia | ✔️ |

> [!IMPORTANT]
> Wardrobe needs PacketEvents 2.7.0 or newer on the server.

1. Download Wardrobe from Modrinth and drop it into `plugins/` next to PacketEvents.
2. Define your cosmetics in `cosmetics/*.yml` with the item model ids from your resource pack.
3. Give players `wardrobe.use` and the `wardrobe.cosmetic.<id>` permissions for what they may wear.

<h2><img height="40" src="assets/heading-commands.svg" alt="Commands"></h2>

| Command | Permission | Does |
|---|---|---|
| `/wardrobe` | `wardrobe.use` | Opens the wardrobe GUI. |
| `/wardrobe equip <player> <id>` | `wardrobe.admin` | Puts a cosmetic on a player. |
| `/wardrobe unequip <player> <slot>` | `wardrobe.admin` | Clears one slot of a player. |
| `/wardrobe reload` | `wardrobe.admin` | Reloads Wardrobe. |

<h2 id="developer-api"><img height="40" src="assets/heading-developer-api.svg" alt="Developer API"></h2>

Server owners do not need the API. It is for plugins that equip cosmetics from code or add their own cosmetic types.

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:Wardrobe:2.4.0")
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
    <artifactId>Wardrobe</artifactId>
    <version>2.4.0</version>
    <scope>provided</scope>
</dependency>
```

</details>

```java
Wardrobe.api().equip(player, CosmeticSlot.BALLOON, "red_balloon");
```

- `CosmeticEquipEvent` fires before a cosmetic goes on and can be cancelled. `CosmeticUnequipEvent` fires when it comes off.
- To add your own cosmetic type, implement `CosmeticRenderer`.

<h2><img height="40" src="assets/heading-releases.svg" alt="Releases"></h2>

| Version | Date | Added |
|---|---|---|
| 2.4.0 | 2026-06-01 | Emotes, Folia support, the custom renderer API |
| 2.0 | 2025-08-30 | Balloons, trails, the GUI |
| 1.0 | 2025-02-14 | Hats and backpacks |

Running on frostmc.

<div align="center">
<sub>GPL-3.0, by <a href="https://github.com/maximjsx">maximjsx</a></sub>
</div>
