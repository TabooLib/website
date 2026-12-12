import { renderLandingHero, type LandingHero } from "@docs-sdk-dev/site/landing"
import "@docs-sdk-dev/site/landing.css"
import "./_landing.css"

export function Landing(props: { hero: LandingHero }) {
  return (
    <div class="taboolib-landing" data-docs-islands-landing="">
      {/* The landing actions already target a specific locale. Keep the SDK
          from rewriting those URLs using the reader's language preference. */}
      <div
        class="landing-hero-slot"
        data-docs-language-menu=""
        innerHTML={renderLandingHero(props.hero)}
      />
    </div>
  )
}
