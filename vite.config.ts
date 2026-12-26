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
      { path: "/websites-for-waterproofing-contractors" },
      { path: "/websites-for-remodelers" },
      { path: "/websites-for-landscapers" },
      { path: "/websites-for-locksmiths" },
      { path: "/websites-for-dentists" },
      { path: "/blog" },
      { path: "/blog/ai-receptionist-vs-answering-service" },
      { path: "/blog/does-a-plumber-need-a-website" },
      { path: "/blog/how-much-does-a-roofing-website-cost" },
      { path: "/blog/google-business-profile-checklist-for-contractors" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
