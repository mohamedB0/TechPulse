import type { Article, ArticleCategory, SortOrder } from "../types/article";

export interface NewsQueryOptions {
  category?: ArticleCategory | "all";
  search?: string;
  source?: string;
  language?: string;
  from?: string;
  to?: string;
  sort?: SortOrder;
  page?: number;
  limit?: number;
}

export interface PaginatedArticles {
  items: Article[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export function filterAndSortArticles(
  articles: Article[],
  options: NewsQueryOptions = {}
): PaginatedArticles {
  const {
    category = "all",
    search = "",
    source = "all",
    language = "all",
    sort = "newest",
    page = 1,
    limit = 9,
  } = options;

  const normalizedSearch = search.trim().toLowerCase();

  const filtered = articles.filter((article) => {
    if (category !== "all" && article.category !== category) {
      return false;
    }
    if (source !== "all" && article.sourceName !== source) {
      return false;
    }
    if (language !== "all" && (article.language ?? "en") !== language) {
      return false;
    }
    if (normalizedSearch) {
      const inTitle = article.title.toLowerCase().includes(normalizedSearch);
      const inDesc = (article.description ?? "").toLowerCase().includes(normalizedSearch);
      const inSource = article.sourceName.toLowerCase().includes(normalizedSearch);
      const inTags = (article.tags ?? []).some((tag) =>
        tag.toLowerCase().includes(normalizedSearch)
      );
      if (!inTitle && !inDesc && !inSource && !inTags) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const timeA = new Date(a.publishedAt).getTime();
    const timeB = new Date(b.publishedAt).getTime();
    return sort === "oldest" ? timeA - timeB : timeB - timeA;
  });

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;
  const items = sorted.slice(start, start + limit);

  return {
    items,
    page: safePage,
    limit,
    total,
    totalPages,
    hasMore: safePage < totalPages,
  };
}
