import { useQuery } from "@tanstack/react-query";
import { fetchArticleById, fetchNews, fetchSources } from "../services/newsService";
import type { NewsQueryOptions } from "../utils/articleUtils";

export function useNewsQuery(options: NewsQueryOptions) {
  return useQuery({
    queryKey: ["news", options],
    queryFn: () => fetchNews(options),
  });
}

export function useArticleQuery(id: string | undefined) {
  return useQuery({
    queryKey: ["article", id],
    queryFn: () => (id ? fetchArticleById(id) : Promise.resolve(null)),
    enabled: Boolean(id),
  });
}

export function useSourcesQuery() {
  return useQuery({
    queryKey: ["sources"],
    queryFn: fetchSources,
    staleTime: Infinity,
  });
}
