export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only fixed top-3 left-3 z-50 rounded-lg bg-accent-600 px-4 py-2.5 text-sm font-medium text-white shadow-md focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-white dark:bg-accent-500 dark:text-slate-950"
    >
      Skip to content
    </a>
  );
}