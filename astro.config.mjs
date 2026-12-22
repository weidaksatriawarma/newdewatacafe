// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

// https://astro.build/config
// SITE_URL is the real public origin (set at deploy). TODO [TBD]: dewatacafe.com is not bought yet; never hardcode it here.
export default defineConfig({
  site: process.env.SITE_URL ?? "http://localhost:4321",
  // CSS goes inside each page: no render-blocking request before the first paint.
  build: { inlineStylesheets: "always" },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react(), sitemap({ filter: (page) => !page.includes("/review-qr") && !page.includes("/dinner-jimbaran"), i18n: { defaultLocale: "id", locales: { id: "id-ID", en: "en-US", zh: "zh-Hans", ru: "ru", ko: "ko", fr: "fr", ja: "ja", hi: "hi" } } })],
  i18n: {
    locales: ["id", "en", "zh", "ru", "ko", "fr", "ja", "hi"],
    defaultLocale: "id",
    routing: { prefixDefaultLocale: false },
  },
})
