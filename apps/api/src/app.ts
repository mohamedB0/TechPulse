import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import { newsRouter } from "./modules/news/news.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIST_DIR = path.resolve(__dirname, "../../web/dist");
const WEB_INDEX_HTML = path.join(WEB_DIST_DIR, "index.html");

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.CORS_ORIGIN,
    })
  );
  app.use(express.json());
  app.use("/api", rateLimiter());

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "techpulse-api",
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api", newsRouter);

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  if (fs.existsSync(WEB_INDEX_HTML)) {
    app.use(express.static(WEB_DIST_DIR));
    app.get("*", (_req, res) => {
      res.sendFile(WEB_INDEX_HTML);
    });
  } else {
    app.use((_req, res) => {
      res.status(404).json({ error: "Endpoint not found" });
    });
  }

  app.use(errorHandler);

  return app;
}
