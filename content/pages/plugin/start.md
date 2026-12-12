---
order: 1
---

# 创建 & 发行

先[准备开发环境](/preparing/)，再选择单模块或多模块 SDK 示例创建项目。

## 创建

### 从 TabooLib-SDK 开始

[[仓库地址]](https://github.com/taboolib/taboolib-sdk)

```bash
git clone --depth=1 https://github.com/taboolib/taboolib-sdk MyProject
```

```bash
Cloning into 'MyProject'...
remote: Enumerating objects: 25, done.
remote: Counting objects: 100% (25/25), done.
remote: Compressing objects: 100% (13/13), done.
remote: Total 25 (delta 0), reused 17 (delta 0), pack-reused 0
Receiving objects: 100% (25/25), 57.78 KiB | 365.00 KiB/s, done.
```

### 从 TabooLib-SDK (多模块) 开始

[[仓库地址]](https://github.com/taboolib/taboolib-multi-module-sdk)

```bash
git clone --depth=1 https://github.com/taboolib/taboolib-multi-module-sdk MyProject
```

> [!CAUTION]
>
> 使用 TabooLib SDK 创建项目时，需要手动更新 TabooLib 版本。
>

创建项目后，按项目使用的 TabooLib 版本核对 [Gradle 项目配置](/plugin/configuration/settings/)。

## 构建

完成 Gradle 配置后，进入[构建与发行](/plugin/build/)。

### 发行版本

[构建可分发的插件 JAR](/plugin/build/#发行版本)。

### 开发版本

[生成供其他插件依赖的 API 版本](/plugin/build/#开发版本)。
