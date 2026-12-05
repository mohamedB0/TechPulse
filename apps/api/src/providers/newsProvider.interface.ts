import type { Article } from "../modules/news/news.types.js";

export interface ProviderFetchOptions {
  from?: string;
  to?: string;
  q?: string;
}

export interface NewsProvider {
  readonly name: string;
  fetchLatest(options?: ProviderFetchOptions): Promise<Article[]>;
}
