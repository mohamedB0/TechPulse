import type { Article } from "../modules/news/news.types.js";

export interface NewsProvider {
  readonly name: string;
  fetchLatest(): Promise<Article[]>;
}
