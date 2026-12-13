
import express from "express";
import helmet from "helmet";
import crypto from "node:crypto";
import http from "node:http";
import { fileURLToPath } from "node:url";
import fs from "node:fs/promises";
import path from "node:path";
import cors from "cors";
import compression from "compression";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT || 5173);

const PUBLIC_DIR = path.resolve(__dirname, "../dist");
const INDEX_PATH = path.join(PUBLIC_DIR, "index.html");

// Validate build directory at startup.
await fs.access(INDEX_PATH);

// Reverse proxy configuration.
if (process.env.TRUST_PROXY === "true") {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");

// Nonce middleware.
app.use((req, res, next) => {
  res.locals.nonce = crypto.randomBytes(32).toString("base64");
  next();
});

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],

        scriptSrc: [
          (_req, res) => `'nonce-${res.locals.nonce}'`,
          "'strict-dynamic'"
        ],

        scriptSrcAttr: ["'none'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],

        imgSrc: [
          "'self'",
          "data:"
        ],

        fontSrc: [
          "'self'",
          "data:"
        ],

        connectSrc: [
          "'self'",
          "http://localhost:3000",
          "ws://localhost:3000",
          "ws://localhost:8080"
        ]
      }
    }
  })
);

app.use(compression());

app.use(
  cors({
    origin: `http://${HOST}:${PORT}`,
    credentials: true
  })
);


app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "react-frontend",
    uptime: process.uptime()
  });
});


// Static assets should be served directly, never through HTML fallback.
app.use(
  express.static(PUBLIC_DIR, {
    index: false,
    dotfiles: "deny",
    etag: true,

    setHeaders(res, filePath) {
      if (
        filePath.includes(`${path.sep}assets${path.sep}`)
      ) {
        res.setHeader(
          "Cache-Control",
          "public, max-age=31536000, immutable"
        );
      }
    }
  })
);


// Only browser navigation requests should receive index.html.
app.use(async (req, res, next) => {
  if (
    !["GET", "HEAD"].includes(req.method) ||
    !req.accepts("html") ||
    req.path.startsWith("/api/") ||
    req.path === "/health" ||
    req.path.startsWith("/assets/") ||
    path.extname(req.path)
  ) {
    return next();
  }

  try {
    const template = await fs.readFile(INDEX_PATH, "utf8");

    const htmlContent = template.replaceAll(
      "vite_csp_nonce",
      res.locals.nonce
    );

    res.setHeader("Cache-Control", "no-store");

    return res.status(200).type("html").send(htmlContent);

  } catch (err) {
    return next(err);
  }
});

// 404.
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found"
  });
});

// Error handler.
app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    error: "Internal Server Error"
  });
});

// HTTP server.
const server = http.createServer(app);

server.listen(PORT, HOST, () => {
  console.log(`React server listening on http://${HOST}:${PORT}`);

  if (process.send) {
    process.send("ready");
  }
});

// Graceful shutdown.
let shuttingDown = false;

function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`${signal}: shutting down gracefully`);

  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }

    process.exit(0);
  });

  setTimeout(() => {
    console.error("Graceful shutdown timeout");
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
