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
    packages: "external",
    minify: false,
    treeShaking: true,
    sourcemap: true,
    legalComments: "eof",
    splitting: false,
    charset: "utf8",
    define: {
      "process.env.NODE_ENV": '"production"',
      "__filename": "__filename",
      "__dirname": "__dirname"
    },
    inject: ["./esbuild-shims.js"],
    logLevel: "info",
    metafile: true
  });

  console.log("Build successful");
  
} catch (err) {

  console.error("Build failed:", err);
  process.exit(1);

}
