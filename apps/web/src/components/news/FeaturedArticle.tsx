import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Article } from "../../types/article";
import { ArticleImage } from "./ArticleImage";
import { ArticleMeta } from "./ArticleMeta";
import { BookmarkButton } from "./BookmarkButton";
import { SourceBadge } from "./SourceBadge";

interface FeaturedArticleProps {
  article: Article;
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <section className="border-b border-t border-[var(--tp-border)] py-6">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <Link
          to={`/article/${article.id}`}
          className="group block aspect-[16/10] overflow-hidden rounded-sm bg-[var(--tp-surface)] lg:col-span-7"
        >
          <ArticleImage
            src={article.imageUrl}
            alt={article.title}
            sourceName={article.sourceName}
            category={article.category}
            className="h-full w-full transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono-meta inline-block h-1.5 w-1.5 rounded-full bg-[var(--tp-accent)]" />
                <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-widest text-[var(--tp-accent)]">
                  Lead Dispatch
                </span>
              </div>
              <BookmarkButton article={article} showLabel />
            </div>

            <SourceBadge sourceName={article.sourceName} category={article.category} />

            <Link to={`/article/${article.id}`} className="group mt-2.5 block">
              <h2 className="font-editorial text-2xl font-semibold leading-[1.14] tracking-[-0.015em] text-[var(--tp-text)] decoration-[var(--tp-accent)] decoration-1 underline-offset-4 group-hover:underline sm:text-[2rem]">
                {article.title}
              </h2>
            </Link>

            {article.description ? (
              <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--tp-text-muted)]">
                {article.description}
              </p>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--tp-border)] pt-4">
            <ArticleMeta publishedAt={article.publishedAt} language={article.language} />
            <div className="flex items-center gap-3">
              <Link
                to={`/article/${article.id}`}
                className="font-mono-meta text-xs uppercase tracking-wider text-[var(--tp-text-muted)] transition hover:text-[var(--tp-text)]"
              >
                Summary
              </Link>
              <a
                href={article.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[var(--tp-accent)] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              >
                Read original
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
