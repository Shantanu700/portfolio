import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://shantanu-gupta.tech/",
  server: {
    host: true,
    port: 5000,
    allowedHosts: ["81e6-59-145-191-138.ngrok-free.app", "localhost"],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), sitemap()],
});
