import { useSearchParams } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { Pagination } from "../components/common/Pagination";
import { CategoryTabs } from "../components/filters/CategoryTabs";
import { NewsFilters } from "../components/filters/NewsFilters";
import { ArticleGrid } from "../components/news/ArticleGrid";
import { usePreferenceStore } from "../features/preferences/preferenceStore";
import { useNewsQuery, useSourcesQuery } from "../hooks/useNewsQuery";
import type { ArticleCategory, SortOrder } from "../types/article";

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const viewMode = usePreferenceStore((state) => state.viewMode);
  const setViewMode = usePreferenceStore((state) => state.setViewMode);

  const category = (searchParams.get("category") as ArticleCategory | "all") || "all";
  const source = searchParams.get("source") || "all";
  const language = searchParams.get("language") || "all";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const sort = (searchParams.get("sort") as SortOrder) || "newest";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));

  const { data: sources = [] } = useSourcesQuery();
  const { data, isLoading, isError, refetch } = useNewsQuery({
    category,
    source,
    language,
    from: from || undefined,
    to: to || undefined,
    sort,
    page,
    limit: 9,
  });

  const updateDateRange = (nextFrom: string, nextTo: string) => {
    const next = new URLSearchParams(searchParams);
    if (nextFrom) next.set("from", nextFrom);
    else next.delete("from");
    if (nextTo) next.set("to", nextTo);
    else next.delete("to");
    next.delete("page");
    setSearchParams(next);
  };

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === "all" || value === "" || (key === "page" && value === "1")) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== "page") {
      next.delete("page");
    }
    setSearchParams(next);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Explore News
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Filter stories by category, publisher, language, and date.
        </p>
      </div>

      <CategoryTabs selected={category} onChange={(val) => updateParam("category", val)} />

      <NewsFilters
        sort={sort}
        onSortChange={(val) => updateParam("sort", val)}
        source={source}
        onSourceChange={(val) => updateParam("source", val)}
        sources={sources}
        language={language}
        onLanguageChange={(val) => updateParam("language", val)}
        from={from}
        to={to}
        onDateRangeChange={updateDateRange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No matching articles"
          description="Try clearing one of your active filters to see more technology news."
          action={
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing {data.items.length} of {data.total} stories
          </p>
          <ArticleGrid articles={data.items} viewMode={viewMode} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPageChange={(nextPage) => updateParam("page", String(nextPage))}
          />
        </>
      )}
    </div>
  );
}
