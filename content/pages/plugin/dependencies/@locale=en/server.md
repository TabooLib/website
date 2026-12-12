---
order: 1
---

# Server dependencies

Choose a compile-only server dependency for the platform your plugin targets. The [TabooLib Maven repository](https://repo.tabooproject.org) hosts the artifacts listed below.

## Bukkit

Coordinates use `ink.ptms.core:<artifact>:<version>`, with an optional classifier. The following table lists the artifact names documented for these releases.

| Minecraft | Group and artifact | Variant |
| --- | --- | --- |
| 1.8 | `ink.ptms.core:v10800` | Standard |
| 1.9 | `ink.ptms.core:v10900` | Standard |
| 1.10 | `ink.ptms.core:v11000` | Standard |
| 1.11 | `ink.ptms.core:v11100` | Standard |
| 1.12 | `ink.ptms.core:v11200` | Standard |
| 1.12 | `ink.ptms.core:v11200-minimize` | Minimized |
| 1.13 | `ink.ptms.core:v11300` | Standard |
| 1.14 | `ink.ptms.core:v11400` | Standard |
| 1.14 | `ink.ptms.core:v11400-minimize` | Minimized |
| 1.15 | `ink.ptms.core:v11500` | Standard |
| 1.16 | `ink.ptms.core:v11600` | Standard |
| 1.16 | `ink.ptms.core:v11600-minimize` | Minimized |
| 1.16.4 | `ink.ptms.core:v11604` | Standard |
| 1.16.5 | `ink.ptms.core:v11605` | Standard |
| 1.17.1 | `ink.ptms.core:v11701` | Standard |
| 1.17.1 | `ink.ptms.core:v11701-minimize` | Minimized |
| 1.18 | `ink.ptms.core:v11800` | Standard |
| 1.18 | `ink.ptms.core:v11800-minimize` | Minimized |
| 1.18.1 | `ink.ptms.core:v11801` | Standard |
| 1.18.2 | `ink.ptms.core:v11802` | Standard |
| 1.18.2 | `ink.ptms.core:v11802-minimize` | Minimized |
| 1.19 | `ink.ptms.core:v11900` | Standard |
| 1.19 | `ink.ptms.core:v11900-minimize` | Minimized |
| 1.19.1 | `ink.ptms.core:v11901` | Standard |
| 1.19.1 | `ink.ptms.core:v11901-minimize` | Minimized |
| 1.19.2 | `ink.ptms.core:v11902` | Standard |
| 1.19.2 | `ink.ptms.core:v11902-minimize` | Minimized |
| 1.19.3 | `ink.ptms.core:v11903` | Standard |
| 1.19.3 | `ink.ptms.core:v11903-minimize` | Minimized |
| 1.19.4 | `ink.ptms.core:v11904` | Standard |
| 1.19.4 | `ink.ptms.core:v11904-minimize` | Minimized |
| 1.19.4 (R2) | `ink.ptms.core:v11904.2` | Standard |
| 1.19.4 (R2) | `ink.ptms.core:v11904.2-minimize` | Minimized |
| 1.20 | `ink.ptms.core:v12000` | Standard |
| 1.20 | `ink.ptms.core:v12000-minimize` | Minimized |
| 1.20.1 | `ink.ptms.core:v12001` | Standard |
| 1.20.1 | `ink.ptms.core:v12001-minimize` | Minimized |
| 1.20.2 | `ink.ptms.core:v12002` | Standard |
| 1.20.2 | `ink.ptms.core:v12002-minimize` | Minimized |
| 1.20.4 | `ink.ptms.core:v12004` | Standard |
| 1.20.4 | `ink.ptms.core:v12004-minimize` | Minimized |
| 1.20.5 | `ink.ptms.core:v12005` | Standard |
| 1.20.5 | `ink.ptms.core:v12005-minimize` | Minimized |
| 1.20.6 | `ink.ptms.core:v12006` | Standard |
| 1.20.6 | `ink.ptms.core:v12006-minimize` | Minimized |
| 1.21 | `ink.ptms.core:v12100` | Standard |
| 1.21 | `ink.ptms.core:v12100-minimize` | Minimized |
| 1.21.1 | `ink.ptms.core:v12101` | Standard |
| 1.21.1 | `ink.ptms.core:v12101-minimize` | Minimized |

The minimized artifacts are intended for lower-bandwidth downloads and CI. Use full artifacts for decompilation. Starting with 1.17.1, `universal` is the production variant and `mapped` exposes mapped names.

### Minecraft 1.8

```kotlin title="build.gradle.kts"
dependencies {
    compileOnly("ink.ptms.core:v10800:10800")
}
```

### Minecraft 1.12

```kotlin title="build.gradle.kts"
dependencies {
    compileOnly("ink.ptms.core:v11200:11200")
}
```

### Minecraft 1.18

```kotlin title="build.gradle.kts"
dependencies {
    compileOnly("ink.ptms.core:v11800:11800:universal")
    compileOnly("ink.ptms.core:v11800:11800:mapped")
}
```

If you only use the Bukkit API, one variant is sufficient. When developing against server internals, select the mappings your code expects.

## Bukkit NMS

The combined NMS artifact includes the versioned packages for Minecraft 1.8 through 1.16.

```kotlin title="build.gradle.kts"
dependencies {
    compileOnly("ink.ptms:nms-all:1.0.0")
}
```

## BungeeCord

```kotlin title="build.gradle.kts"
dependencies {
    compileOnly("net.md_5.bungee:BungeeCord:1")
}
```
