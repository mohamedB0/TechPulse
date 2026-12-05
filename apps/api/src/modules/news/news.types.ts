export type ArticleCategory =
  | "ai"
  | "hardware"
  | "software"
  | "cybersecurity"
  | "startups"
  | "gaming"
  | "science"
  | "other";

export interface Article {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  sourceName: string;
  sourceUrl: string;
  articleUrl: string;
  publishedAt: string;
  category: ArticleCategory;
  language?: string;
  country?: string;
  tags?: string[];
}

export type SortOrder = "newest" | "oldest";

export interface PaginatedArticlesResponse {
  items: Article[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
  provider: string;
}
