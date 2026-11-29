<div align="center">

<img width="600" src="assets/logo.png" alt="Fancy Physics">

**Trees that fall over, explosions that throw blocks and 3D block particles for Spigot and Paper servers.**<br>
Everything is made of display entities, so players need no resource pack and no mod.

<a href="https://github.com/maximjsx/FancyPhysics/releases/latest"><img src="https://img.shields.io/github/v/release/maximjsx/FancyPhysics?style=flat&color=ee6757&label=release" alt="Release"></a>
<a href="https://modrinth.com/plugin/fancyphysics"><img src="https://img.shields.io/modrinth/dt/fancyphysics?style=flat&color=e2539e&logo=modrinth&logoColor=white&label=modrinth" alt="Modrinth downloads"></a>
<a href="https://www.spigotmc.org/resources/110500/"><img src="https://img.shields.io/spiget/downloads/110500?style=flat&color=e2539e&label=spigot" alt="SpigotMC downloads"></a>
<a href="https://www.spigotmc.org/resources/110500/reviews"><img src="https://img.shields.io/spiget/rating/110500?style=flat&color=e2539e&label=rating" alt="SpigotMC rating"></a>
<a href="https://bstats.org/plugin/bukkit/Fancy%20Physics/18833"><img src="https://img.shields.io/bstats/servers/18833?style=flat&color=ee6757&label=servers" alt="bStats servers"></a>
<a href="https://jitpack.io/#maximjsx/FancyPhysics"><img src="https://jitpack.io/v/maximjsx/FancyPhysics.svg" alt="JitPack"></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/maximjsx/FancyPhysics?style=flat&color=ee6757" alt="License"></a>

<a href="https://modrinth.com/plugin/fancyphysics"><img height="52" src="assets/btn-modrinth.svg" alt="Download on Modrinth"></a>
<a href="https://www.spigotmc.org/resources/110500/"><img height="52" src="assets/btn-spigotmc.svg" alt="Download on SpigotMC"></a>
<a href="https://discord.gg/2UTkYj26B4"><img height="52" src="assets/btn-discord.svg" alt="Discord"></a>

<img width="720" src="https://i.imgur.com/5eyNF1F.gif" alt="Fancy Physics in game">

</div>

<h2><img height="48" src="assets/h-what-it-does.svg" alt="What it does"></h2>

| When | Players see |
|---|---|
| A player chops a trunk | The whole tree tips over and falls, with saplings dropped and every log counted in the player's stats |
| Someone breaks a block | Small copies of the block fly out, spin and shrink |
| A creeper or TNT explodes | The blocks are thrown into the air instead of vanishing, nearby TNT gets launched |
| A mob is hit or killed | Particles in its color: bone for skeletons, sculk for the warden, slime for creepers, red for the rest |
| A falling block lands | It cracks apart into particles |
| A player crafts | The items float above the crafting table |
| A player sprints into a door or glass | It breaks (off by default) |
| Someone bridges too far | The unsupported blocks fall (off by default) |

Trees and blown up terrain can grow back after a delay, spawn and chosen worlds can be left alone, and any block can get its own particle material or custom model data.

<h2><img height="48" src="assets/h-install.svg" alt="Install"></h2>

1. Download the jar from [Modrinth](https://modrinth.com/plugin/fancyphysics), [SpigotMC](https://www.spigotmc.org/resources/110500/) or the [releases](https://github.com/maximjsx/FancyPhysics/releases).
2. Put it in the `plugins` folder.
3. Restart the server.

Runs on Spigot, Paper and Purpur 1.19.4 to 1.21.4 with Java 17 or newer. 1.19.4 is the floor because that is the version that added display entities.

<h2><img height="48" src="assets/h-commands.svg" alt="Commands"></h2>

| Command | What it does | Permission |
|---|---|---|
| `/fancyphysics reload` | Reloads `config.yml` | `fancyphysics.commands` or `fancyphysics.admin` |
| `/fancyphysics clear-particles` | Removes every Fancy Physics particle in the loaded chunks | `fancyphysics.commands` or `fancyphysics.admin` |

<h2><img height="48" src="assets/h-config.svg" alt="Config"></h2>

The switches most servers touch first:

```yml
Sounds: true
Explosion:
  Physics: true
  NaturalDrops: true
  Drops: true
EntityDeathParticles: true
DamageParticles: true
BlockBreakingParticlesByPlayer: true
Particle:
  Enabled: true
  # How many particles can exist at once on the entire server
  MaxAmount: 4000
PerformanceMode: true
Tree:
  Physics: true
  DropSaplings: true
  ChopDelay: true
  GravityIfInAir: true
VisualCrafting: true
FallingBlockPhysics: true
SprintBreak:
  Door: false
  Glass: false
DisabledWorldsList:
  - DisabledWorld
```

<details>
<summary>Regeneration, spawn protection, block physics and per-block particles</summary>

```yml
SpawnPhysicsProtection:
  Enabled: false
  RadiusInBlocks: 50
  Location:
    world: "world"
    x: 1
    y: 1
    z: 1
Particle:
  Animation:
    Rotation: true
    # Blocks fly up and get smaller when broken
    FlyUp: false
    SpeedInTicks: 40
    EndSizeMultiplier: 0.5
Tree:
  AffectedBlocksInPlayerBreakBlocksStatistic: true
  AdvancedStemScan: false
  ScanMaxStemSize: 200
  ScanMaxLeavesSize: 260
  MaxInvalidScans: 2700
  MaxInvalidBlockDistance: 2
BlockCrackOnFall: true
# Only for testing, not for a production server
TrapdoorPhysics: false
Regeneration:
  TreeRegeneration:
    Enabled: false
    Delay: 10
  ExplosionRegeneration:
    Enabled: false
    Delay: 10
# Blocks that never spawn particles when broken (candles, flowers, grass and more by default)
BlockParticleBlackList:
  - END_ROD
  - POINTED_DRIPSTONE
# Unsupported blocks fall once a bridge is longer than the limit, a limit below 0 turns it off for that block
BlockPhysics:
  Enabled: false
  Blocks:
    DEFAULT:
      Limit: 10
    STONE:
      Limit: 12
# Break particles made of another material, with optional custom model data
BlockParticleSettings:
  Blocks:
    DIAMOND_ORE:
      ParticleMaterial: DIAMOND_BLOCK
      CustomModelData: 0
```

</details>

<h2><img height="48" src="assets/h-for-developers.svg" alt="For developers"></h2>

Spawn particles yourself, or change and cancel the ones Fancy Physics makes. Add the plugin through JitPack and list `FancyPhysics` under `depend` in your `plugin.yml`.

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:FancyPhysics:3.2.2")
}
```

<details>
<summary>Gradle (Groovy) and Maven</summary>

```groovy
repositories {
    maven { url 'https://jitpack.io' }
}

dependencies {
    compileOnly 'com.github.maximjsx:FancyPhysics:3.2.2'
}
```

```xml
<repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
</repository>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>FancyPhysics</artifactId>
    <version>3.2.2</version>
    <scope>provided</scope>
</dependency>
```

</details>

```java
FancyPhysics.getAPI().getParticleGenerator().simulateBlockParticles(location, Material.GOLD_BLOCK);

@EventHandler
public void onTreeBreak(TreeBreakEvent event) {
    event.setCancelled(true);
    event.getTree().breakInstantWithParticles();
}
```

`ParticleSpawnEvent` hands you each particle `BlockDisplay` as it spawns and `ParticleEffectEvent` the whole group, both cancellable. More in [API.md](API.md).

<div align="center">

<a href="https://bstats.org/plugin/bukkit/Fancy%20Physics/18833"><img src="https://bstats.org/signatures/bukkit/Fancy%20Physics.svg" alt="bStats graph"></a>

<sub>
<a href="https://modrinth.com/plugin/fancyphysics">Modrinth</a> |
<a href="https://www.spigotmc.org/resources/110500/">SpigotMC</a> |
<a href="https://github.com/maximjsx/FancyPhysics/releases">GitHub releases</a> |
<a href="https://discord.gg/2UTkYj26B4">Discord</a>
<br>
GPL-3.0 | made by <a href="https://github.com/maximjsx">Maxim</a>
</sub>

</div>
