import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { ArticleImage } from "../components/news/ArticleImage";
import { ArticleMeta } from "../components/news/ArticleMeta";
import { BookmarkButton } from "../components/news/BookmarkButton";
import { SourceBadge } from "../components/news/SourceBadge";
import { useArticleQuery } from "../hooks/useNewsQuery";

export function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const { data: article, isLoading, isError, refetch } = useArticleQuery(id);

  if (isLoading) {
    return (
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="h-6 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-72 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-8 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState onRetry={() => refetch()} />;
  }

  if (!article) {
    return (
      <EmptyState
        title="Article not found"
        description="This story may have expired or the link is invalid."
        action={
          <Link
            to="/"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Back to Home
          </Link>
        }
      />
    );
  }

  return (
    <article className="space-y-6">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to stories
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="h-64 w-full sm:h-80">
          <ArticleImage
            src={article.imageUrl}
            alt={article.title}
            sourceName={article.sourceName}
            category={article.category}
            className="h-full w-full"
          />
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SourceBadge sourceName={article.sourceName} category={article.category} />
            <BookmarkButton article={article} showLabel />
          </div>

          <h1 className="text-2xl font-bold leading-tight text-slate-900 dark:text-white sm:text-3xl">
            {article.title}
          </h1>

          <ArticleMeta publishedAt={article.publishedAt} language={article.language} />

          {article.description ? (
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {article.description}
            </p>
          ) : null}

          {article.tags && article.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/search?q=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Globe className="h-4 w-4" />
              Publisher: {article.sourceName}
            </a>

            <a
              href={article.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Read full story on {article.sourceName}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
