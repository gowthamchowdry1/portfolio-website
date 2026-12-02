import { ArrowUpRight, BookOpen, ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "../../data/projects.js";
import { cn } from "../../lib/cn.js";
import { Badge } from "../ui/Badge.jsx";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

export function Projects() {
  const items = projects ?? [];

  if (!items.length) return null;

  const sortedItems = [...items].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  );

  return (
    <Section id="projects" eyebrow="Projects" title="Selected Work">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {sortedItems.map((project, idx) => {
          const stack = project.stack?.filter(Boolean) ?? [];
          const links = project.links ?? {};
          const actionLinks = [
            links.github
              ? { label: "GitHub", href: links.github, icon: FolderGit2 }
              : null,
            links.demo
              ? { label: "Demo", href: links.demo, icon: ExternalLink }
              : null,
            links.writeup
              ? { label: "Write-up", href: links.writeup, icon: BookOpen }
              : null,
          ].filter(Boolean);

          return (
            <Reveal key={project.id} delay={idx * 0.05} className="h-full">
              <Card interactive className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <Badge tone="accent" className="shrink-0">
                        Featured
                      </Badge>
                    )}
                  </div>

                  {project.problem && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-slate-700 uppercase dark:text-slate-300">
                        Problem:{" "}
                      </span>
                      {project.problem}
                    </p>
                  )}

                  {project.summary && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  {stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((tech) => (
                        <Badge key={tech} tone="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {actionLinks.length > 0 && (
                    <div
                      className={cn(
                        "flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800/80",
                        stack.length > 0 ? "mt-4" : ""
                      )}
                    >
                      {actionLinks.map(({ label, href, icon: Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-600 transition hover:text-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-accent-400 dark:hover:text-accent-300"
                        >
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}