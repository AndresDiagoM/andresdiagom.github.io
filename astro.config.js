import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

import robotsTxt from "astro-robots-txt";

// https://astro.build/config
export default defineConfig({
  // base: "andresdiagom.github.io",
  integrations: [tailwind(), robotsTxt()],
  site: "https://andresdiagom.github.io/",
  // outDir: "./docs",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
