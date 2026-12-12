import { defineConfig } from "@docs-sdk-dev/site/config"
import { defaultVersion, versions } from "./site/versions"

export default defineConfig({
  dimensions: {
    locale: {
      kind: "edition",
      role: "locale",
      values: ["zh-CN", "en"],
      default: "zh-CN",
      derivation: { from: "zh-CN", track: "authored" },
    },
    version: {
      kind: "edition",
      values: versions,
      default: defaultVersion,
    },
  },
  editions: { defaultLocale: "zh-CN", locales: ["zh-CN", "en"], defaultVersion },
  urls: { editions: "values", omitDefaults: true },
  redirects: [
    { from: "/docs/", to: "/get-started/" },
    { from: "/en/docs/", to: "/en/get-started/" },
    { from: "/repo_migration/", to: "/repo-migration/" },
    { from: "/plugin/configuration/settings-6-0/", to: "/6.0/plugin/configuration/settings/" },
    { from: "/plugin/configuration/settings-6-1/", to: "/6.1/plugin/configuration/settings/" },
    { from: "/plugin/configuration/settings-6-2/", to: "/6.2/plugin/configuration/settings/" },
  ],
  site: {
    title: "TabooLib",
    url: "https://tabooproject.org",
    searchCode: "include",
    githubUrl: "https://github.com/TabooLib/TabooLib",
    editUrl: "https://github.com/TabooLib/website/edit/main/{path}",
    theme: {
      navigationPreset: "products",
      tokens: {
        colors: {
          canvas: { light: "#ffffff", dark: "#151515" },
          surface: { light: "#eaeaea", dark: "#303030" },
          elevated: { light: "#f5f5f5", dark: "#202020" },
          text: { light: "#202020", dark: "#f4f4f4" },
          muted: { light: "#535353", dark: "#bfbfbf" },
          border: { light: "#dbdbdb", dark: "#404040" },
          control: { light: "#707070", dark: "#a5a5a5" },
          accent: { light: "#2563eb", dark: "#3b82f6" },
          onAccent: { light: "#ffffff", dark: "#151515" },
          focus: { light: "#2563eb", dark: "#3b82f6" },
          info: { light: "#2563eb", dark: "#60a5fa" },
        },
      },
    },
  },
})
