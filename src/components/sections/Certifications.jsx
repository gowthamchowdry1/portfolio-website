import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../../data/certifications.js";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

export function Certifications() {
  const items = certifications ?? [];

  if (!items.length) return null;

  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Credentials & Training"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, idx) => (
          <Reveal key={cert.id} delay={idx * 0.05} className="h-full">
            <Card interactive className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent-500/25 bg-accent-500/10 text-accent-600 dark:border-accent-400/25 dark:bg-accent-400/10 dark:text-accent-400">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {cert.year && (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.year}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                {cert.issuer && (
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {cert.issuer}
                  </p>
                )}
              </div>

              {cert.url && (
                <div className="mt-5 border-t border-slate-200/80 pt-3.5 dark:border-slate-800/80">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-600 transition hover:text-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-accent-400 dark:hover:text-accent-300"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}