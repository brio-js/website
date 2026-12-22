import { defineConfig } from "vite";
import { resolve } from "node:path";

// Two pages: the landing page and the 404 page. The engine is bundled separately into public/engine/
// (scripts/build-engine.mjs) and loaded at runtime through an import map, by the hero scene and the code sample.
export default defineConfig({
    appType: "mpa",
    build: {
        target: "es2022",
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
                notfound: resolve(__dirname, "404.html"),
            },
        },
    },
    server: { port: 5173 },
});
