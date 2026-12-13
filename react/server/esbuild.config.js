import { build } from "esbuild";
import process from "node:process";

try {
  await build({
    entryPoints: ["./react-server.mjs"],
    outfile: "dist/react-server.mjs",
    platform: "node",
    target: "node20",
    format: "esm",
    bundle: true,
    packages: "external",
    minify: true,
    treeShaking: true,
    sourcemap: true,
    legalComments: "eof",
    splitting: false,
    charset: "utf8",
    define: {
      "process.env.NODE_ENV": '"production"'
    },
    logLevel: "info",
    metafile: true
  });

  console.info("Build successful");

} catch (err) {
  console.error("Build failed:", err);
  process.exit(1);
}
