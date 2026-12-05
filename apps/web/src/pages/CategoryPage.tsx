import { Link, useParams } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { ArticleGrid } from "../components/news/ArticleGrid";
import { usePreferenceStore } from "../features/preferences/preferenceStore";
import { useNewsQuery } from "../hooks/useNewsQuery";
import type { ArticleCategory } from "../types/article";
import { CATEGORIES } from "../utils/constants";

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const viewMode = usePreferenceStore((state) => state.viewMode);

  const categoryMeta = CATEGORIES.find((c) => c.slug === slug);
  const { data, isLoading, isError, refetch } = useNewsQuery({
    category: (slug as ArticleCategory) || "all",
    sort: "newest",
    limit: 20,
  });

  if (!categoryMeta) {
    return (
      <EmptyState
        title="Unknown category"
        description="The requested technology category does not exist."
        action={
          <Link
            to="/explore"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Browse all categories
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Category
        </span>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
          {categoryMeta.label}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          {categoryMeta.description}
        </p>
      </div>

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title={`No ${categoryMeta.label} stories yet`}
          description="Check back soon or explore other technology categories."
        />
      ) : (
        <ArticleGrid articles={data.items} viewMode={viewMode} />
      )}
    </div>
  );
}
