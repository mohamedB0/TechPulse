import {
  createStableArticleId,
  deduplicateArticles,
  inferCategory,
} from "../modules/news/news.mapper.js";
import type { Article } from "../modules/news/news.types.js";
import type { NewsProvider, ProviderFetchOptions } from "./newsProvider.interface.js";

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

function toGNewsIso(dateStr: string): string {
  // GNews expects YYYY-MM-DDTHH:MM:SSZ without milliseconds
  return new Date(dateStr).toISOString().replace(/\.\d{3}Z$/, "Z");
}

export class GNewsProvider implements NewsProvider {
  readonly name = "gnews";
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchLatest(options?: ProviderFetchOptions): Promise<Article[]> {
    const hasDateRange = Boolean(options?.from || options?.to);
    const endpoint = hasDateRange
      ? "https://gnews.io/api/v4/search"
      : "https://gnews.io/api/v4/top-headlines";

    const url = new URL(endpoint);
    if (hasDateRange) {
      url.searchParams.set("q", options?.q?.trim() || "technology");
      if (options?.from) url.searchParams.set("from", toGNewsIso(options.from));
      if (options?.to) url.searchParams.set("to", toGNewsIso(options.to));
    } else {
      url.searchParams.set("category", "technology");
    }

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
