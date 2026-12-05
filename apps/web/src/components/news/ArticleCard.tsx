import { Link } from "react-router-dom";
import type { Article } from "../../types/article";
import { ArticleImage } from "./ArticleImage";
import { ArticleMeta } from "./ArticleMeta";
import { BookmarkButton } from "./BookmarkButton";
import { SourceBadge } from "./SourceBadge";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex flex-col border-b border-[var(--tp-border)] pb-5">
      {article.imageUrl ? (
        <Link
          to={`/article/${article.id}`}
          className="mb-3.5 block aspect-[16/10] overflow-hidden rounded-sm bg-[var(--tp-surface)]"
        >
          <ArticleImage
            src={article.imageUrl}
            alt={article.title}
            sourceName={article.sourceName}
            category={article.category}
            className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      ) : (
        <div className="mb-3.5 h-px w-12 bg-[var(--tp-accent)]" />
      )}

      <div className="mb-2 flex items-center justify-between gap-2">
        <SourceBadge sourceName={article.sourceName} category={article.category} />
        <BookmarkButton article={article} />
      </div>

      <Link to={`/article/${article.id}`} className="block flex-1">
        <h3 className="font-editorial line-clamp-2 text-[1.2rem] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--tp-text)] decoration-[var(--tp-accent)] decoration-1 underline-offset-4 group-hover:underline">
          {article.title}
        </h3>
        {article.description ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--tp-text-muted)]">
            {article.description}
          </p>
        ) : null}
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <ArticleMeta publishedAt={article.publishedAt} language={article.language} />
        <a
          href={article.articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--tp-text-muted)] transition hover:text-[var(--tp-accent)]"
        >
          Source ↗
        </a>
      </div>
    </article>
  );
}
