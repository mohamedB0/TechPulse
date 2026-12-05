import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),
  NEWS_PROVIDER: z.enum(["rss", "gnews", "newsapi", "auto"]).default("auto"),
  GNEWS_API_KEY: z.string().optional().default(""),
  NEWSAPI_KEY: z.string().optional().default(""),
  NEWS_CACHE_TTL_SECONDS: z.coerce.number().int().min(30).max(86400).default(600),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
