// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// URL canonique du site en production. Sert au sitemap, au robots.txt,
// aux balises canonical et à l'Open Graph.
const SITE_URL = "https://www.balanca-jerome.fr";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // On exclut les pages techniques du sitemap au besoin.
      i18n: undefined,
      changefreq: "monthly",
      priority: 0.7,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
