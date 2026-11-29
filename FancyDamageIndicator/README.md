<div align="center">

<img width="760" src="assets/banner.svg" alt="FancyDamageIndicator">

**A Spigot plugin that pops an animated number over an entity every time it takes damage or heals.**

Packet-based ✔ Folia ✔ 1.19.4+ ✔

[![Release](https://img.shields.io/github/v/release/maximjsx/FancyDamageIndicator?style=flat&color=ff4700&logo=github&logoColor=white)](https://github.com/maximjsx/FancyDamageIndicator/releases/latest)
[![Java](https://img.shields.io/badge/Java-17-ff0070?style=flat&logo=openjdk&logoColor=white)](build.gradle)
[![Discord](https://img.shields.io/badge/Discord-join-00d45c?style=flat&logo=discord&logoColor=white)](https://discord.gg/2UTkYj26B4)

<a href="https://github.com/maximjsx/FancyDamageIndicator/releases/latest"><img height="48" src="assets/button-download.svg" alt="Download"></a>
<a href="https://www.youtube.com/watch?v=7XsK_TypFbU"><img height="48" src="assets/button-showcase.svg" alt="Showcase video"></a>
<a href="https://discord.gg/2UTkYj26B4"><img height="48" src="assets/button-discord.svg" alt="Discord"></a>

</div>

<div align="center">
  <a href="https://www.youtube.com/watch?v=7XsK_TypFbU"><img width="560" src="https://img.youtube.com/vi/7XsK_TypFbU/hqdefault.jpg" alt="FancyDamageIndicator showcase video"></a>
</div>

<h2><img height="40" src="assets/heading-features.svg" alt="Features"></h2>

- Damage, healing or both, each in its own MiniMessage format
- `7` or `❤❤❤❤❤❤❤`, with any heart character
- Bigger hits, bigger text ([scaling](#scaling))
- Players, mobs or everything, minus a blacklist of entity types (armor stands by default)
- Packet-based bubbles from BetterChatBubbles, optional text shadow and pop sounds
- Folia since 1.1.3

<h2><img height="40" src="assets/heading-install.svg" alt="Install"></h2>

1. Install [BetterChatBubbles](https://www.spigotmc.org/resources/115811/). FancyDamageIndicator will not start without it.
2. Drop `DamageIndicator-<version>.jar` from the [releases](https://github.com/maximjsx/FancyDamageIndicator/releases/latest) into `plugins/`.
3. Restart. The config appears at `plugins/FancyDamageIndicator/config.yml`.

| | |
|---|---|
| Server | Spigot, Paper or Folia, 1.19.4 and newer (BetterChatBubbles lists 1.19.4 - 1.21) |
| Java | 17 |
| Depends on | BetterChatBubbles |

<h2><img height="40" src="assets/heading-config.svg" alt="Config"></h2>

The file the plugin writes on first start:

```yml
MobBlacklist:
- ARMOR_STAND
HealthMode: NUMBER           # NUMBER or HEARTS
HeartCharacter: ❤
DamageString: <gradient:#FF4700:#FF0070>%damage% ❤</gradient>
RegenString: <gradient:#7DFF00:#00D45C>%regen% ❤</gradient>
Type: ALL                    # ALL, ONLY_DAMAGE or ONLY_REGEN
IsDamageSizeModifier: true
DamageSizeModifier: 1.0
Size: 1.0
Sound: false
DurationSeconds: 1
TextShadow: true
AffectedEntities: ALL        # ALL, ONLY_PLAYERS or ONLY_MOBS
```

`DamageString` and `RegenString` take any [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/) tags. Blacklist entries are entity type names such as `ZOMBIE` or `VILLAGER`. Healing is not shown on an entity that is already at full health.

<h2 id="scaling"><img height="40" src="assets/heading-scaling.svg" alt="Scaling"></h2>

With `IsDamageSizeModifier: true`, the text size follows the amount of damage or healing:

$$
\text{scale} = \text{Size} \times \max\left(\frac{\text{amount}}{10},\ 0.5\right) \times \text{DamageSizeModifier}
$$

With the default config that gives:

| Amount | 1 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| Scale | 0.5 | 0.5 | 1.0 | 1.5 | 2.0 |

Everything below 5 shows at half size, a full 10-heart hit at double. Set `IsDamageSizeModifier: false` to keep every number at `Size`. The number itself is rounded down, so 4.5 damage shows as `4`.

<h2><img height="40" src="assets/heading-commands.svg" alt="Commands"></h2>

| Command | Permission | Does |
|---|---|---|
| `/fancydamage reload` | `fancydamageindicator.commands` | Reloads `config.yml` |

<br>

<div align="center">
<sub>
<a href="https://github.com/maximjsx/FancyDamageIndicator/releases">Releases</a> |
<a href="https://www.spigotmc.org/resources/115811/">BetterChatBubbles</a> |
<a href="https://discord.gg/2UTkYj26B4">Discord</a>
<br>
Made by <a href="https://github.com/maximjsx">maximjsx</a>
</sub>
</div>
