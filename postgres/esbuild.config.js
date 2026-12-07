
import { build } from "esbuild";
import { execSync } from "node:child_process";
import process from "node:process";

// 1. TypeScript check
try {
  execSync("tsc --noEmit", { stdio: "inherit" });
} catch {
  console.error("TypeScript type-checking failed.");
  process.exit(1);
}

// 2. Build
try {
  await build({
    entryPoints: ["./src/index.ts"],
    outfile: "dist/index.js",

    alias: {
      "@src": "./src"
    },

    platform: "node",
    target: "node20",
    format: "esm",

    bundle: true,

    // Keep all npm packages external
    packages: "external",

    // Debugging: disable minification initially
    minify: false,
    treeShaking: true,

    sourcemap: true,
    legalComments: "eof",
    splitting: false,
    //charset: "utf8",

    define: {
      "process.env.NODE_ENV": '"production"'
    },

    banner: {
      js: `
        import { fileURLToPath } from "node:url";
        import { dirname } from "node:path";

        const __filename = fileURLToPath(import.meta.url);
        const __dirname = dirname(__filename);
      `
    },

    logLevel: "info",
    metafile: true
  });

  console.log("Build successful");
} catch (err) {
  console.error("Build failed:", err);
  process.exit(1);
}
