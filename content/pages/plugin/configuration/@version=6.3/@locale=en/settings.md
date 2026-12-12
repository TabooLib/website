---
order: 1
description: Configure the Gradle plugin, framework version, and modules for a TabooLib 6.3 project.
---

# Gradle project configuration (6.3)

Start with the [TabooLib SDK sample project](https://github.com/TabooLib/taboolib-sdk/tree/0840f898a45345e5d0efd45121da7f70e61456ce) and select modules based on what your plugin does. If your project uses 6.2, read the [6.2 to 6.3 migration guide](/en/migration/migration-6-2-to-6-3/).

## Project name, group, and version

Set `rootProject.name` in `settings.gradle.kts`, and set your project's `group` and `version` in `gradle.properties`. Use a distinct Java package name for each plugin.

## Gradle plugin and modules

Apply `io.izzel.taboolib` in `build.gradle.kts` and choose the framework version in `taboolib.version`. The Gradle plugin and the framework are released separately and have their own version numbers. This excerpt shows the version and module settings from the sample project.

```kotlin title="build.gradle.kts"
import io.izzel.taboolib.gradle.*

plugins {
    id("io.izzel.taboolib") version "2.0.31"
}

taboolib {
    env {
        install(Basic, Bukkit, BukkitUtil)
    }
    version { taboolib = "6.3.0-a1d3953" }
}
```

Specify the [modules](/en/plugin/modules/) your project uses in `env`. If your project uses NMS, packets, or mappings, check the migration guide for compatibility details.

## Build and distribute

[Next: Build and distribute](/en/plugin/build/)

- [TabooLib framework releases](https://github.com/TabooLib/taboolib/releases)
- [Gradle plugin releases](https://github.com/TabooLib/taboolib-gradle-plugin/releases)
