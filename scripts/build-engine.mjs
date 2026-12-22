// Bundles the installed engine into public/engine/, where the live scenes load it at runtime through an import map:
//   public/engine/brio.js       @brio-js/core as one ES module (the WebGL2 / Canvas2D backends stay as lazy chunks)
//   public/engine/version.json  its version and size, shown on the page
import { build } from "vite";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "engine");
const core = join(root, "node_modules", "@brio-js", "core");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

await build({
    configFile: false,
    logLevel: "warn",
    root,
    publicDir: false,
    build: {
        outDir: out,
        emptyOutDir: false,
        minify: true,
        target: "es2022",
        lib: { entry: join(core, "dist", "index.js"), formats: ["es"], fileName: () => "brio.js" },
        rollupOptions: { output: { chunkFileNames: "chunks/[name]-[hash].js" } },
    },
});

const { version } = JSON.parse(readFileSync(join(core, "package.json"), "utf8"));
const code = readdirSync(out, { recursive: true }).filter((path) => path.endsWith(".js"));
const gzip = code.reduce((sum, path) => sum + gzipSync(readFileSync(join(out, path))).length, 0);
const gzipKB = Math.round(gzip / 1024);
writeFileSync(join(out, "version.json"), JSON.stringify({ version, built: new Date().toISOString(), gzipKB }));
console.log(`engine ${version}: ${gzipKB} KB gzipped -> public/engine/`);
