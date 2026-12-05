import { LayoutGrid, List } from "lucide-react";
import type { SortOrder, ViewMode } from "../../types/article";
import { LANGUAGES } from "../../utils/constants";

interface NewsFiltersProps {
  sort: SortOrder;
  onSortChange: (sort: SortOrder) => void;
  source: string;
  onSourceChange: (source: string) => void;
  sources: string[];
  language: string;
  onLanguageChange: (language: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function NewsFilters({
  sort,
  onSortChange,
  source,
  onSourceChange,
  sources,
  language,
  onLanguageChange,
  viewMode,
  onViewModeChange,
}: NewsFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Filter by source"
          value={source}
          onChange={(e) => onSourceChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="all">All Sources</option>
          {sources.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by language"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort order"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onViewModeChange("grid")}
          aria-label="Grid view"
          className={`rounded-md p-1.5 transition ${
            viewMode === "grid"
              ? "bg-blue-600 text-white"
              : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange("list")}
          aria-label="List view"
          className={`rounded-md p-1.5 transition ${
            viewMode === "list"
              ? "bg-blue-600 text-white"
              : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          }`}
        >
          <List className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
