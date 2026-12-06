// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { DISCORD_CLIENT_ID, SITE_URL } from "./src/config.ts";

if (!DISCORD_CLIENT_ID) {
	console.warn("⚠️  DISCORD_CLIENT_ID is empty in src/config.ts: the invite links won't work.");
}

export default defineConfig({
	site: SITE_URL,
	trailingSlash: "always",
	// Only the pages: not the icons, the share images nor the favicon.
	integrations: [sitemap({ filter: (page) => page.endsWith("/") })],
	vite: {
		plugins: [tailwindcss()],
	},
});
