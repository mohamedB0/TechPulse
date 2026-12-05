import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import { newsRouter } from "./modules/news/news.routes.js";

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

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  app.use(errorHandler);

  return app;
}
