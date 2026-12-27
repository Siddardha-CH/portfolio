import { defineConfig, type Plugin } from "vite";
import { openSourcePage, page } from "./src/render.ts";

// The words are written into the HTML at build time, so the page reads fine before any script runs.
const words = (): Plugin => ({
  name: "words",
  transformIndexHtml: { order: "pre", handler: (html) => html.replace("<!--page-->", () => page()).replace("<!--open-source-->", () => openSourcePage()) },
});

export default defineConfig({ plugins: [words()], build: { rollupOptions: { input: ["index.html", "open-source/index.html"] }, chunkSizeWarningLimit: 700 } });
