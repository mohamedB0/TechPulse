import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { ArticleGrid } from "../components/news/ArticleGrid";
import { useBookmarkStore } from "../features/bookmarks/bookmarkStore";
import { usePreferenceStore } from "../features/preferences/preferenceStore";

export function BookmarksPage() {
  const bookmarks = useBookmarkStore((state) => state.bookmarks);
  const clearBookmarks = useBookmarkStore((state) => state.clearBookmarks);
  const viewMode = usePreferenceStore((state) => state.viewMode);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Saved Bookmarks
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Articles saved locally in your browser for quick access.
          </p>
        </div>

        {bookmarks.length > 0 ? (
          <button
            type="button"
            onClick={clearBookmarks}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear all
          </button>
        ) : null}
      </div>

      {bookmarks.length === 0 ? (
        <EmptyState
          title="No saved articles yet"
          description="Click the bookmark icon on any story to save it here for later reading."
          action={
            <Link
              to="/explore"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Browse stories
            </Link>
          }
        />
      ) : (
        <ArticleGrid articles={bookmarks} viewMode={viewMode} />
      )}
    </div>
  );
}
