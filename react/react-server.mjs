
import express from "express";
import helmet from "helmet";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import cors from "cors";

const app = express();
const dist = path.resolve("dist");
const reactIndexPath = path.join(dist, "index.html");


app.use((req, res, next) => {
    res.locals.nonce = crypto.randomBytes(32).toString("base64");
    next();
  },
  cors({
      origin: `http://localhost:5173`, // Allow frontend origin
      credentials: true
  }),
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          (_req, res) => `'nonce-${res.locals.nonce}'`,
          "'strict-dynamic'",
        ],
        scriptSrcAttr: ["'none'"],
        objectSrc: ["'none'"],
        baseUri: ["'none'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        // styleSrc: [
        //   "'self'",
        //   (_req, res) => `'nonce-${res.locals.nonce}'`,
        // ],
        imgSrc: [
          "'self'", 
          "data:",
          "http://localhost:3000",
          "http://127.0.0.1:3000",
        ],
        fontSrc: [ 
          "'self'", 
          "data:",
          "http://localhost:3000",
          "http://127.0.0.1:3000"],
        connectSrc: ["'self'", "http://localhost:3000", "ws://localhost:3000", "ws://localhost:8080"], 
      },
    },
  }),
  express.static(dist, {
    cacheControl: false,
    index: [reactIndexPath],
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader("X-Content-Type-Options", "nosniff");
      }
    },
  })
);


// allow new nonce for each page load
app.get("/{*path}", async (req, res, next) => {
  try {
    const nonce = res.locals.nonce;
    const template = await fs.readFile(reactIndexPath, "utf8");
    const html = template.replaceAll("my_csp_nonce", nonce);

    res.setHeader("Cache-Control", "no-store");
    res.type("html").send(html);
  } catch (error) {
    next(error);
  }
});

app.listen(5173, () => {
  console.log(`Serveur lancé sur http://localhost:5173`);
});
