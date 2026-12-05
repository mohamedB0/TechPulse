import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--tp-border)] bg-[var(--tp-bg)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--tp-text-muted)] sm:flex-row sm:px-6">
        <p>
          <span className="font-editorial font-semibold text-[var(--tp-text)]">TechPulse</span> —
          Global Technology News Aggregator. Stories link directly to original publishers.
        </p>
        <div className="font-mono-meta flex items-center gap-5 text-[11px] uppercase tracking-wider">
          <Link to="/explore" className="hover:text-[var(--tp-text)]">
            Explore
          </Link>
          <Link to="/bookmarks" className="hover:text-[var(--tp-text)]">
            Bookmarks
          </Link>
          <Link to="/settings" className="hover:text-[var(--tp-text)]">
            Settings
          </Link>
          <Link to="/about" className="hover:text-[var(--tp-text)]">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
