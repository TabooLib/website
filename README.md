# TabooLib 官网与开发文档

本站使用 Docs SDK Site。首页位于 `content/pages/index.tsx`，文档入口位于 `content/pages/get-started.md` 和 `content/pages/@locale=en/get-started.md`。页面路径由文件名和目录推导，页头栏目和各栏目的侧栏在 `content/navigation/products.navigation.json` 中编排。

## 本地开发

需要 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
```

`npm run check` 校验文档，`npm run typecheck` 检查 TypeScript，`npm run build` 生成可静态部署的 `dist/site/`。

## 维护文档

简体中文内容继承 `content/pages/_meta.json` 的 `locale` 维度。Gradle 项目配置在 `content/pages/plugin/configuration/@version=…/settings.md` 下维护。各版保留相同的文档 ID 和基础路由，由 Docs SDK 生成版本切换、链接和 Markdown 产物。无版本前缀的配置 URL 指向 6.3。

英文版放在对应中文内容旁的 `@locale=en` 目录中，保留相同的文档 ID。英文版次默认跟踪中文来源。运行 `npx docs derivations --context '{"locale":"en"}'` 可查看译文是否需要复核。

查阅某版的来源、身份和导航时可运行 `npx docs explain /6.2/plugin/configuration/settings/`。调整版次或路径后，用 `npm run check` 和 `npm run build` 检查整站。
