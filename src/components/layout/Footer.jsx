import { ArrowUp, Briefcase, FolderGit2, Mail } from "lucide-react";
import { profile } from "../../data/profile.js";
import { Container } from "../ui/Container.jsx";

export function Footer() {
  const year = new Date().getFullYear();

  const hasValidEmail =
    Boolean(profile.email) && !profile.email.toUpperCase().includes("TODO");
  const hasLinkedIn =
    Boolean(profile.links?.linkedin) &&
    !profile.links.linkedin.toUpperCase().includes("TODO");
  const hasGitHub =
    Boolean(profile.links?.github) &&
    !profile.links.github.toUpperCase().includes("TODO");

  return (
    <footer className="border-t border-slate-200/80 py-10 dark:border-slate-800/80">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {year} {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {hasLinkedIn && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {hasGitHub && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {hasValidEmail && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href="#top"
              onClick={() => window.history.replaceState(null, "", "#top")}
              aria-label="Back to top"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/80"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}