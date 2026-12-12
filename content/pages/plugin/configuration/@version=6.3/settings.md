---
order: 1
description: 配置 TabooLib 6.3 项目的 Gradle 插件、模块和构建产物。
---

# Gradle 项目配置（6.3）

用 [TabooLib SDK 示例项目](https://github.com/TabooLib/taboolib-sdk/tree/0840f898a45345e5d0efd45121da7f70e61456ce) 创建一个 Gradle 项目，然后按插件的用途配置模块。已有 6.2 项目可先读 [6.2 → 6.3 升级指南](/migration/migration-6-2-to-6-3/)。

## 基本信息

在 `settings.gradle.kts` 里设置 `rootProject.name`，在 `gradle.properties` 里设置项目的 `group` 和 `version`。为每个插件使用独立的 Java 包名。

## 项目信息

在 `build.gradle.kts` 里应用 `io.izzel.taboolib`，再用 `taboolib.version` 指定框架版本。Gradle 插件和 TabooLib 框架分别发布，有各自的版本号。以下是示例项目中与版本和模块相关的配置摘录。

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

在 `env` 中填写项目实际使用的 [模块](/plugin/modules/)。涉及 NMS、数据包或映射时，先检查升级指南中的兼容性说明。

## 构建与发行

[下一步：构建与发行](/plugin/build/)

- [TabooLib 框架发行版本](https://github.com/TabooLib/taboolib/releases)
- [TabooLib Gradle 插件发行版本](https://github.com/TabooLib/taboolib-gradle-plugin/releases)
