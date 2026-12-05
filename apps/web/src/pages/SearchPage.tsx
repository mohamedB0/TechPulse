import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { NewsFilters } from "../components/filters/NewsFilters";
import { ArticleGrid } from "../components/news/ArticleGrid";
import { SearchBar } from "../components/search/SearchBar";
import { usePreferenceStore } from "../features/preferences/preferenceStore";
import { useDebounce } from "../hooks/useDebounce";
import { useNewsQuery, useSourcesQuery } from "../hooks/useNewsQuery";
import type { SortOrder } from "../types/article";

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [source, setSource] = useState("all");
  const [language, setLanguage] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<SortOrder>("newest");

  const viewMode = usePreferenceStore((state) => state.viewMode);
  const setViewMode = usePreferenceStore((state) => state.setViewMode);

  const debouncedQuery = useDebounce(query, 200);
  const { data: sources = [] } = useSourcesQuery();

  const { data, isLoading, isError, refetch } = useNewsQuery({
    search: debouncedQuery,
    source,
    language,
    from: from || undefined,
    to: to || undefined,
    sort,
    limit: 20,
  });

  const handleQueryChange = (nextValue: string) => {
    setQuery(nextValue);
    const next = new URLSearchParams(searchParams);
    if (nextValue.trim()) {
      next.set("q", nextValue);
    } else {
      next.delete("q");
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Search Articles
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Search across headlines, summaries, tags, and publishers.
        </p>
      </div>

      <SearchBar value={query} onChange={handleQueryChange} />

      <NewsFilters
        sort={sort}
        onSortChange={setSort}
        source={source}
        onSourceChange={setSource}
        sources={sources}
        language={language}
        onLanguageChange={setLanguage}
        from={from}
        to={to}
        onDateRangeChange={(nextFrom, nextTo) => {
          setFrom(nextFrom);
          setTo(nextTo);
        }}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No matching articles found"
          description={
            debouncedQuery
              ? `No results matched "${debouncedQuery}". Try a broader keyword or clear your filters.`
              : "Start typing a keyword to search technology stories."
          }
          action={
            query ? (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Clear search
              </button>
            ) : null
          }
        />
      ) : (
        <>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Found {data.total} {data.total === 1 ? "story" : "stories"}
            {debouncedQuery ? ` for "${debouncedQuery}"` : ""}
          </p>
          <ArticleGrid articles={data.items} viewMode={viewMode} />
        </>
      )}
    </div>
  );
}
