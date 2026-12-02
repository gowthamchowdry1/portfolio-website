import { cn } from "../../lib/cn.js";

const tones = {
  neutral:
    "border-slate-200 bg-slate-100/80 text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300",
  accent:
    "border-accent-500/30 bg-accent-500/10 text-accent-600 dark:border-accent-400/30 dark:bg-accent-400/10 dark:text-accent-400",
};

export function Badge({ tone = "neutral", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}