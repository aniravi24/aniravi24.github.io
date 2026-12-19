import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { readingTime } from "./src/lib/reading-time.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://aniravi.com",
  integrations: [sitemap()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  markdown: {
    processor: satteri({ mdastPlugins: [readingTime] }),
    shikiConfig: { theme: "github-dark" },
  },
});
