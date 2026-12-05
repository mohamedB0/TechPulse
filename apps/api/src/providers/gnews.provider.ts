import {
  createStableArticleId,
  deduplicateArticles,
  inferCategory,
} from "../modules/news/news.mapper.js";
import type { Article } from "../modules/news/news.types.js";
import type { NewsProvider } from "./newsProvider.interface.js";

interface GNewsApiResponse {
  articles?: Array<{
    title: string;
    description: string | null;
    url: string;
    image: string | null;
    publishedAt: string;
    source: {
      name: string;
      url: string;
    };
  }>;
}

export class GNewsProvider implements NewsProvider {
  readonly name = "gnews";
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchLatest(): Promise<Article[]> {
    const url = new URL("https://gnews.io/api/v4/top-headlines");
    url.searchParams.set("category", "technology");
    url.searchParams.set("lang", "en");
    url.searchParams.set("max", "25");
    url.searchParams.set("apikey", this.apiKey);

    const response = await fetch(url.toString(), {
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`GNews API responded with ${response.status}`);
    }

    const data = (await response.json()) as GNewsApiResponse;
    const mapped: Article[] = (data.articles ?? []).map((item) => ({
      id: createStableArticleId(item.url),
      title: item.title,
      description: item.description ?? null,
      imageUrl: item.image ?? null,
      sourceName: item.source.name,
      sourceUrl: item.source.url,
      articleUrl: item.url,
      publishedAt: item.publishedAt,
      category: inferCategory(`${item.title} ${item.description ?? ""}`, "other"),
      language: "en",
    }));

    return deduplicateArticles(mapped);
  }
}
