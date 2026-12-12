import { defineTheme, type ThemeRegionProps } from "@docs-sdk-dev/solid/theme"
import { defaultVersion, versions } from "./versions"
import "./chrome.css"

const pickerOptions = { presentation: "picker", unavailable: "disable" } as const

const editionPickers =
  (placement: "header" | "drawer") =>
  ({ dimensionControls, labels, locale }: ThemeRegionProps) => {
    const version = dimensionControls?.(placement, "version", pickerOptions)
    const hasVersionPicker = Array.isArray(version) ? version.some(Boolean) : Boolean(version)
    const english = locale === "en"
    const shared = english ? "Shared" : "通用"
    const versionLabel = labels?.editionVersion ?? (english ? "Version" : "版本")

    return [
      dimensionControls?.(placement, "locale", pickerOptions),
      hasVersionPicker ? (
        version
      ) : (
        <div data-docs-switcher="version" data-docs-kind="edition">
          <details
            data-docs-header-menu={placement === "drawer" ? "drawer" : ""}
            data-docs-reading-choice="version"
            data-docs-edition-picker
          >
            <summary class="docs-header-menu-trigger" aria-label={versionLabel}>
              <span class="islands-dimension-label" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 3 3 8l9 5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
                </svg>
                {versionLabel}
              </span>
              {shared}
            </summary>
            <nav
              class="docs-header-menu-panel docs-control-menu docs-control-menu--dimension"
              aria-label={versionLabel}
            >
              <span data-docs-disabled-choice="shared" aria-current="true" aria-disabled="true">
                {shared}
              </span>
              {versions.map((value) => (
                <a
                  class="docs-header-menu-link"
                  data-docs-choice={value}
                  data-via="entry"
                  href={`${english ? "/en" : ""}${value === defaultVersion ? "" : "/" + value}/plugin/configuration/settings/`}
                >
                  {value}
                </a>
              ))}
            </nav>
          </details>
        </div>
      ),
    ]
  }

export default defineTheme({
  slots: {
    "header.dimensions": editionPickers("header"),
    "navigation.drawer": editionPickers("drawer"),
    "navigation.filters": null,
    "brand.before": ({ locale, siteTitle }) => (
      <a
        class="brand taboolib-brand"
        data-docs-language-menu=""
        href={locale === "en" ? "/en/" : "/"}
      >
        {siteTitle}
      </a>
    ),
  },
})
