<div align="center">

<img width="760" src="assets/banner.png" alt="Simple Mob Ride">

**A drop-in Spigot plugin: right-click any mob and you sit on it.**

No commands ✔ No config ✔ No permissions ✔

[![Downloads](https://img.shields.io/spiget/downloads/105768?style=flat&color=d9884a&logo=spigotmc&logoColor=white)](https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/)
[![Version](https://img.shields.io/spiget/version/105768?style=flat&color=d9884a&label=spigot)](https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/history)
[![Minecraft](https://img.shields.io/badge/minecraft-1.8_--_1.19.2-7aa7e0?style=flat)](https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/)
[![Discord](https://img.shields.io/discord/1026107521905217586?style=flat&color=7aa7e0&logo=discord&logoColor=white&label=discord)](https://discord.gg/3RMMk9dFme)

<a href="https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/"><img height="52" src="https://art.maximjsx.com/api/button?text=Download&icon=download&look=solid&color=d9884a" alt="Download"></a>
<a href="https://discord.gg/3RMMk9dFme"><img height="52" src="https://art.maximjsx.com/api/button?text=Discord&icon=chat&look=dark&color=d9884a" alt="Discord"></a>

</div>

| Warden | Creeper | Enderman |
|:---:|:---:|:---:|
| <img src="assets/ride-2.png" alt="Riding a warden"> | <img src="assets/ride-3.png" alt="Riding a creeper"> | <img src="assets/ride-4.png" alt="Riding an enderman"> |

<details>
<summary>And a blaze, with shaders</summary>
<br>
<img src="assets/ride-1.png" alt="Riding a blaze over a forest">
</details>

## Install

1. Download the jar from [SpigotMC](https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/).
2. Drop it into your server's `plugins` folder.
3. Restart the server.

## How it works

Right-click an entity and you become its passenger. That is the whole plugin: one listener on `PlayerInteractEntityEvent`.

| Right-click on | Result |
|---|---|
| Any mob or other entity | You ride it |
| Armor stand | The normal interaction, no ride |
| Another player | The normal interaction, no ride |

Everyone on the server can do it. To get off, sneak.

> [!NOTE]
> This repository holds the source of version 1.0.0. The builds on SpigotMC go up to 1.2.2 and add a `/mobride` toggle and steering the mob (steering only on 1.8 - 1.17). That code is not in this repository.

<div align="center">
<br>
<sub><a href="https://www.spigotmc.org/resources/simple-mob-ride-1-8-1-19.105768/">SpigotMC</a> | <a href="https://discord.gg/3RMMk9dFme">Discord</a> | <a href="https://www.paypal.com/donate/?hosted_button_id=9WKETML4G9JHE">Donate</a></sub><br>
<sub>Made by MaximDe in 2022</sub>
</div>
