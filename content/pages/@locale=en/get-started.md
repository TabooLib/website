---
order: 1
description: Create and build your first TabooLib plugin for a Minecraft server.
---

# Getting started

TabooLib is a Kotlin framework for building plugins across Minecraft server platforms such as Bukkit, BungeeCord, and Velocity.

## Create your first plugin

> [!STEPS]
>
> 1. [Prepare your environment](/en/preparing/). Install a JDK, Git, and an editor.
> 2. [Create a project](/en/plugin/start/#create-a-project). Choose a single-module or multi-module SDK template.
> 3. [Configure Gradle](/en/plugin/configuration/settings/). Set the TabooLib 6.3 version and select modules.
> 4. [Build and distribute](/en/plugin/build/). Produce a plugin JAR or an API build.

## Find modules

Use the [module catalog](/en/plugin/modules/) to choose platform modules and features. For build-time and runtime dependencies, see [Server dependencies](/en/plugin/dependencies/server/) and [Third-party libraries](/en/plugin/dependencies/library/).

## Upgrade an existing project

Follow the guide for your current version: [6.0 → 6.1](/en/migration/migration-6-0-to-6-1/), [6.1 → 6.2](/en/migration/migration-6-1-to-6-2/), or [6.2 → 6.3](/en/migration/migration-6-2-to-6-3/).

## Choose a Gradle configuration

Match the guide to the TabooLib version pinned by your project: [6.0](/en/6.0/plugin/configuration/settings/), [6.1](/en/6.1/plugin/configuration/settings/), [6.2](/en/6.2/plugin/configuration/settings/), or [6.3](/en/plugin/configuration/settings/). The framework and its Gradle plugin have separate release versions.

- [TabooLib framework releases](https://github.com/TabooLib/taboolib/releases)
- [Gradle plugin releases](https://github.com/TabooLib/taboolib-gradle-plugin/releases)

## Development conventions

Use the [plugin conventions](/en/plugin/rule/code/) when writing Kotlin code that accesses the server platform or exposes a public API. For contributions to TabooLib itself, follow the [code style](/en/contributing/codestyle/) and [local testing guide](/en/contributing/localtest/).
