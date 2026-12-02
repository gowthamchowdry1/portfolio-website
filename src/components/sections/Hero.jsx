import { ArrowRight, FileDown } from "lucide-react";
import { profile } from "../../data/profile.js";
import { Badge } from "../ui/Badge.jsx";
import { Button } from "../ui/Button.jsx";
import { Container } from "../ui/Container.jsx";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.14),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.14),transparent_60%)]"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-accent-600 uppercase sm:text-sm dark:text-accent-400">
              {profile.title}
            </p>

            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {profile.name}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                href="#projects"
                variant="primary"
                onClick={() => window.history.replaceState(null, "", "#projects")}
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href={profile.links.resume}
                variant="secondary"
                icon={FileDown}
                download
              >
                Download Résumé
              </Button>
            </div>

            {profile.heroTags?.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2" aria-label="Core technologies">
                {profile.heroTags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div
              role="img"
              aria-label="Abstract Generative AI and multi-agent architecture visual"
              className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div
                aria-hidden="true"
                className="h-full w-full rounded-xl border border-dashed border-slate-300/80 bg-[linear-gradient(to_right,rgba(99,102,241,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.08)_1px,transparent_1px)] bg-[size:24px_24px] p-5 dark:border-slate-700/80 dark:bg-[linear-gradient(to_right,rgba(129,140,248,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(129,140,248,0.08)_1px,transparent_1px)]"
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span>AI · ML · GENAI</span>
                    <span className="inline-flex items-center gap-1.5 text-accent-600 dark:text-accent-400">
                      <span className="h-2 w-2 rounded-full bg-accent-500 dark:bg-accent-400" />
                      Production Focus
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-lg border border-slate-200/90 bg-white/90 px-3.5 py-2.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200">
                      Multi-Agent Workflows &amp; RAG Pipelines
                    </div>
                    <div className="rounded-lg border border-accent-500/25 bg-accent-500/10 px-3.5 py-2.5 font-mono text-xs text-accent-700 dark:border-accent-400/25 dark:bg-accent-400/10 dark:text-accent-300">
                      Hospitality Decision &amp; Recommendation AI
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}