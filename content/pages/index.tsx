import type { LandingHero } from "@docs-sdk-dev/site/landing"
import { Landing } from "./_landing"

const landing = {
  title: "TabooLib",
  description: ["Minecraft 服务端", "跨平台插件框架"],
  logo: { src: "/img/taboolib.png" },
  previews: {
    desktop: {
      src: "/landing/docs-desktop-light.webp",
      darkSrc: "/landing/docs-desktop-dark.webp",
      alt: "TabooLib 开发文档的桌面版，显示导航和创建插件的步骤",
    },
    mobile: {
      src: "/landing/docs-mobile-light.webp",
      darkSrc: "/landing/docs-mobile-dark.webp",
      alt: "TabooLib 开发文档的手机版",
    },
  },
  actions: [
    { label: "阅读文档", href: "/get-started/", icon: "arrow" },
    { label: "GitHub", href: "https://github.com/TabooLib/TabooLib", icon: "github" },
  ],
} satisfies LandingHero

const description = "基于 Kotlin 的 Minecraft 服务端跨平台插件开发框架。"

export const meta = {
  title: landing.title,
  description,
  scope: "site",
  id: "landing",
  dimensions: { locale: "zh-CN" },
  navigation: { hidden: true },
}

export const layout = false
export const projection = {
  markdown: [
    description,
    ...landing.actions.map(({ label, href }) => `- [${label}](${href})`),
  ].join("\n\n"),
}

export default function Home() {
  return <Landing hero={landing} />
}
