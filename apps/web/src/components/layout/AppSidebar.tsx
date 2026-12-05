import {
  Bookmark,
  Compass,
  Home,
  Info,
  Search,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { CATEGORIES } from "../../utils/constants";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/search", label: "Search", icon: Search },
  { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/about", label: "About", icon: Info },
];

export function AppSidebar() {
  return (
    <aside className="hidden w-52 shrink-0 lg:block">
      <div className="sticky top-24 space-y-7">
        <nav className="space-y-0.5">
          <p className="font-mono-meta mb-2.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--tp-text-muted)]">
            Sections
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded px-2.5 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[var(--tp-accent-soft)] text-[var(--tp-accent)]"
                    : "text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-0.5 border-t border-[var(--tp-border)] pt-5">
          <p className="font-mono-meta mb-2.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--tp-text-muted)]">
            Beats
          </p>
          {CATEGORIES.map((category) => (
            <NavLink
              key={category.slug}
              to={`/category/${category.slug}`}
              className={({ isActive }) =>
                `block rounded px-2.5 py-1.5 text-sm transition ${
                  isActive
                    ? "bg-[var(--tp-accent-soft)] font-medium text-[var(--tp-accent)]"
                    : "text-[var(--tp-text-muted)] hover:bg-[var(--tp-surface-hover)] hover:text-[var(--tp-text)]"
                }`
              }
            >
              <span className="truncate">{category.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
