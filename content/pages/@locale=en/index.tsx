import type { LandingHero } from "@docs-sdk-dev/site/landing"
import { Landing } from "../_landing"

const landing = {
  title: "TabooLib",
  description: ["Build cross-platform", "Minecraft server plugins"],
  logo: { src: "/img/taboolib.png" },
  previews: {
    desktop: {
      src: "/landing/en-docs-desktop-light.webp",
      darkSrc: "/landing/en-docs-desktop-dark.webp",
      alt: "TabooLib documentation on a desktop screen",
    },
    mobile: {
      src: "/landing/en-docs-mobile-light.webp",
      darkSrc: "/landing/en-docs-mobile-dark.webp",
      alt: "TabooLib documentation on a mobile screen",
    },
  },
  actions: [
    { label: "Read the docs", href: "/en/get-started/", icon: "arrow" },
    { label: "GitHub", href: "https://github.com/TabooLib/TabooLib", icon: "github" },
  ],
} satisfies LandingHero

const description = "A Kotlin framework for building plugins across Minecraft server platforms."

export const meta = {
  title: landing.title,
  description,
  scope: "site",
  id: "landing",
  dimensions: { locale: "en" },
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
