import { env } from "../../config/env.js";
import { GNewsProvider } from "../../providers/gnews.provider.js";
import { NewsApiProvider } from "../../providers/newsapi.provider.js";
import type { NewsProvider } from "../../providers/newsProvider.interface.js";
import { RssNewsProvider } from "../../providers/rss.provider.js";
import { logger } from "../../utils/logger.js";
import type { NewsQueryInput } from "./news.schema.js";
import type { Article, PaginatedArticlesResponse } from "./news.types.js";

interface CacheEntry {
  articles: Article[];
  provider: string;
  expiresAt: number;
}

class NewsService {
  private cache: CacheEntry | null = null;
  private inflight: Promise<CacheEntry> | null = null;

  private selectProvider(): NewsProvider {
    if (env.NEWS_PROVIDER === "gnews" && env.GNEWS_API_KEY) {
      return new GNewsProvider(env.GNEWS_API_KEY);
    }
    if (env.NEWS_PROVIDER === "newsapi" && env.NEWSAPI_KEY) {
      return new NewsApiProvider(env.NEWSAPI_KEY);
    }
    if (env.NEWS_PROVIDER === "auto") {
      if (env.GNEWS_API_KEY) return new GNewsProvider(env.GNEWS_API_KEY);
      if (env.NEWSAPI_KEY) return new NewsApiProvider(env.NEWSAPI_KEY);
    }
    return new RssNewsProvider();
  }

  private async getCachedArticles(): Promise<CacheEntry> {
    const now = Date.now();
    if (this.cache && now < this.cache.expiresAt) {
      return this.cache;
    }

    if (this.inflight) {
      return this.inflight;
    }

    this.inflight = (async () => {
      const provider = this.selectProvider();
      logger.info(`Fetching latest news from provider: ${provider.name}`);

      let articles = await provider.fetchLatest();
      let activeProviderName = provider.name;

      // Fallback to RSS if an API key provider returns empty
      if (articles.length === 0 && provider.name !== "rss") {
        logger.warn(`Provider ${provider.name} returned 0 articles; falling back to RSS`);
        const rss = new RssNewsProvider();
        articles = await rss.fetchLatest();
        activeProviderName = rss.name;
      }

      const entry: CacheEntry = {
        articles,
        provider: activeProviderName,
        expiresAt: Date.now() + env.NEWS_CACHE_TTL_SECONDS * 1000,
      };
      this.cache = entry;
      return entry;
    })();

    try {
      return await this.inflight;
    } finally {
      this.inflight = null;
    }
  }

  async queryNews(query: NewsQueryInput): Promise<PaginatedArticlesResponse> {
    const { articles, provider } = await this.getCachedArticles();
    const search = query.q.toLowerCase();

    const filtered = articles.filter((article) => {
      if (query.category !== "all" && article.category !== query.category) {
        return false;
      }
      if (query.source !== "all" && article.sourceName !== query.source) {
        return false;
      }
      if (query.language !== "all" && (article.language ?? "en") !== query.language) {
        return false;
      }
      if (search) {
        const inTitle = article.title.toLowerCase().includes(search);
        const inDesc = (article.description ?? "").toLowerCase().includes(search);
        const inSource = article.sourceName.toLowerCase().includes(search);
        const inTags = (article.tags ?? []).some((t) => t.toLowerCase().includes(search));
        if (!inTitle && !inDesc && !inSource && !inTags) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      const timeA = new Date(a.publishedAt).getTime();
      const timeB = new Date(b.publishedAt).getTime();
      return query.sort === "oldest" ? timeA - timeB : timeB - timeA;
    });

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / query.limit));
    const safePage = Math.min(query.page, totalPages);
    const start = (safePage - 1) * query.limit;
    const items = sorted.slice(start, start + query.limit);

    return {
      items,
      page: safePage,
      limit: query.limit,
      total,
      totalPages,
      hasMore: safePage < totalPages,
      provider,
    };
  }

  async getArticleById(id: string): Promise<Article | null> {
    const { articles } = await this.getCachedArticles();
    return articles.find((a) => a.id === id) ?? null;
  }

  async getSources(): Promise<string[]> {
    const { articles } = await this.getCachedArticles();
    return Array.from(new Set(articles.map((a) => a.sourceName))).sort((a, b) =>
      a.localeCompare(b)
    );
  }
}

export const newsService = new NewsService();
