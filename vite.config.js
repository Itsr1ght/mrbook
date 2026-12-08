import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [preact()],
  base: command === "build" ? "/static/build/" : "/",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    cors: {
      origin: ["http://127.0.0.1:8000", "http://localhost:8000"],
    },
  },
  build: {
    outDir: resolve(projectRoot, "static/build"),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(projectRoot, "static/js/main.jsx"),
      output: {
        entryFileNames: "app.js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
}));
