nd po<div align="center">

<img width="760" src="assets/banner.svg" alt="EntitySize">

**Changes the size of players and mobs on Spigot, Paper and Folia, with a smooth transition and reach, speed and jump scaled to match.**

<a href="https://github.com/maximjsx/EntitySize/releases/latest"><img src="https://img.shields.io/github/v/release/maximjsx/EntitySize?style=flat&color=e2559b&label=release" alt="Latest release"></a>
<a href="https://github.com/maximjsx/EntitySize/releases"><img src="https://img.shields.io/github/downloads/maximjsx/EntitySize/total?style=flat&color=e2559b&logo=github&logoColor=white" alt="Downloads"></a>
<a href="https://bstats.org/plugin/bukkit/EntitySize/21739"><img src="https://img.shields.io/bstats/servers/21739?style=flat&color=8cc84b" alt="Servers"></a>
<a href="https://bstats.org/plugin/bukkit/EntitySize/21739"><img src="https://img.shields.io/bstats/players/21739?style=flat&color=8cc84b" alt="Players"></a>
<img src="https://img.shields.io/badge/Minecraft-1.20.5%2B-8cc84b?style=flat" alt="Minecraft 1.20.5+">
<a href="https://jitpack.io/#maximjsx/EntitySize"><img src="https://jitpack.io/v/maximjsx/EntitySize.svg" alt="JitPack"></a>
<a href="https://discord.com/invite/4pA7VUeQs4"><img src="https://img.shields.io/badge/Discord-join-e2559b?style=flat&logo=discord&logoColor=white" alt="Discord"></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/maximjsx/EntitySize?style=flat&color=e2559b" alt="License"></a>

<a href="https://github.com/maximjsx/EntitySize/releases/latest"><img width="300" src="assets/download.svg" alt="Download"></a>

<img width="600" src="https://imgur.com/yMuZdvu.gif" alt="A player shrinking and growing in a cherry grove">

</div>

- **Any target**: yourself, a player or `@a`, the mob you are looking at, every entity with a scoreboard tag, of an entity type, with a UUID, or within a radius.
- **Transition**: the size changes over 30 ticks by default instead of jumping.
- **Timed sizes**: add a duration in minutes and players go back to normal afterwards, also if they were offline at that moment (on their next join).
- **Limits per permission**: `entitysize.sizelimit.min.0.5` and `entitysize.sizelimit.max.3` instead of the default 0.1 to 10.
- **Matching attributes**: reach, movement speed, jump strength, step height and safe fall distance follow the size, each with its own multiplier.
- **Translated** into English, German, Spanish, French, Russian and Chinese (`en_us`, `de_de`, `es_es`, `fr_fr`, `ru_ru`, `zh_cn`).

Needs Minecraft 1.20.5 or newer (the version that added the `generic.scale` attribute) and Java 21. The plugin sets the base value of these attributes, so it replaces whatever another plugin or `/attribute` set there.

<h2><img height="40" src="assets/h-commands.svg" alt="Commands"></h2>

| Command | Does | Permission |
|---|---|---|
| `/entitysize <size> [minutes]` | Sets your own size | `entitysize.self` |
| `/entitysize add <amount>` | Adds to your current size (negative shrinks) | `entitysize.add` |
| `/entitysize player <player\|@a> <size> [minutes]` | Sets a player's size | `entitysize.player` |
| `/entitysize entity looking <size> [minutes]` | The mob you are looking at (up to 30 blocks) | `entitysize.entity.looking` |
| `/entitysize entity tag <tag> <size> [minutes]` | Every entity with that scoreboard tag | `entitysize.entity.tag` |
| `/entitysize entity name <type> <size> [minutes]` | Every entity of that type, e.g. `zombie` | `entitysize.entity.name` |
| `/entitysize entity uuid <uuid> <size> [minutes]` | One entity by UUID | `entitysize.entity.uuid` |
| `/entitysize entity range <blocks> <size> [minutes]` | Every entity around you | `entitysize.entity.range` |
| `/entitysize reset [player\|@a]` | Back to size 1 and vanilla attributes | `entitysize.reset`, `.reset.player`, `.reset.all` |
| `/entitysize reload` | Reloads the config | `entitysize.reload` |

The `entity` subcommands also need `entitysize.entity`. A timed size only resets players; mobs keep their new size.

<h2><img height="40" src="assets/h-permissions.svg" alt="Permissions"></h2>

`entitysize.commands`, `entitysize.self` and `entitysize.reset` are given to everyone, all others to operators.

| Permission | Effect |
|---|---|
| `entitysize.sizelimit.min.<number>` | Lowest size this player can set; the lowest granted value wins |
| `entitysize.sizelimit.max.<number>` | Highest size this player can set; the highest granted value wins |
| `entitysize.sizelimit.bypass` | No limits (the console never has any) |

Without a limit permission a player can set sizes from `0.1` to `10`.

<h2><img height="40" src="assets/h-how-it-scales.svg" alt="How it scales"></h2>

Each enabled attribute is set from its vanilla value, the new size and its multiplier from the config:

$$value = \min(\max(vanilla \times size \times multiplier,\ 0.01),\ cap)$$

| Attribute | Vanilla | Cap | At size 2 |
|---|---|---|---|
| `player.block_interaction_range` | 4.5 | 64 | 9 blocks |
| `player.entity_interaction_range` | 3.0 | 64 | 6 blocks |
| `generic.movement_speed` | 0.1 | 1024 | 0.2 |
| `generic.jump_strength` | 0.42 | 32 | 0.84 |
| `generic.step_height` | 0.6 | 10 | 1.2 blocks |
| `generic.safe_fall_distance` | 3.0 | 1024 | 6 blocks |

<h2><img height="40" src="assets/h-config.svg" alt="Config"></h2>

`plugins/EntitySize/config.yml`:

```yaml
General:
  bStats: true
  language: en_us          # en_us, de_de, es_es, fr_fr, ru_ru, zh_cn
Size:
  Transition: true
  TransitionSteps: 30      # one step per tick
  IsReachMultiplier: true  # false leaves the attribute alone
  IsStepHeightMultiplier: true
  IsSpeedMultiplier: true
  IsJumpMultiplier: true
  IsSaveFallDistanceMultiplier: true
  ReachMultiplier: 1
  StepHeightMultiplier: 1
  SpeedMultiplier: 1
  JumpMultiplier: 1
  SaveFallDistanceMultiplier: 1
```

There is also an `Is...Reverted` key for each attribute, `false` by default.

<h2><img height="40" src="assets/h-api.svg" alt="API"></h2>

Add EntitySize from JitPack and `depend: [EntitySize]` to your `plugin.yml`.

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:EntitySize:1.6.2")
}
```

<details>
<summary>Gradle (Groovy) and Maven</summary>

```groovy
repositories {
    maven { url 'https://jitpack.io' }
}

dependencies {
    compileOnly 'com.github.maximjsx:EntitySize:1.6.2'
}
```

```xml
<repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
</repository>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>EntitySize</artifactId>
    <version>1.6.2</version>
    <scope>provided</scope>
</dependency>
```

</details>

```java
EntitySize.getSizeService().ifPresent(sizes -> {
    sizes.setSize(player, 0.5);
    double size = sizes.getSize(player);
    sizes.resetSize(player);

    sizes.getEntity(player, 20).thenAccept(target ->
            target.ifPresent(entity -> sizes.setSize(entity, 3)));
});
```

`setSize` uses the transition and attribute settings from the server's config. `getEntity` finds the living entity the player is looking at within the given range.

<div align="center">
<br>
<sub>
<a href="https://github.com/maximjsx/EntitySize/releases">Releases</a> |
<a href="https://bstats.org/plugin/bukkit/EntitySize/21739">bStats</a> |
<a href="https://discord.com/invite/4pA7VUeQs4">Discord</a>
<br>
GPL-3.0 | by MaximDe
</sub>
</div>
