---
order: 1
---

# Upgrade from TabooLib 6.0 to 6.1

TabooLib 6.1 loads full modules at runtime and splits the former `common` module. The loader downloads modules to `/libraries` and relocates them into `/cache/taboolib/{group}`. See the [loader design](https://github.com/TabooLib/taboolib/blob/master/common/README.md).

## Update the Gradle plugin

Use Gradle plugin 2.0.11 or later for this migration.

```kotlin title="build.gradle.kts"
plugins {
    id("io.izzel.taboolib") version "2.0.11"
}
```

## Migrate the Gradle DSL

Before, in 6.0:

```kotlin title="build.gradle.kts (6.0)"
taboolib {
    description {
        contributors {
            name("Black")
            // ...
        }
        dependencies {
            name("Adyeshach")
        }
    }
    install("common")
    install("common-5")
    install("module-effect")
    // ...
    install("module-nms")
    install("module-nms-util")
    install("module-ui")
    install("platform-bukkit")
    install("expansion-command-helper")
    install("expansion-javascript")
    classifier = null
    version = "6.0.12"
    relocate("ink.ptms.um", "ink.ptms.chemdah.um")
    options("keep-kotlin-module")
}
```

After, in 6.1:

```kotlin title="build.gradle.kts (6.1)"
import io.izzel.taboolib.gradle.*

taboolib {
    description {
        contributors {
            name("Black")
            // ...
        }
        dependencies {
            name("Adyeshach")
        }
    }
    env {
        // ...
        install(NMS_UTIL, UI)
        install(EXPANSION_COMMAND_HELPER, EXPANSION_JAVASCRIPT)
        install(BUKKIT_ALL)
    }
    version {
        taboolib = "6.1.1-beta17"
    }
    relocate("ink.ptms.um", "ink.ptms.chemdah.um")
}
```

See the [6.1 Gradle reference](/en/6.1/plugin/configuration/settings/) and the [module catalog](/en/plugin/modules/).

## Update platform annotations

Replace the array syntax with separate arguments to `@PlatformSide`.

Before:

```kotlin
@PlatformSide({Platform.BUKKIT, Platform.BUNGEE})
```

After:

```kotlin
@PlatformSide(Platform.BUKKIT, Platform.BUNGEE)
```

## Publish an API artifact for dependent plugins

Release JARs built with 6.1 download modules at runtime. For developers who compile against your plugin, publish a separate API artifact using `taboolibBuildApi`.

```bash
./gradlew taboolibBuildApi
```

Add `-PDeleteCode` to strip implementation code and reduce artifact size.

```bash
./gradlew taboolibBuildApi -PDeleteCode
```
