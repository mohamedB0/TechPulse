import type { ArticleCategory } from "../../types/article";
import { CATEGORIES } from "../../utils/constants";

interface CategoryTabsProps {
  selected: ArticleCategory | "all";
  onChange: (category: ArticleCategory | "all") => void;
}

export function CategoryTabs({ selected, onChange }: CategoryTabsProps) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      <button
        type="button"
        onClick={() => onChange("all")}
        className={`font-mono-meta shrink-0 rounded px-2.5 py-1 text-[11px] uppercase tracking-wider transition ${
          selected === "all"
            ? "bg-[var(--tp-accent)] font-semibold text-white"
            : "text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
        }`}
      >
        All
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category.slug}
          type="button"
          onClick={() => onChange(category.slug)}
          className={`font-mono-meta shrink-0 rounded px-2.5 py-1 text-[11px] uppercase tracking-wider transition ${
            selected === category.slug
              ? "bg-[var(--tp-accent)] font-semibold text-white"
              : "text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
