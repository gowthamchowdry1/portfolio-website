import { experience } from "../../data/experience.js";
import { Badge } from "../ui/Badge.jsx";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

export function Experience() {
  const entries = experience ?? [];

  if (!entries.length) return null;

  return (
    <Section id="experience" eyebrow="Experience" title="Career Timeline">
      <Reveal>
        <div className="relative space-y-6 md:space-y-8 md:before:absolute md:before:top-2 md:before:bottom-2 md:before:left-3.5 md:before:w-px md:before:bg-slate-200 md:dark:before:bg-slate-800">
          {entries.map((item, idx) => {
            const highlights = item.highlights?.filter(Boolean) ?? [];
            const stack = item.stack?.filter(Boolean) ?? [];

            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="relative md:pl-11">
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:top-6 md:left-2 md:flex md:h-3 md:w-3 md:items-center md:justify-center md:rounded-full md:bg-accent-600 md:ring-4 md:ring-white md:dark:bg-accent-400 md:dark:ring-slate-950"
                  />

                  <Card>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-accent-600 dark:text-accent-400">
                          {item.org}
                          {item.location ? ` · ${item.location}` : ""}
                        </p>
                      </div>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.period}
                      </p>
                    </div>

                    {highlights.length > 0 && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {highlights.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {stack.map((tech) => (
                          <Badge key={tech} tone="accent">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </Card>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}