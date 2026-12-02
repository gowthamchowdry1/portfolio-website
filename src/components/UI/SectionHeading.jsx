import { cn } from "../../lib/cn.js";

export function SectionHeading({ id, eyebrow, title, className }) {
  return (
    <div className={cn("mb-10 sm:mb-12", className)}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium tracking-widest text-accent-600 uppercase dark:text-accent-400">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
      >
        {title}
      </h2>
    </div>
  );
}