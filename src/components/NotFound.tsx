import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-28 pb-20">
      <div className="max-w-md w-full p-8 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 text-center">
        <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The link you followed may be outdated or mistyped. Return to {PROFILE.name}&apos;s portfolio to explore experience, projects, and skills.
        </p>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </div>
    </main>
  );
}
