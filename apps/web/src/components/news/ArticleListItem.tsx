import { Link } from "react-router-dom";
import type { Article } from "../../types/article";
import { ArticleImage } from "./ArticleImage";
import { ArticleMeta } from "./ArticleMeta";
import { BookmarkButton } from "./BookmarkButton";
import { SourceBadge } from "./SourceBadge";

interface ArticleListItemProps {
  article: Article;
}

export function ArticleListItem({ article }: ArticleListItemProps) {
  return (
    <article className="group flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 sm:flex-row">
      <Link
        to={`/article/${article.id}`}
        className="h-40 w-full shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-48"
      >
        <ArticleImage
          src={article.imageUrl}
          alt={article.title}
          sourceName={article.sourceName}
          category={article.category}
          className="h-full w-full transition duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <SourceBadge sourceName={article.sourceName} category={article.category} />
            <BookmarkButton article={article} />
          </div>
          <Link to={`/article/${article.id}`}>
            <h3 className="text-base font-semibold leading-snug text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {article.title}
            </h3>
            {article.description ? (
              <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                {article.description}
              </p>
            ) : null}
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <ArticleMeta publishedAt={article.publishedAt} language={article.language} />
          <a
            href={article.articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Read original ↗
          </a>
        </div>
      </div>
    </article>
  );
}
