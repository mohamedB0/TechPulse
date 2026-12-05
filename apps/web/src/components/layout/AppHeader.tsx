import { useState } from "react";
import { Bookmark, Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useBookmarkStore } from "../../features/bookmarks/bookmarkStore";
import { useThemeStore } from "../../features/theme/themeStore";

interface AppHeaderProps {
  onToggleMobileNav: () => void;
  isMobileNavOpen: boolean;
}

export function AppHeader({ onToggleMobileNav, isMobileNavOpen }: AppHeaderProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const bookmarkCount = useBookmarkStore((state) => state.bookmarks.length);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/search");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tp-border)] bg-[var(--tp-bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileNav}
            aria-label="Toggle navigation"
            className="rounded p-2 text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface)] hover:text-[var(--tp-text)] lg:hidden"
          >
            {isMobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link to="/" className="flex items-baseline gap-2.5">
            <span className="font-editorial text-2xl font-bold tracking-tight text-[var(--tp-text)]">
              TechPulse
            </span>
            <span className="font-mono-meta hidden text-[10px] uppercase tracking-[0.18em] text-[var(--tp-accent)] sm:inline">
              Wire
            </span>
          </Link>
        </div>

        <form onSubmit={handleSearchSubmit} className="hidden max-w-sm flex-1 md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tp-text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search headlines, tags, sources..."
              className="w-full rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] py-1.5 pl-8 pr-3 text-sm text-[var(--tp-text)] placeholder-[var(--tp-text-muted)] outline-none transition focus:border-[var(--tp-accent)]"
            />
          </div>
        </form>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            aria-label="Search"
            className="rounded p-2 text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface)] md:hidden"
          >
            <Search className="h-4 w-4" />
          </Link>

          <Link
            to="/bookmarks"
            className="font-mono-meta inline-flex items-center gap-1.5 rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] px-2.5 py-1.5 text-[11px] uppercase tracking-wider text-[var(--tp-text)] transition hover:border-[var(--tp-accent)]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[var(--tp-accent)]" />
            <span className="hidden sm:inline">Saved</span>
            {bookmarkCount > 0 ? (
              <span className="ml-0.5 text-[var(--tp-accent)]">({bookmarkCount})</span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] p-1.5 text-[var(--tp-text-muted)] transition hover:border-[var(--tp-accent)] hover:text-[var(--tp-text)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
