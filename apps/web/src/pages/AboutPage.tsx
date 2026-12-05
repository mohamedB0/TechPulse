import { ShieldCheck, Sparkles } from "lucide-react";

export function AboutPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          About TechPulse
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          TechPulse is a responsive global technology news aggregator built with React, TypeScript,
          Tailwind CSS, TanStack Query, and Zustand. It normalizes stories from multiple technology
          publishers into a single searchable interface.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Milestone 1 Prototype
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Currently running with curated mock article data and localStorage persistence for
            bookmarks and preferences before connecting the Express API backend.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Responsible Attribution
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            TechPulse displays only article metadata and source-provided summaries, always linking
            readers directly to the original publisher.
          </p>
        </div>
      </div>
    </div>
  );
}
