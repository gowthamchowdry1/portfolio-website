import { useEffect, useMemo, useState } from "react";
import { FileDown, Menu } from "lucide-react";
import { sections } from "../../data/nav.js";
import { profile } from "../../data/profile.js";
import { useScrollSpy } from "../../hooks/useScrollSpy.js";
import { cn } from "../../lib/cn.js";
import { MobileMenu } from "./MobileMenu.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => sections.map((s) => s.id), []);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-200",
          scrolled
            ? "border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={() => window.history.replaceState(null, "", "#top")}
            className="inline-flex min-h-11 items-center font-display text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-white"
          >
            GC
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {sections.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => window.history.replaceState(null, "", `#${item.id}`)}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-lg px-3 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500",
                    isActive
                      ? "text-accent-600 dark:text-accent-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <a
              href={profile.links.resume}
              download
              className="hidden min-h-10 items-center gap-1.5 rounded-lg bg-accent-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 md:inline-flex dark:bg-accent-500 dark:text-slate-950 dark:hover:bg-accent-400"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Résumé
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 md:hidden dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={sections}
        activeId={activeId}
        resumeHref={profile.links.resume}
      />
    </>
  );
}