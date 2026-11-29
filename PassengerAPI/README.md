<div align="center">

<img width="720" src="assets/banner.svg" alt="PassengerAPI">

**Lets several plugins stack passengers on the same entity without knocking each other's off.**

Works on its own as a drop-in plugin, and gives developers an API for packet-based entities.

[![Release](https://img.shields.io/github/v/release/maximjsx/PassengerAPI?style=flat&color=c8742c&logo=github&logoColor=white)](https://github.com/maximjsx/PassengerAPI/releases/latest)
[![JitPack](https://img.shields.io/jitpack/version/com.github.maximjsx/PassengerAPI?style=flat&color=7a3b1d&label=jitpack)](https://jitpack.io/#maximjsx/PassengerAPI)
[![Servers](https://img.shields.io/bstats/servers/22033?style=flat&color=c8742c&label=servers)](https://bstats.org/plugin/bukkit/PassengerAPI/22033)
[![Players](https://img.shields.io/bstats/players/22033?style=flat&color=7a3b1d&label=players)](https://bstats.org/plugin/bukkit/PassengerAPI/22033)
[![Discord](https://img.shields.io/badge/Discord-join-c8742c?style=flat&logo=discord&logoColor=white)](https://discord.gg/2UTkYj26B4)

<a href="https://github.com/maximjsx/PassengerAPI/releases/latest"><img width="240" src="assets/download.svg" alt="Download"></a>

</div>

## The problem

Plugins that show cosmetics, chat bubbles or minimaps often attach fake entities to players by sending `SET_PASSENGERS` packets. That packet replaces the whole passenger list, so the last plugin to send one wins and everything the others mounted disappears.

PassengerAPI catches those packets, keeps one passenger list per plugin and sends the client the merged list. With it installed, these plugins work side by side:

- Better Chat Bubbles
- ProdigyCape
- VanillaMinimaps
- PlayerMounts

https://github.com/max1mde/PassengerAPI/assets/114857048/224a9df1-3b22-4176-bfce-40a555fc71a2

## How it works

```mermaid
sequenceDiagram
    participant A as Cosmetics plugin
    participant B as Your plugin
    participant P as PassengerAPI
    participant C as Client
    A->>C: SET_PASSENGERS(player, [cape])
    P-->>P: intercept, store under "PassengerAPI (Internal)", cancel
    P->>C: SET_PASSENGERS(player, [cape]) to that viewer only
    B->>P: addPassenger(true, player, bubble)
    P->>C: SET_PASSENGERS(player, [cape, bubble]) to all online players
    C->>P: STEER_VEHICLE (sneak to dismount)
    P-->>B: AsyncPacketBasedVehicleExitEvent
```

Passengers detected from intercepted packets keep their place at the front of the list, so the driver of a boat or minecart stays the driver. When an entity is destroyed, its id is dropped from every list.

## Installation

1. Install [PacketEvents](https://www.spigotmc.org/resources/packetevents-api.80279/), which PassengerAPI depends on.
2. Put the PassengerAPI jar from the [latest release](https://github.com/maximjsx/PassengerAPI/releases/latest) into `plugins/` and restart.

| Requirement | Version |
|---|---|
| Server | Spigot or Paper, API version 1.19 (built against 1.19.4) |
| Java | 17 |
| PacketEvents | 2.x |

> [!WARNING]
> PassengerAPI might not be compatible with ProtocolLib.

## Commands

| Command | Permission | What it does |
|---|---|---|
| `/passengerapi debug` | `passengerapi.commands` | Toggles debug mode: passenger and packet counts in the action bar, and every add, remove and packet in chat while you hold an item |
| `/passengerapi reload` | `passengerapi.commands` | Reloads `config.yml` |

## Configuration

Every option is on by default. Leave them that way unless you are tracking down a conflict.

```yml
AutoPassengerDetection:
  SetPassengerPacket: true    # intercept and merge SET_PASSENGERS packets
  EntityDestroyPacket: true   # forget passengers whose entity was destroyed
  VehicleExitEvent: true
  VehicleExitPacket: true
  ResendToViewerOnly: true    # false sends intercepted lists to every online player, the behavior before 1.5.3
```

## For developers

Most plugins need nothing from the API: mount real entities with `Entity#addPassenger` and PassengerAPI handles the rest. Use the API when the vehicle or passenger exists only as packets (NPCs, holograms, display entities you spawn client-side), or to remove a passenger without killing it.

**Step 1: Add the dependency**

```kotlin
repositories {
    maven("https://jitpack.io")
}

dependencies {
    compileOnly("com.github.maximjsx:PassengerAPI:1.5.1")
}
```

<details>
<summary>Gradle (Groovy) and Maven</summary>

```groovy
repositories {
    maven { url 'https://jitpack.io' }
}

dependencies {
    compileOnly 'com.github.maximjsx:PassengerAPI:1.5.1'
}
```

```xml
<repository>
    <id>jitpack.io</id>
    <url>https://jitpack.io</url>
</repository>

<dependency>
    <groupId>com.github.maximjsx</groupId>
    <artifactId>PassengerAPI</artifactId>
    <version>1.5.1</version>
    <scope>provided</scope>
</dependency>
```

</details>

**Step 2: Depend on the plugin** in your `plugin.yml`, and do not shade it into your jar.

```yaml
depend:
  - PassengerAPI
```

**Step 3: Get your actions** in `onEnable` or later. Calling it earlier throws.

```java
PassengerActions passengers = PassengerAPI.getAPI(this);
```

Each plugin gets its own view: `getPassengers` and the remove methods only touch passengers your plugin added. Entities are identified by entity id, not UUID. The first argument of every method is `async`.

```java
passengers.addPassenger(true, vehicleId, hologramId);
passengers.addPassengers(true, vehicleId, Set.of(nameTagId, bubbleId));

passengers.removePassenger(true, vehicleId, hologramId);
passengers.removeAllPassengers(true, vehicleId);

Set<Integer> mine = passengers.getPassengers(true, vehicleId);
```

<details>
<summary>Global methods (affect every plugin's passengers)</summary>

```java
Set<Integer> all = passengers.getGlobalPassengers(true, vehicleId);
passengers.removeGlobalPassengers(true, vehicleId, Set.of(bubbleId));
passengers.removeAllGlobalPassengers(true, vehicleId);
```

`removePassenger(async, passengerId)` and `removePassengers(async, passengerIds)` without a vehicle id search every vehicle, so prefer the variants that take one.

</details>

**Step 4: Listen for dismounts.** When a player sneaks out of a vehicle, including one that only exists through packets, PassengerAPI fires a cancellable event off the main thread.

```java
@EventHandler
public void onVehicleExit(AsyncPacketBasedVehicleExitEvent event) {
    if (event.getVehicleEntityID() == this.seatId) {
        event.setCancelled(true);
    }
}
```

> [!NOTE]
> 1.5.3, on `main` and not tagged yet, removes `AsyncAddPassengerEvent`, `AsyncRemovePassengerEvent` and `AsyncPassengerPacketEvent`. They fire on the Netty thread for every passenger packet. `AsyncPacketBasedVehicleExitEvent` is the only event left.

## Versions

| Version | Date |
|---|---|
| 1.5.1 | 2025-08-06 |
| 1.5.0 | 2024-07-30 |
| 1.4.0 | 2024-07-27 |
| 1.2.0 | 2024-06-02 |
| 1.1.0, 1.1.1 | 2024-05-29 |
| 1.0.0, 1.0.1 | 2024-05-28 |

Issues and pull requests are welcome. For questions, join the [Discord](https://discord.gg/2UTkYj26B4).

<div align="center">

<sub>[Releases](https://github.com/maximjsx/PassengerAPI/releases) | [JitPack](https://jitpack.io/#maximjsx/PassengerAPI) | [bStats](https://bstats.org/plugin/bukkit/PassengerAPI/22033) | Made by MaximDe</sub>

</div>
