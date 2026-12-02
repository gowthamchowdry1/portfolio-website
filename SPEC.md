# SPEC.md — Gowtham Chowdry Portfolio

Single-page personal portfolio for Gowtham Chowdry, Principal Data Scientist.
Stack: React + Vite + Tailwind CSS. Static site, no backend.

---

# STAGE 1: IDEA BRIEF

## Problem Statement

Gowtham's work (hospitality AI, multi-agent systems, RAG, LLM business solutions) is hard to evaluate from a résumé alone. Recruiters and hiring managers spend seconds on a first pass and need to confirm title, skills, experience and proof of delivery quickly. Without a purpose-built site, his production GenAI work is invisible or buried in a PDF.

## Target Audience

| Audience | What they want | Time they give it |
| --- | --- | --- |
| Recruiters and talent partners | Title, core skills, experience, certifications, résumé download, contact | 10 to 30 seconds |
| Hiring managers and technical leaders | Evidence of production AI, architecture depth, project outcomes | 2 to 5 minutes |
| Prospective clients and collaborators (hospitality, enterprise AI) | Relevant domain work and a way to get in touch | 1 to 3 minutes |
| Peers and the AI community | Stack choices, project write-ups, GitHub links | Variable |

## Value Proposition

One fast, clean page that shows Gowtham as a Principal Data Scientist who ships Generative AI and multi-agent systems for real business problems, especially in hospitality, with the title, skills, experience, projects and a contact path all reachable within one scroll or one click.

## MVP Features

1. Seven sections on one page: Hero, About, Skills, Experience, Projects, Certifications, Contact.
2. Dark and light mode with system-preference default and saved choice.
3. Sticky navbar with scroll-spy, mobile drawer, and a "Download Résumé" action.
4. Skills grouped by category with badges.
5. Experience timeline (role, organization, period, impact bullets).
6. Four project cards with problem, stack badges, and links.
7. Certifications grid with issuer, year and credential link.
8. Contact section with email, LinkedIn, GitHub and an optional form.
9. Fully responsive, mobile-first layout.
10. SEO basics: meta tags, Open Graph image, JSON-LD `Person`.
11. Deployed to a public URL with HTTPS.

## Success Criteria

- Lighthouse on mobile: Performance, Accessibility, Best Practices and SEO each at least 95.
- Largest Contentful Paint under 2.5 s and Cumulative Layout Shift under 0.1 on a mid-range phone over 4G.
- A first-time visitor can identify name, title, top skills and the contact or résumé action without scrolling past the first screen and navbar.
- No horizontal scroll or clipped content at 360, 768, 1024 and 1440 px widths.
- Theme choice persists across reloads with no flash of the wrong theme.
- All interactive elements are keyboard-operable with visible focus.
- Production URL live and all external links verified.

---

# STAGE 2: PRODUCT REQUIREMENTS DOCUMENT (PRD)

## User Stories

**Recruiter**
- As a recruiter, I want to see the person's name and title immediately so I can confirm fit.
- As a recruiter, I want to scan skills grouped by category so I can match them to a job description.
- As a recruiter, I want to see experience in reverse-chronological order so I can assess seniority.
- As a recruiter, I want to download a résumé in one click so I can attach it to my system.
- As a recruiter, I want to see certifications so I can verify credentials.
- As a recruiter, I want to view the site comfortably on my phone so I can review candidates on the go.

**Hiring manager or technical leader**
- As a hiring manager, I want project cards that state the problem, stack and role so I can judge depth.
- As a hiring manager, I want links to code or demos where available so I can verify work.
- As a hiring manager, I want to see GenAI-specific tooling (LangChain, Ollama, ChromaDB) clearly so I can assess relevance.

**Client or collaborator**
- As a prospective client, I want to see hospitality AI work so I know the domain experience is real.
- As a prospective client, I want a clear contact method so I can start a conversation.

**Visitor in general**
- As any visitor, I want dark or light mode so I can read comfortably.
- As any visitor, I want to jump to any section from the navbar so I can find things fast.
- As a visitor using assistive tech, I want proper landmarks and focus order so I can navigate.

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-1 | Render sections in this order: Hero, About, Skills, Experience, Projects, Certifications, Contact, each with an `id` anchor. |
| FR-2 | Navbar is sticky, links to every section, highlights the active section via scroll-spy, and collapses to a drawer below the `md` breakpoint. |
| FR-3 | Theme toggle switches `dark` class on `<html>`, defaults to system preference, persists in `localStorage`, and is applied before first paint. |
| FR-4 | Hero shows name, title "Principal Data Scientist", a one-line value statement, primary CTA (View Projects) and secondary CTA (Download Résumé or Contact), and a short list of tech tags. |
| FR-5 | About shows a bio (2 to 3 short paragraphs) and a stat panel. Stat values come from data, not hard-coded in the component. |
| FR-6 | Skills render from `skills.js`, grouped by category, as badges. Groups: Core, GenAI and LLM, Data and Analytics, Cloud and Apps. |
| FR-7 | Experience renders from `experience.js` as a vertical timeline, newest first, with role, organization, dates, location (optional) and impact bullets. |
| FR-8 | Projects render from `projects.js` as cards with title, summary, stack badges and optional GitHub, demo and write-up links. Links are hidden when empty. |
| FR-9 | Certifications render from `certifications.js` as cards with title, issuer, year and optional credential URL. |
| FR-10 | Contact shows email (copy-to-clipboard button), LinkedIn, GitHub and a `mailto:` link. An optional form posts to a third-party form endpoint configured by env var. |
| FR-11 | Résumé download links to a PDF in `public/`. |
| FR-12 | Footer shows copyright, social links and a back-to-top control. |
| FR-13 | Reveal-on-scroll animation on section content, disabled under `prefers-reduced-motion`. |
| FR-14 | Page includes meta description, Open Graph and Twitter tags, canonical URL, favicon set and JSON-LD `Person`. |
| FR-15 | Unknown hashes or missing optional data never break rendering; empty arrays hide their section content gracefully. |

## Non-Functional Requirements

- **Performance:** Lighthouse mobile at least 95; JS bundle (gzip) under 150 KB for the initial load; fonts self-hosted with `font-display: swap`; images WebP or AVIF with width and height set; below-the-fold images lazy-loaded.
- **Accessibility:** WCAG 2.2 AA; semantic landmarks (`header`, `nav`, `main`, `section`, `footer`); skip-to-content link; contrast at least 4.5:1 in both themes; focus-visible rings; ARIA only where semantics are insufficient; reduced-motion support.
- **Responsiveness:** mobile-first; verified at 360, 768, 1024 and 1440 px; touch targets at least 44 px.
- **Browser support:** last two versions of Chrome, Edge, Safari and Firefox; iOS Safari 16+ and Android Chrome.
- **SEO:** one `h1`, ordered headings, descriptive titles and alt text, sitemap and robots files.
- **Privacy and security:** no third-party trackers by default; if analytics is added it is cookie-less; external links use `rel="noopener noreferrer"`; no secrets in the client bundle (form endpoint is a public URL).
- **Maintainability:** content lives in `src/data/`; components are presentational; no component over about 150 lines; ESLint and Prettier enforced.
- **Reliability:** static hosting with CDN; build must succeed with `npm run build` and no warnings treated as errors.

## Out of Scope

- Blog, CMS or any server-side rendering.
- User accounts, authentication or a database.
- Multi-language support.
- Chatbot or live LLM demo embedded in the site.
- Case-study sub-pages per project (single-page MVP; may be added later).
- Third-party analytics beyond an optional cookie-less tool.
- Payment, bookings or scheduling.

---

# STAGE 3: TECHNICAL ARCHITECTURE

## Folder Structure

```text
gowtham-portfolio/
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png               # 1200x630
│   ├── robots.txt
│   ├── sitemap.xml
│   └── Gowtham_Chowdry_Resume.pdf
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css                  # Tailwind import, theme tokens, base styles
│   ├── data/
│   │   ├── profile.js
│   │   ├── skills.js
│   │   ├── experience.js
│   │   ├── projects.js
│   │   └── certifications.js
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MobileMenu.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── SkipLink.jsx
│   │   ├── ui/
│   │   │   ├── Container.jsx
│   │   │   ├── Section.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Card.jsx
│   │   │   └── Reveal.jsx
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── Skills.jsx
│   │       ├── Experience.jsx
│   │       ├── Projects.jsx
│   │       ├── Certifications.jsx
│   │       └── Contact.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useScrollSpy.js
│   │   └── useCopyToClipboard.js
│   ├── lib/
│   │   └── cn.js                  # className joiner
│   └── assets/                    # headshot, project images
├── index.html                     # meta tags, JSON-LD, theme pre-paint script
├── vite.config.js
├── eslint.config.js
├── .prettierrc
├── .env.example                   # VITE_FORM_ENDPOINT=
├── vercel.json                    # optional
├── SPEC.md
└── README.md
```

## Component Design

**Composition:** `App` renders `SkipLink`, `Navbar`, then `<main>` with the seven section components in order, then `Footer`. Sections consume data from `src/data/*` directly and render with shared `ui/` primitives.

| Component | Responsibility | Key props |
| --- | --- | --- |
| `Navbar` | Sticky header, nav links, theme toggle, résumé button, mobile trigger | none (reads `sections` list and `activeId` from `useScrollSpy`) |
| `MobileMenu` | Accessible drawer for small screens, traps focus, closes on link click or Esc | `open`, `onClose`, `links`, `activeId` |
| `ThemeToggle` | Button that flips theme, labelled for screen readers | none (uses `useTheme`) |
| `Section` | Wrapper `<section id aria-labelledby>` with vertical rhythm | `id`, `title`, `eyebrow`, `children` |
| `SectionHeading` | Eyebrow plus `h2` | `eyebrow`, `title`, `id` |
| `Button` | Link or button with variants | `variant` (primary, secondary, ghost), `href`, `onClick`, `icon`, `children` |
| `Badge` | Small pill for skills and stack | `children`, `tone` |
| `Card` | Bordered surface with hover state | `as`, `className`, `children` |
| `Reveal` | Fade-up on enter viewport, respects reduced motion | `delay`, `children` |
| `Hero` | Intro, CTAs, tech tags, headshot or graphic | none |
| `About` | Bio and stat panel | none |
| `Skills` | Grouped badge grid | none |
| `Experience` | Timeline list | none |
| `Projects` | Project card grid | none |
| `Certifications` | Credential cards | none |
| `Contact` | Links, copy-email, optional form with validation and status | none |
| `Footer` | Links, copyright, back-to-top | none |

**Styling approach:** Tailwind utilities with design tokens in `@theme` (colors, fonts). Dark mode via a `dark` class using `@custom-variant dark (&:where(.dark, .dark *));`. One accent color token. Spacing scale and container width (`max-w-6xl`) are consistent across sections.

## State Management

No global state library. The app has one cross-cutting concern (theme) and everything else is local.

| Concern | Approach |
| --- | --- |
| Theme | `ThemeContext` with `theme` (`light` or `dark`) and `toggleTheme`. Initial value read from `localStorage`, else `prefers-color-scheme`. Effect toggles `document.documentElement.classList` and writes `localStorage`. A tiny inline script in `index.html` sets the class before React loads to avoid a flash. |
| Active nav section | `useScrollSpy(ids)` uses `IntersectionObserver` and returns the `activeId`. Local to `Navbar`. |
| Mobile menu open | `useState` in `Navbar`. |
| Contact form | `useState` for fields, errors and status (`idle`, `submitting`, `success`, `error`). |
| Copy email feedback | `useCopyToClipboard` hook with a timed `copied` flag. |
| Content | Static imports from `src/data/`. No fetching. |

## Routing Strategy

Single-page, no router in the MVP.

- Navigation is in-page anchors (`#about`, `#skills`, etc.) with `scroll-behavior: smooth` and `scroll-margin-top` on sections to clear the sticky navbar.
- Scroll-spy updates the active link; URL hash updates via `history.replaceState` when a nav link is clicked.
- Deploy with a standard static host; no SPA rewrite rules needed beyond the default `index.html`.
- Future option: add `react-router-dom` only if per-project case-study pages are approved (`/projects/:slug`), with a rewrite rule to `index.html` on the host.

---

# STAGE 4: COMPLETE VIBE CODING SPEC

## 1. Overview

Build a responsive, dark/light-mode, single-page personal portfolio for **Gowtham Chowdry, Principal Data Scientist**. The site has seven sections (Hero, About, Skills, Experience, Projects, Certifications, Contact), is recruiter-friendly (title, skills, résumé and contact are visible fast), and is built with React, Vite and Tailwind CSS. It is a static site with all content stored in `src/data/` modules.

**Persona:** Principal Data Scientist experienced in AI, Machine Learning, Data Engineering and Generative AI, with a focus on hospitality AI solutions and multi-agent systems.

**Design direction:**
- Dark-first, professional, modern. One accent color (default indigo; teal as an alternative).
- Fonts: Inter (body), Space Grotesk (headings), JetBrains Mono (small tech labels). Self-hosted.
- Generous whitespace, rounded cards, subtle borders, light motion.

**Rules for the builder (Cursor):**
- Do not invent employers, dates, metrics, certifications or links. Use the placeholder values given in the Data Model and mark them with `TODO`.
- Keep content in `src/data/`, not inside components.
- Keep components small and presentational.

## 2. Tech Stack

| Layer | Choice |
| --- | --- |
| UI library | React 18 or newer |
| Build tool | Vite |
| Styling | Tailwind CSS v4 with `@tailwindcss/vite` (if v3 is required, use `darkMode: 'class'` instead of `@custom-variant`) |
| Animation | `framer-motion` (only in `Reveal` and menu transitions) |
| Icons | `lucide-react` for UI icons; `react-icons` (`si` set) for tech logos |
| Fonts | `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`, `@fontsource/jetbrains-mono` |
| Language | JavaScript with JSDoc types (TypeScript optional) |
| Lint and format | ESLint, Prettier with `prettier-plugin-tailwindcss` |
| Testing (light) | Vitest and React Testing Library for `useTheme` and `Navbar`; Playwright smoke test optional |
| Hosting | Vercel or Netlify (static) |
| Form (optional) | Formspree or Web3Forms via `VITE_FORM_ENDPOINT` |

Install:

```bash
npm create vite@latest gowtham-portfolio -- --template react
cd gowtham-portfolio
npm i
npm i -D tailwindcss @tailwindcss/vite prettier prettier-plugin-tailwindcss vitest @testing-library/react @testing-library/jest-dom jsdom
npm i framer-motion lucide-react react-icons @fontsource-variable/inter @fontsource-variable/space-grotesk @fontsource/jetbrains-mono
```

## 3. Architecture

- **Rendering:** client-side React SPA, statically built by Vite into `dist/`.
- **Page composition:** `App` = `SkipLink` + `Navbar` + `main` (7 sections) + `Footer`.
- **Data flow:** `src/data/*.js` → section component → ui primitives. One direction, no fetching.
- **Theme flow:** `index.html` pre-paint script sets `dark` class → `ThemeContext` reads the same source → toggle updates class and `localStorage`.
- **Navigation flow:** navbar anchors → smooth scroll → `IntersectionObserver` updates `activeId`.
- **Contact flow:** form (if `VITE_FORM_ENDPOINT` is set) → `fetch` POST to third-party endpoint → status message. If not set, the form is hidden and only email, LinkedIn and GitHub are shown.
- **Folder structure:** see Stage 3.
- **Responsive breakpoints:** base (mobile), `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Container `max-w-6xl`, side gutter `px-4 sm:px-6 lg:px-8`.
- **Design tokens (in `index.css`):**

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: "Inter Variable", system-ui, sans-serif;
  --font-display: "Space Grotesk Variable", "Inter Variable", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --color-accent-400: #818cf8;
  --color-accent-500: #6366f1;
  --color-accent-600: #4f46e5;
}
```

## 4. Data Model

All data is static JS. Fields marked `TODO` need real values from Gowtham; do not fabricate.

```js
// src/data/profile.js
export const profile = {
  name: "Gowtham Chowdry",
  title: "Principal Data Scientist",
  tagline: "I build production-grade AI, ML and Generative AI systems for real business problems.",
  bio: [
    "TODO paragraph 1: experience across AI, Machine Learning, Data Engineering and Generative AI.",
    "TODO paragraph 2: interest in hospitality AI solutions and multi-agent systems.",
  ],
  stats: [
    { label: "Years of experience", value: "TODO" },
    { label: "Focus", value: "GenAI & Multi-Agent Systems" },
    { label: "Domain", value: "Hospitality AI" },
  ],
  heroTags: ["Python", "LangChain", "Ollama", "ChromaDB", "Azure"],
  location: "TODO",
  email: "TODO",
  links: { linkedin: "TODO", github: "TODO", resume: "/Gowtham_Chowdry_Resume.pdf" },
  siteUrl: "TODO",
};

// src/data/skills.js
export const skillGroups = [
  { id: "core", title: "Core", items: ["Python", "Data Science", "Machine Learning"] },
  { id: "genai", title: "GenAI & LLM", items: ["Generative AI", "LangChain", "Ollama", "ChromaDB"] },
  { id: "data", title: "Data & Analytics", items: ["SQL", "Power BI"] },
  { id: "cloud", title: "Cloud & Apps", items: ["Azure", "Streamlit"] },
];

// src/data/experience.js  (newest first)
export const experience = [
  {
    id: "exp-1",
    role: "Principal Data Scientist",
    org: "TODO",
    period: "TODO",
    location: "TODO",
    highlights: ["TODO impact bullet", "TODO impact bullet"],
    stack: [],
  },
];

// src/data/projects.js
export const projects = [
  { id: "offer-reco", title: "Hospitality Offer Recommendation AI",
    summary: "TODO", problem: "TODO", stack: ["Python", "Machine Learning", "Azure"],
    links: { github: "", demo: "", writeup: "" }, featured: true },
  { id: "multi-agent", title: "Hospitality Multi-Agent System",
    summary: "TODO", problem: "TODO", stack: ["Python", "LangChain", "Ollama"],
    links: { github: "", demo: "", writeup: "" }, featured: true },
  { id: "rag-apps", title: "RAG Applications",
    summary: "TODO", problem: "TODO", stack: ["LangChain", "ChromaDB", "Ollama", "Streamlit"],
    links: { github: "", demo: "", writeup: "" }, featured: false },
  { id: "llm-business", title: "LLM-Powered Business Solutions",
    summary: "TODO", problem: "TODO", stack: ["Generative AI", "Python", "Azure"],
    links: { github: "", demo: "", writeup: "" }, featured: false },
];

// src/data/certifications.js
export const certifications = [
  { id: "cert-1", title: "TODO", issuer: "TODO", year: "TODO", url: "" },
];

// src/data/nav.js (or exported from App)
export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
```

Project `stack` values in `projects.js` are suggested from the skills list and are placeholders until confirmed. Section components must render safely when `links` are empty or arrays are empty.

## 5. Component Design

See the table in Stage 3. Additional behavior details:

- **Navbar:** transparent at top, blurred background with bottom border after 8 px scroll. Left: "GC" wordmark linking to `#top`. Center or right: links. Right: `ThemeToggle` and "Résumé" button. Below `md`, links move into `MobileMenu`.
- **MobileMenu:** `role="dialog"`, `aria-modal="true"`, focus trapped, closes on Esc, outside click or link click, body scroll locked while open.
- **ThemeToggle:** `aria-label` reads "Switch to light mode" or "Switch to dark mode"; sun and moon icons.
- **Hero:** `h1` is the name; the title appears as an eyebrow or subtitle. Headshot is optional (circular, lazy-free since it is above the fold, width and height set). If no image, show a subtle gradient or grid graphic.
- **About:** two columns at `md` and up; stat panel as a bordered card.
- **Skills:** one `Card` per group, `Badge` per skill; icon per skill where a logo exists.
- **Experience:** vertical line with dots on `md` and up; stacked cards on mobile. Each entry: role, org, period, bullets.
- **Projects:** grid 1 col mobile, 2 cols `md`; featured projects can span or appear first. Card footer shows only links that exist.
- **Certifications:** grid 1, 2 and 3 columns across breakpoints; credential link opens in a new tab.
- **Contact:** email with copy button, LinkedIn, GitHub, `mailto:` button. Form fields: name, email, message; client-side validation; inline errors; success and failure messages in an `aria-live="polite"` region; honeypot field for spam.
- **Reveal:** `initial {opacity:0, y:16}` to `animate {opacity:1, y:0}` on viewport entry, once; renders without animation under reduced motion.

## 6. API Design (if needed)

No first-party API. The only network call is the optional contact form.

```text
POST {VITE_FORM_ENDPOINT}
Content-Type: application/json
Accept: application/json

{ "name": string, "email": string, "message": string, "_honeypot": "" }

200 OK  → show success state, clear form
4xx/5xx or network error → show error state, keep field values, offer mailto fallback
```

- If `VITE_FORM_ENDPOINT` is empty or undefined, do not render the form.
- Validation: name 2 to 80 chars; email matches a basic pattern; message 10 to 2000 chars; reject if `_honeypot` is non-empty.

## 7. Implementation Tasks

Complete in order. Each task should leave the app building and running.

### Task 1: Scaffold project and tooling
- **Objective:** Create the Vite React app with Tailwind v4, linting, formatting and base config.
- **Files to Create:** `vite.config.js` (with `@tailwindcss/vite`), `eslint.config.js`, `.prettierrc`, `.env.example`, `src/index.css` (Tailwind import, `@custom-variant dark`, `@theme` tokens), `src/lib/cn.js`, `README.md` (setup notes).
- **Done When:** `npm run dev` serves a blank page with Tailwind classes working; `npm run build` and `npm run lint` pass; a test element with `dark:` utilities responds to a manual `dark` class on `<html>`.

### Task 2: Theme system with no flash
- **Objective:** Implement dark/light mode with system default and persistence.
- **Files to Create:** `src/context/ThemeContext.jsx`, `src/hooks/useTheme.js`, `src/components/layout/ThemeToggle.jsx`; edit `index.html` to add the pre-paint script, and `src/main.jsx` to wrap the app in the provider.
- **Done When:** First load follows system preference; toggling switches theme instantly; reload keeps the choice with no visible flash; `ThemeToggle` has a correct `aria-label`.

### Task 3: Data modules
- **Objective:** Add all content files with the shapes in the Data Model, using `TODO` placeholders where real data is missing.
- **Files to Create:** `src/data/profile.js`, `src/data/skills.js`, `src/data/experience.js`, `src/data/projects.js`, `src/data/certifications.js`, `src/data/nav.js`.
- **Done When:** Each file exports the documented shape with JSDoc types; all four projects and all 11 skills from the brief are present; no invented facts; importing any file has no side effects.

### Task 4: UI primitives
- **Objective:** Build shared presentational components.
- **Files to Create:** `src/components/ui/Container.jsx`, `Section.jsx`, `SectionHeading.jsx`, `Button.jsx`, `Badge.jsx`, `Card.jsx`, `Reveal.jsx`.
- **Done When:** Each component renders in both themes; `Button` supports primary, secondary and ghost variants as link or button; `Reveal` skips animation under `prefers-reduced-motion`; focus-visible styles exist on interactive primitives.

### Task 5: Navbar, mobile menu and scroll-spy
- **Objective:** Sticky navigation with active-section highlighting and a mobile drawer.
- **Files to Create:** `src/components/layout/Navbar.jsx`, `MobileMenu.jsx`, `SkipLink.jsx`, `src/hooks/useScrollSpy.js`.
- **Done When:** Navbar stays fixed and gains blur and border after scrolling; links smooth-scroll to sections with correct offset; active link updates while scrolling; below `md` the drawer opens, traps focus, closes on Esc and link click; skip link is the first tabbable element.

### Task 6: Hero section
- **Objective:** Build the first-screen intro.
- **Files to Create:** `src/components/sections/Hero.jsx`; add `Hero` to `src/App.jsx`.
- **Done When:** Name is the only `h1`; title, tagline, two CTAs (View Projects scrolls to `#projects`, Download Résumé links to the PDF) and tech tags render from `profile`; layout is stacked on mobile and two-column at `lg`; no layout shift when the image loads.

### Task 7: About section
- **Objective:** Bio and stat panel.
- **Files to Create:** `src/components/sections/About.jsx`.
- **Done When:** Bio paragraphs and stats render from `profile`; two columns at `md` and up, stacked below; wrapped in `Reveal`.

### Task 8: Skills section
- **Objective:** Grouped skill badges.
- **Files to Create:** `src/components/sections/Skills.jsx`.
- **Done When:** Four groups render from `skills.js` as cards (1 column on mobile, 2 at `md`, 4 at `xl`); every skill from the brief appears; no percentage bars.

### Task 9: Experience section
- **Objective:** Timeline of roles.
- **Files to Create:** `src/components/sections/Experience.jsx`.
- **Done When:** Entries render newest first from `experience.js`; timeline line visible at `md` and up, stacked cards on mobile; empty `highlights` or `stack` do not break layout.

### Task 10: Projects section
- **Objective:** Project cards with stack and links.
- **Files to Create:** `src/components/sections/Projects.jsx`.
- **Done When:** All four projects render; stack badges show; GitHub, demo and write-up links appear only if non-empty and open in a new tab with `rel="noopener noreferrer"`; cards have a hover lift and are keyboard reachable.

### Task 11: Certifications section
- **Objective:** Credential cards.
- **Files to Create:** `src/components/sections/Certifications.jsx`.
- **Done When:** Cards render from `certifications.js`; credential link shows only when `url` exists; grid is 1, 2 and 3 columns across breakpoints.

### Task 12: Contact section and form
- **Objective:** Contact links and optional form.
- **Files to Create:** `src/components/sections/Contact.jsx`, `src/hooks/useCopyToClipboard.js`.
- **Done When:** Email copy button shows "Copied" feedback; LinkedIn, GitHub and `mailto:` links work; if `VITE_FORM_ENDPOINT` is set, the form validates, posts JSON, shows loading, success and error states in an `aria-live` region and rejects honeypot input; if unset, no form renders.

### Task 13: Footer and page assembly
- **Objective:** Complete the page structure.
- **Files to Create:** `src/components/layout/Footer.jsx`; finalize `src/App.jsx` with all sections in order inside `<main id="main">`.
- **Done When:** Sections appear in the required order with correct `id`s; footer shows year, social links and a back-to-top control; there is exactly one `main` and one `h1`.

### Task 14: SEO and metadata
- **Objective:** Make the page shareable and indexable.
- **Files to Create:** `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml`; edit `index.html` for title, description, canonical, Open Graph, Twitter tags and JSON-LD `Person`.
- **Done When:** Social preview tools show title, description and image; JSON-LD validates; Lighthouse SEO is at least 95.

### Task 15: Accessibility and responsive pass
- **Objective:** Verify and fix a11y and layout at all breakpoints.
- **Files to Create:** none new (edit existing); add `src/components/layout/__tests__/Navbar.test.jsx` and `src/hooks/__tests__/useTheme.test.jsx`.
- **Done When:** No horizontal scroll at 360, 768, 1024 and 1440 px; contrast at least 4.5:1 in both themes; all controls keyboard-operable with visible focus; axe shows no serious or critical issues; the two tests pass with `npm run test`.

### Task 16: Performance pass
- **Objective:** Hit performance targets.
- **Files to Create:** none new (edit existing); add `src/assets` images in WebP or AVIF with dimensions.
- **Done When:** Lighthouse mobile Performance at least 95; LCP under 2.5 s; CLS under 0.1; initial JS under 150 KB gzip; below-the-fold images lazy-loaded; fonts self-hosted with `font-display: swap`.

### Task 17: Deployment and documentation
- **Objective:** Ship to a public URL and document the project.
- **Files to Create:** `vercel.json` (optional), update `README.md` (run, build, edit content, deploy, env vars).
- **Done When:** Production build is live over HTTPS; all internal anchors and external links work; theme persistence works on production; README explains how to update each data file.

## 8. Out Of Scope

- Blog, CMS, SSR or any backend.
- Authentication, accounts, database.
- Multi-language support.
- Embedded chatbot or live LLM demo.
- Per-project case-study pages and client-side routing (unless later approved).
- Third-party tracking or ad scripts; only an optional cookie-less analytics tool may be added later.
- Booking or payment features.

## 9. Open Questions

1. **Bio and years of experience:** What are the 2 to 3 sentences for the bio, and the exact years of experience to show?
2. **Experience:** What are the employers, titles, date ranges and 2 to 3 impact bullets per role? Can any metrics be shared publicly?
3. **Projects:** For each of the four projects, what is the problem, approach, outcome and role? Are any confidential or client-named (hospitality brands may need anonymizing)? Are there public GitHub repos or demos?
4. **Certifications:** Which certifications should appear (name, issuer, year, credential URL)?
5. **Links:** Final email, LinkedIn, GitHub, and the résumé PDF?
6. **Headshot:** Provide a professional photo, or use an abstract hero graphic?
7. **Accent color:** Indigo (default) or teal?
8. **Contact form:** Working form via Formspree or Web3Forms, or email and social links only?
9. **Domain and hosting:** Custom domain wanted? Vercel or Netlify?
10. **Analytics:** None, or a cookie-less tool such as Plausible?
11. **Language:** TypeScript preferred over JavaScript with JSDoc?