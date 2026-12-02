import { profile } from "../../data/profile.js";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

export function About() {
  const bioParagraphs = profile.bio?.filter(Boolean) ?? [];
  const stats = profile.stats ?? [];

  if (!bioParagraphs.length && !stats.length) return null;

  return (
    <Section id="about" eyebrow="About" title="Background & Focus">
      <Reveal>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-10">
          <div className="space-y-4 md:col-span-7">
            {bioParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {stats.length > 0 && (
            <Card className="md:col-span-5">
              <dl className="divide-y divide-slate-200 dark:divide-slate-800">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-base font-semibold text-slate-900 sm:text-right dark:text-white">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          )}
        </div>
      </Reveal>
    </Section>
  );
}