---
order: 0
---

# Module catalog

Select modules in your Gradle configuration based on what your plugin uses. Import `io.izzel.taboolib.gradle.*` before referring to the module constants.

## Standard library

The standard library is included by default in TabooLib 6.1. It contains:

- [common](/en/plugin/modules/common/) for bootstrapping and class loading.
- [common-legacy-api](/en/plugin/modules/common-legacy-api/) for utilities carried over from 5.x.
- [common-platform-api](/en/plugin/modules/common-platform-api/) for cross-platform interfaces.
- [common-reflex](/en/plugin/modules/common-reflex/) for reflection.
- [common-utils](/en/plugin/modules/common-utils/) for basic utilities.

## Standard modules

### Basic

Configuration files and task chains.

Includes `basic-configuration`, `basic-submit-chain`.

### BukkitFakeOp

Temporary operator privileges on Bukkit.

Includes `bukkit-fake-op`, `bukkit-nms`.

### BukkitHook

Integrations with server plugins such as Vault and PlaceholderAPI.

Includes `bukkit-hook`.

### BukkitNavigation

Pathfinding on Bukkit.

Includes `bukkit-navigation`, `bukkit-nms`.

### BukkitUI

Inventory menus for Bukkit.

Includes `bukkit-ui`, `bukkit-ui-12100`, `bukkit-ui-legacy`, `bukkit-util`, `bukkit-xseries`, `bukkit-xseries-item`, `bukkit-nms`, `minecraft-chat`.

### BukkitUtil

Bukkit utilities for items, chat, and localization.

Includes `bukkit-util`, `bukkit-xseries`, `minecraft-chat`, `minecraft-i18n`, `basic-configuration`.

### XSeries

XSeries compatibility utilities.

Includes `bukkit-xseries`.

### BukkitNMS

Access to Minecraft server internals on Bukkit.

Includes `bukkit-nms`.

### BukkitNMSUtil

Additional utilities for server internals.

Includes `bukkit-nms-legacy`, `bukkit-nms-stable`, `bukkit-nms-tag`, `bukkit-nms-tag-12005`, `bukkit-nms-tag-legacy`, `bukkit-nms`, [BukkitUtil](#bukkitutil).

### BukkitNMSItemTag

Item tag access across Minecraft versions.

Includes `bukkit-nms-tag`, `bukkit-nms-tag-12005`, `bukkit-nms-tag-legacy`, `bukkit-nms`, `minecraft-chat`.

### BukkitNMSDataSerializer

Serialization utilities for server data.

Includes `bukkit-nms-data-serializer`, `bukkit-nms`.

### BukkitNMSEntityAI

Entity AI utilities.

Includes `bukkit-nms-ai`, `bukkit-nms`.

### Database

Database access.

Includes `database`, `basic-configuration`.

### DatabaseAlkaidRedis

Alkaid Redis integration.

Includes `database-alkaid-redis`, `basic-configuration`.

### IOC

Inversion of control support.

Includes `database-ioc`, `basic-configuration`.

### ORM

Object-relational mapping support.

Includes `database-orm`, [Database](#database).

### LettuceRedis

Redis integration through Lettuce.

Includes `database-lettuce-redis`, `basic-configuration`.

### DatabasePlayer

Persistent storage for player data.

Includes `database-player`, [Database](#database).

### DatabasePlayerRedis

Redis-backed storage for player data.

Includes `database-player-redis`, [DatabasePlayer](#databaseplayer), [DatabaseAlkaidRedis](#databasealkaidredis).

### Ptc

Persistent containers.

Includes `database-ptc`, [Database](#database).

### PtcObject

Object storage in persistent containers.

Includes `database-ptc-object`, [Database](#database).

### MinecraftChat

Minecraft chat and text utilities.

Includes `minecraft-chat`.

### MinecraftEffect

Minecraft effect utilities.

Includes `minecraft-effect`.

### CommandHelper

Command helpers.

Includes `minecraft-command-helper`, `minecraft-chat`, `minecraft-i18n`.

### I18n

Internationalization and message lookup.

Includes `minecraft-i18n`, `minecraft-chat`, `basic-configuration`.

### Kether

Kether scripting engine.

Includes `minecraft-kether`, `minecraft-chat`, `minecraft-i18n`, `bukkit-nms`, `bukkit-nms-stable`, `basic-configuration`.

### Metrics

bStats metrics.

Includes `minecraft-metrics`, `basic-configuration`.

### Porticus

BungeeCord messaging.

Includes `minecraft-porticus`, `basic-configuration`.

### JavaScript

JavaScript scripting runtime.

Includes `script-javascript`.

### Jexl

JEXL scripting runtime.

Includes `script-jexl`.

## Platform modules

Install at least one platform module for the runtime that launches your plugin.

| Platform | Module | Runtime |
| --- | --- | --- |
| Bukkit | `Bukkit` | Bukkit servers |
| BungeeCord | `BungeeCord` | BungeeCord proxies |
| Velocity | `Velocity` | Velocity proxies |
| AfyBroker | `AfyBroker` | AfyBroker runtimes |
| Application | `App` | Standalone Java applications |
