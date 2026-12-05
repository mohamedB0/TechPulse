import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ArticleCategory, ViewMode } from "../../types/article";

interface PreferenceState {
  preferredCategories: ArticleCategory[];
  preferredLanguage: string;
  viewMode: ViewMode;
  togglePreferredCategory: (category: ArticleCategory) => void;
  setPreferredLanguage: (language: string) => void;
  setViewMode: (viewMode: ViewMode) => void;
  resetPreferences: () => void;
}

const DEFAULT_CATEGORIES: ArticleCategory[] = ["ai", "software", "cybersecurity"];

export const usePreferenceStore = create<PreferenceState>()(
  persist(
    (set, get) => ({
      preferredCategories: DEFAULT_CATEGORIES,
      preferredLanguage: "all",
      viewMode: "grid",
      togglePreferredCategory: (category) => {
        const current = get().preferredCategories;
        const exists = current.includes(category);
        set({
          preferredCategories: exists
            ? current.filter((c) => c !== category)
            : [...current, category],
        });
      },
      setPreferredLanguage: (preferredLanguage) => set({ preferredLanguage }),
      setViewMode: (viewMode) => set({ viewMode }),
      resetPreferences: () =>
        set({
          preferredCategories: DEFAULT_CATEGORIES,
          preferredLanguage: "all",
          viewMode: "grid",
        }),
    }),
    {
      name: "techpulse-preferences",
    }
  )
);
