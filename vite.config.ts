// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind, tsconfig paths,
// the "@" alias and more. Do not add those plugins manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: { base: "/" },
  // Fully static deployment. Let TanStack emit its native dist/server/server.js entry
  // so the prerender step can load it directly.
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    // Static HTML for every route so Netlify (static hosting) serves crawlable markup.
    pages: [
      { path: "/" },
      { path: "/privacy" },
      { path: "/websites-for-plumbers" },
      { path: "/websites-for-electricians" },
      { path: "/websites-for-roofers" },
      { path: "/websites-for-locksmiths" },
      { path: "/websites-for-garden-designers" },
      { path: "/websites-for-dentists" },
      { path: "/websites-for-builders" },
      { path: "/blog" },
      { path: "/blog/does-a-plumber-need-a-website" },
      { path: "/blog/how-much-does-a-roofer-website-cost-uk" },
      { path: "/blog/google-business-profile-checklist-for-tradespeople" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
