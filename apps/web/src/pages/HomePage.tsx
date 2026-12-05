import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { CategoryTabs } from "../components/filters/CategoryTabs";
import { ArticleGrid } from "../components/news/ArticleGrid";
import { FeaturedArticle } from "../components/news/FeaturedArticle";
import { useNewsQuery } from "../hooks/useNewsQuery";
import type { ArticleCategory } from "../types/article";
import { TRENDING_TOPICS } from "../utils/constants";

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | "all">("all");

  const { data, isLoading, isError, refetch } = useNewsQuery({
    category: selectedCategory,
    sort: "newest",
    page: 1,
    limit: 10,
  });

  const featured =
    selectedCategory === "all" && data?.items.length
      ? data.items.find((item) => Boolean(item.imageUrl)) ?? data.items[0]
      : undefined;
  const gridArticles = featured
    ? data?.items.filter((item) => item.id !== featured.id) ?? []
    : data?.items ?? [];

  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--tp-text-muted)]">
            {todayLabel} · Global Edition
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold tracking-tight text-[var(--tp-text)] sm:text-4xl">
            Today in Technology
          </h1>
        </div>
        <Link
          to="/explore"
          className="font-mono-meta inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[var(--tp-accent)] hover:underline"
        >
          Full Archive
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No stories found"
          description="Try selecting another category or check back later for new updates."
        />
      ) : (
        <>
          {featured ? <FeaturedArticle article={featured} /> : null}

          <section className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--tp-border)] pb-4">
            <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--tp-text-muted)]">
              Topics
            </span>
            {TRENDING_TOPICS.map((topic) => (
              <Link
                key={topic}
                to={`/search?q=${encodeURIComponent(topic)}`}
                className="font-mono-meta text-xs text-[var(--tp-text)] underline-offset-4 transition hover:text-[var(--tp-accent)] hover:underline"
              >
                #{topic}
              </Link>
            ))}
          </section>

          <section className="space-y-6">
            <div className="flex flex-col gap-4 border-b border-[var(--tp-border)] pb-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--tp-text)]">
                Latest Dispatches
              </h2>
              <CategoryTabs selected={selectedCategory} onChange={setSelectedCategory} />
            </div>

            {gridArticles.length > 0 ? (
              <ArticleGrid articles={gridArticles} />
            ) : (
              <EmptyState
                title="No additional stories"
                description="Switch categories or explore the full archive."
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}
