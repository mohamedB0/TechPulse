import { formatFullDate, formatRelativeDate } from "../../utils/formatDate";

interface ArticleMetaProps {
  publishedAt: string;
  language?: string;
}

export function ArticleMeta({ publishedAt, language }: ArticleMetaProps) {
  return (
    <div className="font-mono-meta flex items-center gap-2.5 text-[11px] text-[var(--tp-text-muted)]">
      <time dateTime={publishedAt} title={formatFullDate(publishedAt)}>
        {formatRelativeDate(publishedAt)}
      </time>
      {language ? (
        <>
          <span className="opacity-40">·</span>
          <span className="uppercase">{language}</span>
        </>
      ) : null}
    </div>
  );
}
