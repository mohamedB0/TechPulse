import { z } from "zod";

export const newsQuerySchema = z.object({
  category: z
    .enum([
      "all",
      "ai",
      "hardware",
      "software",
      "cybersecurity",
      "startups",
      "gaming",
      "science",
      "other",
    ])
    .optional()
    .default("all"),
  q: z.string().trim().max(120).optional().default(""),
  source: z.string().trim().max(80).optional().default("all"),
  language: z.string().trim().max(10).optional().default("all"),
  sort: z.enum(["newest", "oldest"]).optional().default("newest"),
  page: z.coerce.number().int().min(1).max(100).optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(12),
});

export type NewsQueryInput = z.infer<typeof newsQuerySchema>;
