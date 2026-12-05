import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Article } from "../../types/article";

interface BookmarkState {
  bookmarks: Article[];
  addBookmark: (article: Article) => void;
  removeBookmark: (id: string) => void;
  toggleBookmark: (article: Article) => void;
  isBookmarked: (id: string) => boolean;
  clearBookmarks: () => void;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (article) => {
        const exists = get().bookmarks.some((b) => b.id === article.id);
        if (!exists) {
          set({ bookmarks: [article, ...get().bookmarks] });
        }
      },
      removeBookmark: (id) => {
        set({ bookmarks: get().bookmarks.filter((b) => b.id !== id) });
      },
      toggleBookmark: (article) => {
        if (get().isBookmarked(article.id)) {
          get().removeBookmark(article.id);
        } else {
          get().addBookmark(article);
        }
      },
      isBookmarked: (id) => get().bookmarks.some((b) => b.id === id),
      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: "techpulse-bookmarks",
    }
  )
);
