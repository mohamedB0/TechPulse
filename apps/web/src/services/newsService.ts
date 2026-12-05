import { MOCK_ARTICLES } from "../data/mockArticles";
import type { Article } from "../types/article";
import {
  filterAndSortArticles,
  type NewsQueryOptions,
  type PaginatedArticles,
} from "../utils/articleUtils";
import { apiGet } from "./apiClient";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export async function fetchNews(options: NewsQueryOptions = {}): Promise<PaginatedArticles> {
  if (USE_MOCK) {
    return filterAndSortArticles(MOCK_ARTICLES, options);
  }

  return apiGet<PaginatedArticles>("/news", {
    category: options.category,
    q: options.search,
    source: options.source,
    language: options.language,
    from: options.from,
    to: options.to,
    sort: options.sort,
    page: options.page,
    limit: options.limit,
  });
}

export async function fetchArticleById(id: string): Promise<Article | null> {
  if (USE_MOCK) {
    return MOCK_ARTICLES.find((article) => article.id === id) ?? null;
  }

  return apiGet<Article>(`/news/${encodeURIComponent(id)}`);
}

export async function fetchSources(): Promise<string[]> {
  if (USE_MOCK) {
    const unique = new Set(MOCK_ARTICLES.map((article) => article.sourceName));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }

  const response = await apiGet<{ sources: string[] }>("/sources");
  return response.sources;
}
