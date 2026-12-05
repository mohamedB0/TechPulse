import {
  createStableArticleId,
  deduplicateArticles,
  inferCategory,
} from "../modules/news/news.mapper.js";
import type { Article } from "../modules/news/news.types.js";
import type { NewsProvider } from "./newsProvider.interface.js";

interface NewsApiResponse {
  articles?: Array<{
    title: string;
    description: string | null;
    url: string;
    urlToImage: string | null;
    publishedAt: string;
    source: {
      name: string;
    };
  }>;
}

export class NewsApiProvider implements NewsProvider {
  readonly name = "newsapi";
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchLatest(): Promise<Article[]> {
    const url = new URL("https://newsapi.org/v2/top-headlines");
    url.searchParams.set("category", "technology");
    url.searchParams.set("language", "en");
    url.searchParams.set("pageSize", "30");

    const response = await fetch(url.toString(), {
      headers: { "X-Api-Key": this.apiKey },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`NewsAPI responded with ${response.status}`);
    }

    const data = (await response.json()) as NewsApiResponse;
    const mapped: Article[] = (data.articles ?? [])
      .filter((item) => item.title && item.url && item.title !== "[Removed]")
      .map((item) => {
        let sourceUrl = "https://newsapi.org";
        try {
          sourceUrl = new URL(item.url).origin;
        } catch {
          // keep fallback origin
        }

        return {
          id: createStableArticleId(item.url),
          title: item.title,
          description: item.description ?? null,
          imageUrl: item.urlToImage ?? null,
          sourceName: item.source.name || "NewsAPI",
          sourceUrl,
          articleUrl: item.url,
          publishedAt: item.publishedAt,
          category: inferCategory(`${item.title} ${item.description ?? ""}`, "other"),
          language: "en",
        };
      });

    return deduplicateArticles(mapped);
  }
}
