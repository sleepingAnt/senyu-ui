import { build } from "esbuild";
await build({
  entryPoints: ["src/index.js"],
  bundle: true,
  format: "iife",
  outfile: "nature.js",
  target: ["es2022"],
  banner: {
    js: "/*! Senyu UI | MIT | Generated from src/ by npm run build */",
  },
});
await build({
  entryPoints: ["site/index.js"],
  bundle: true,
  format: "iife",
  outfile: "gallery.js",
  target: ["es2022"],
});
