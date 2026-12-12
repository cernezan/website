import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
import tailwind from "@astrojs/tailwind";

// https://astro.build/config

import AstroPWA from "@vite-pwa/astro";

// https://astro.build/config
export default defineConfig({
    site: "https://cernezan.com",
    integrations: [mdx(), sitemap({ filter: (page) => page !== "https://cernezan.com/fast-slow/" }), tailwind(), AstroPWA()],
    markdown: {
        drafts: false,
    },
    hydrateURLs: true,
});
