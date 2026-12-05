import { Moon, RotateCcw, Sun } from "lucide-react";
import { usePreferenceStore } from "../features/preferences/preferenceStore";
import { useThemeStore } from "../features/theme/themeStore";
import { CATEGORIES, LANGUAGES } from "../utils/constants";

export function SettingsPage() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const preferredCategories = usePreferenceStore((state) => state.preferredCategories);
  const preferredLanguage = usePreferenceStore((state) => state.preferredLanguage);
  const viewMode = usePreferenceStore((state) => state.viewMode);
  const togglePreferredCategory = usePreferenceStore((state) => state.togglePreferredCategory);
  const setPreferredLanguage = usePreferenceStore((state) => state.setPreferredLanguage);
  const setViewMode = usePreferenceStore((state) => state.setViewMode);
  const resetPreferences = usePreferenceStore((state) => state.resetPreferences);

  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Settings & Preferences
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Preferences are persisted locally in your browser for the MVP.
          </p>
        </div>

        <button
          type="button"
          onClick={resetPreferences}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">Appearance</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Choose between the default dark editorial theme or light mode.
        </p>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
              theme === "dark"
                ? "border-blue-500 bg-blue-600/10 text-blue-600 dark:text-blue-400"
                : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <Moon className="h-4 w-4" />
            Dark Editorial
          </button>
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
              theme === "light"
                ? "border-blue-500 bg-blue-600/10 text-blue-600 dark:text-blue-400"
                : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <Sun className="h-4 w-4" />
            Light
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Preferred Categories
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Select the technology topics you want prioritized in your feed.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = preferredCategories.includes(category.slug);
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => togglePreferredCategory(category.slug)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Preferred Language
          </h2>
          <select
            aria-label="Preferred Language"
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value)}
            className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Default Layout
          </h2>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                viewMode === "grid"
                  ? "border-blue-500 bg-blue-600/10 text-blue-600 dark:text-blue-400"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                viewMode === "list"
                  ? "border-blue-500 bg-blue-600/10 text-blue-600 dark:text-blue-400"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
