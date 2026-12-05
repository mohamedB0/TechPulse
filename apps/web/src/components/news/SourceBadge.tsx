import type { ArticleCategory } from "../../types/article";
import { CATEGORY_LABELS } from "../../utils/constants";

interface SourceBadgeProps {
  sourceName: string;
  category?: ArticleCategory;
}

export function SourceBadge({ sourceName, category }: SourceBadgeProps) {
  return (
    <div className="font-mono-meta flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-wider">
      <span className="font-semibold text-[var(--tp-accent)]">{sourceName}</span>
      {category ? (
        <>
          <span className="text-[var(--tp-text-muted)] opacity-50">/</span>
          <span className="text-[var(--tp-text-muted)]">{CATEGORY_LABELS[category]}</span>
        </>
      ) : null}
    </div>
  );
}
