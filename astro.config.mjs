// @ts-check
import { defineConfig, fontProviders } from "astro/config"
import { satteri } from "@astrojs/markdown-satteri"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

// Used by the sitemap, the RSS feed and the canonical / Open Graph URLs.
const SITE_URL = "https://thfoxy.github.io"

export default defineConfig({
  site: SITE_URL,

  integrations: [sitemap()],

  // Prefetches internal links on hover/viewport entry for near-instant navigation.
  prefetch: true,

  markdown: {
    // Footnote labels, read by screen readers. shortcut: one language for every
    // article, set them per language when English articles arrive.
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: "Notes de bas de page",
            backLabel: "Retour à l’appel de note {reference}",
          },
        },
      },
    }),
    shikiConfig: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
      // Colors are applied in src/styles/global.css, from the .dark class.
      defaultColor: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // Astro's built-in Fonts API: self-hosts and optimizes these at build time
  // (no Google-hosted requests, no extra npm packages, automatic preloading).
  // Each cssVariable below is consumed in src/styles/global.css inside the
  // Tailwind @theme block (--font-display, --font-body, --font-mono).
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--ff-body",
      weights: ["400", "500", "600"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--ff-mono",
      weights: ["400", "700"],
      subsets: ["latin"],
    },
  ],
})
