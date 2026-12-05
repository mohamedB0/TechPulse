import { Bookmark } from "lucide-react";
import { useBookmarkStore } from "../../features/bookmarks/bookmarkStore";
import type { Article } from "../../types/article";

interface BookmarkButtonProps {
  article: Article;
  showLabel?: boolean;
}

export function BookmarkButton({ article, showLabel = false }: BookmarkButtonProps) {
  const isBookmarked = useBookmarkStore((state) => state.isBookmarked(article.id));
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(article);
      }}
      aria-label={isBookmarked ? "Remove bookmark" : "Save article"}
      aria-pressed={isBookmarked}
      className={`font-mono-meta inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] uppercase tracking-wider transition ${
        isBookmarked
          ? "bg-[var(--tp-accent-soft)] text-[var(--tp-accent)]"
          : "text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
      }`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />
      {showLabel ? <span>{isBookmarked ? "Saved" : "Save"}</span> : null}
    </button>
  );
}
