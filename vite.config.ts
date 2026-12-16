import { defineConfig, type Plugin } from "vite";
import { page } from "./src/render.ts";

// The words are written into the HTML at build time, so the page reads fine before any script runs.
const words = (): Plugin => ({
  name: "words",
  transformIndexHtml: { order: "pre", handler: (html) => html.replace("<!--page-->", page()) },
});

export default defineConfig({ plugins: [words()], build: { chunkSizeWarningLimit: 700 } });
