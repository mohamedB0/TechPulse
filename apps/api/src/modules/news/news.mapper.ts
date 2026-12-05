import crypto from "node:crypto";
import type { Article, ArticleCategory } from "./news.types.js";

export function createStableArticleId(articleUrl: string): string {
  return crypto.createHash("sha256").update(articleUrl).digest("hex").slice(0, 16);
}

const CATEGORY_KEYWORDS: Array<{ category: ArticleCategory; pattern: RegExp }> = [
  {
    category: "ai",
    pattern: /\b(ai|artificial intelligence|llm|gpt|model|neural|machine learning|openai|anthropic|gemini)\b/i,
  },
  {
    category: "cybersecurity",
    pattern: /\b(security|cyber|ransomware|vulnerability|cve|breach|malware|zero-day|phishing|tls|encryption)\b/i,
  },
  {
    category: "hardware",
    pattern: /\b(chip|cpu|gpu|nvidia|amd|intel|arm|risc-v|semiconductor|battery|laptop|silicon|apple silicon)\b/i,
  },
  {
    category: "software",
    pattern: /\b(linux|kernel|typescript|javascript|rust|python|open source|developer|programming|kubernetes|docker|git)\b/i,
  },
  {
    category: "startups",
    pattern: /\b(startup|funding|series [a-d]|venture|vc|acquisition|ipo|seed round|founder)\b/i,
  },
  {
    category: "gaming",
    pattern: /\b(game|gaming|steam|playstation|xbox|nintendo|gpu|webgpu|handheld|vr|unreal)\b/i,
  },
  {
    category: "science",
    pattern: /\b(space|nasa|spacex|quantum|fusion|robotics|rocket|physics|telescope|orbit)\b/i,
  },
];

export function inferCategory(text: string, fallback: ArticleCategory = "other"): ArticleCategory {
  for (const rule of CATEGORY_KEYWORDS) {
    if (rule.pattern.test(text)) {
      return rule.category;
    }
  }
  return fallback;
}

export function stripHtml(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return null;
  return cleaned.length > 260 ? `${cleaned.slice(0, 257)}...` : cleaned;
}

export function deduplicateArticles(articles: Article[]): Article[] {
  const seen = new Set<string>();
  const unique: Article[] = [];
  for (const article of articles) {
    const key = article.articleUrl.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(article);
    }
  }
  return unique;
}
