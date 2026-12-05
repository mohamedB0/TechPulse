import { CalendarClock, LayoutGrid, List, X } from "lucide-react";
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
  from: string;
  to: string;
  onDateRangeChange: (from: string, to: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

function toLocalDateTimeInput(isoOrEmpty: string): string {
  if (!isoOrEmpty) return "";
  const date = new Date(isoOrEmpty);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

function fromLocalDateTimeInput(localValue: string): string {
  if (!localValue) return "";
  const date = new Date(localValue);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

export function NewsFilters({
  sort,
  onSortChange,
  source,
  onSourceChange,
  sources,
  language,
  onLanguageChange,
  from,
  to,
  onDateRangeChange,
  viewMode,
  onViewModeChange,
}: NewsFiltersProps) {
  const applyPresetHours = (hours: number) => {
    const now = new Date();
    const start = new Date(now.getTime() - hours * 60 * 60 * 1000);
    onDateRangeChange(start.toISOString(), now.toISOString());
  };

  const hasDateRange = Boolean(from || to);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by source"
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
            className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-1.5 text-xs font-medium text-[var(--tp-text)] outline-none focus:border-[var(--tp-accent)]"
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
            className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-1.5 text-xs font-medium text-[var(--tp-text)] outline-none focus:border-[var(--tp-accent)]"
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
            className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-1.5 text-xs font-medium text-[var(--tp-text)] outline-none focus:border-[var(--tp-accent)]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        <div className="flex items-center rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
            className={`rounded-sm p-1.5 transition ${
              viewMode === "grid"
                ? "bg-[var(--tp-accent)] text-white"
                : "text-[var(--tp-text-muted)] hover:text-[var(--tp-text)]"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            aria-label="List view"
            className={`rounded-sm p-1.5 transition ${
              viewMode === "list"
                ? "bg-[var(--tp-accent)] text-white"
                : "text-[var(--tp-text-muted)] hover:text-[var(--tp-text)]"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-y border-[var(--tp-border)] py-2.5">
        <span className="font-mono-meta inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--tp-text-muted)]">
          <CalendarClock className="h-3.5 w-3.5 text-[var(--tp-accent)]" />
          Timeframe
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onDateRangeChange("", "")}
            className={`font-mono-meta rounded px-2 py-1 text-[11px] transition ${
              !hasDateRange
                ? "bg-[var(--tp-accent-soft)] font-semibold text-[var(--tp-accent)]"
                : "text-[var(--tp-text-muted)] hover:text-[var(--tp-text)]"
            }`}
          >
            Any
          </button>
          <button
            type="button"
            onClick={() => applyPresetHours(24)}
            className="font-mono-meta rounded px-2 py-1 text-[11px] text-[var(--tp-text-muted)] transition hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
          >
            24h
          </button>
          <button
            type="button"
            onClick={() => applyPresetHours(24 * 7)}
            className="font-mono-meta rounded px-2 py-1 text-[11px] text-[var(--tp-text-muted)] transition hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
          >
            7d
          </button>
          <button
            type="button"
            onClick={() => applyPresetHours(24 * 30)}
            className="font-mono-meta rounded px-2 py-1 text-[11px] text-[var(--tp-text-muted)] transition hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
          >
            30d
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <label className="font-mono-meta flex items-center gap-1.5 text-[11px] text-[var(--tp-text-muted)]">
            <span>From</span>
            <input
              type="datetime-local"
              aria-label="From date and time"
              value={toLocalDateTimeInput(from)}
              onChange={(e) => onDateRangeChange(fromLocalDateTimeInput(e.target.value), to)}
              className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-2 py-1 text-xs text-[var(--tp-text)] outline-none focus:border-[var(--tp-accent)]"
            />
          </label>
          <label className="font-mono-meta flex items-center gap-1.5 text-[11px] text-[var(--tp-text-muted)]">
            <span>To</span>
            <input
              type="datetime-local"
              aria-label="To date and time"
              value={toLocalDateTimeInput(to)}
              onChange={(e) => onDateRangeChange(from, fromLocalDateTimeInput(e.target.value))}
              className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-2 py-1 text-xs text-[var(--tp-text)] outline-none focus:border-[var(--tp-accent)]"
            />
          </label>
          {hasDateRange ? (
            <button
              type="button"
              onClick={() => onDateRangeChange("", "")}
              aria-label="Clear timeframe"
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
