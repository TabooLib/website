---
description: 在创建 TabooLib 插件项目前准备 JDK、Git 和开发工具。
---

# 准备开发环境

1. [安装 JDK](/preparing/jdk/)。使用与项目 Gradle Wrapper 兼容的 JDK 运行 Gradle。项目的 Java 或 Kotlin 编译目标可能与运行 Gradle 的 JDK 不同。
2. [安装 Git](/preparing/git/)。创建项目时会用它克隆官方示例仓库。
3. [安装 IDE](/preparing/ide/)或[配置 VS Code](/preparing/vsc/)。克隆项目后，从项目根目录导入 Gradle 项目。

如果项目包含 `gradlew` 和 `gradlew.bat`，构建时优先使用项目自带的 Gradle Wrapper。需要独立安装时再看[安装 Gradle](/preparing/gradle/)。

[下一步：创建项目](/plugin/start/)
