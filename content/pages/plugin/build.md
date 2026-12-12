---
order: 3
description: 使用项目的 Gradle Wrapper 构建可分发的插件 JAR 或 API 版本。
---

# 构建与发行

完成 [Gradle 项目配置](/plugin/configuration/settings/) 后，在项目根目录用项目自带的 Gradle Wrapper 运行构建任务。以下命令适用于 macOS 和 Linux。Windows 使用 `gradlew.bat` 执行相同任务。

## 发行版本

运行 `build` 生成可分发的插件 JAR。

```bash
./gradlew build
```

官方 TabooLib SDK 示例将插件 JAR 输出到项目根目录的 `dist/`。如果使用的是其他模板或修改过输出目录，请查看项目的 Gradle 配置。

## 开发版本

如果其他插件需要引用你的插件 API，可从 TabooLib 6.1 起生成 API 版本。

```bash
./gradlew taboolibBuildApi
```

可加上 `-PDeleteCode` 移除逻辑代码，减小 API 产物体积。

```bash
./gradlew taboolibBuildApi -PDeleteCode
```
