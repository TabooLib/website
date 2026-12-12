---
order: 1
description: 从零创建 TabooLib 插件，查找可用模块，或升级已有项目。
---

# 快速开始

TabooLib 是基于 Kotlin 的 Minecraft 服务端插件开发框架，支持 Bukkit、BungeeCord 和 Velocity 等平台。

## 创建第一个插件

> [!STEPS]
>
> 1. [准备开发环境](/preparing/)，安装 JDK、Git 和开发工具。
> 2. [创建项目](/plugin/start/#创建)，选择单模块或多模块 SDK 示例。
> 3. [配置 Gradle](/plugin/configuration/settings/)，根据项目使用的 TabooLib 版本设置插件和模块。
> 4. [构建与发行](/plugin/build/)，构建可分发的插件 JAR，或为其他插件生成 API 版本。

## 查找模块

在[模块列表](/plugin/modules/)查看每个模块提供的能力。配置 Gradle 时，可以据此选择要安装的模块。模块用法也可查阅[枫溪的 TabooLib 使用手册](https://taboolib.feishu.cn/wiki/Lzf8wFEsfiHclskCuGkctoUNn9b)。

## 升级现有项目

按项目当前版本逐步升级：[6.0 → 6.1](/migration/migration-6-0-to-6-1/)、[6.1 → 6.2](/migration/migration-6-1-to-6-2/)或 [6.2 → 6.3](/migration/migration-6-2-to-6-3/)。

## 版本信息

通用指南以 6.2 为基础。打开 [Gradle 项目配置](/plugin/configuration/settings/)，使用「版本」下拉切换 6.0、6.1、6.2 或 6.3。TabooLib 框架和 Gradle 插件独立发行，各有自己的版本号。

[TabooLib 发行版本](https://github.com/TabooLib/taboolib/releases/latest) · [Gradle 插件发行版本](https://github.com/TabooLib/taboolib-gradle-plugin/releases/latest)

## 开发约定 [#请先看看]

- [编码习惯](/plugin/rule/code/)
- [代码规范](/contributing/codestyle/)
- [认识「盘古之白」](https://indigovoid.github.io/2020/03/17/写作习惯1/)
