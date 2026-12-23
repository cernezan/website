import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
import tailwind from "@astrojs/tailwind";

// https://astro.build/config

import AstroPWA from "@vite-pwa/astro";

// Redirects and feeds, kept out of the sitemap and so out of IndexNow.
const notPages = ["fast-slow", "feed", "rss", "rss.xml"].map((path) => `https://cernezan.com/${path}/`);

// https://astro.build/config
export default defineConfig({
    site: "https://cernezan.com",
    integrations: [mdx(), sitemap({ filter: (page) => !notPages.includes(page) }), tailwind(), AstroPWA()],
    markdown: {
        drafts: false,
    },
    hydrateURLs: true,
});
