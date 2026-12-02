import { cn } from "../../lib/cn.js";
import { Container } from "./Container.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Section({ id, eyebrow, title, className, children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        "scroll-mt-20 border-t border-slate-200/70 py-16 sm:py-24 dark:border-slate-800/70",
        className
      )}
    >
      <Container>
        {title && (
          <SectionHeading id={headingId} eyebrow={eyebrow} title={title} />
        )}
        {children}
      </Container>
    </section>
  );
}