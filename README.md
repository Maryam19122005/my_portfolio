# Maryam Sajjad — Personal Brand Website

A premium, recruiter-focused personal website for Maryam Sajjad — Artificial
Intelligence Undergraduate at GIKI. Built with Next.js 15, React 19,
TypeScript, Tailwind CSS v4, and Framer Motion. Populated with real content,
real screenshots, and a real résumé — no placeholder data remains.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` token system, dark mode by default)
- **Framer Motion** — scroll reveals, 3D tilt cards, animated counters,
  scroll-linked timeline, mouse parallax, page-load animation
- **Lucide Icons** + two hand-rolled brand icons (GitHub, LinkedIn)
- **next-themes** — dark/light toggle, no flash of wrong theme
- **Self-hosted fonts** via `@fontsource` (Inter, Inter Tight, JetBrains Mono)
  — no runtime calls to Google Fonts

`npm run build` and `npm run lint` both complete with zero errors and zero
warnings.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build locally
npm run lint     # ESLint
```

## What's on the site

- **Hero** — typing effect across your four titles, your real profile photo
  with a floating animation, glowing rotating border, and cursor-based
  parallax, plus Résumé / GitHub / LinkedIn / Contact / Email actions
- **About** — story, highlighted focus areas (AI, ML, Backend, MLOps, etc.),
  education, career goal
- **Stats** — animated, count-once-on-scroll counters (790K+ ICU records,
  6+ projects, 4+ leadership roles, 3+ workshops, 20–30 users onboarded)
- **Featured Project: VitalWatch** — real dashboard screenshot, stats,
  features, challenges, lessons learned, a hand-built animated SVG/HTML
  architecture diagram (no external image), live demo + GitHub links
- **Projects grid** — StudySwap (real screenshot + live demo), FinGuard, AI
  Trading Backtester, Smart City Traffic Simulation, Plant Growth Monitoring
  System. Only StudySwap and VitalWatch show screenshots — the rest are
  clean, text-only cards with achievements and tech badges, exactly as
  requested (no placeholder art for undeployed projects)
- **Skills**, **Leadership** (premium tilt cards with per-org icons),
  **Certifications** (premium cards), **Journey** (scroll-linked vertical
  timeline), **Growth** (achievements + currently-learning), **Contact**

The GitHub repositories section was removed — it duplicated the projects
already showcased above.

## Project structure

```
src/
  app/
    layout.tsx        Root layout: fonts, metadata, JSON-LD, global chrome
    page.tsx           Assembles all sections in order
    globals.css        Design tokens + premium animation utilities
                        (glow rings, gradient borders, floating blobs)
  components/
    layout/            Header, Footer, ScrollProgress, BackToTop, LoadingScreen, ThemeToggle
    sections/           Hero, About, Stats, FeaturedProject, Projects, Skills,
                        Leadership, Certifications, Journey, Growth, Contact,
                        plus architecture-diagram.tsx (pure SVG/HTML) and
                        project-card.tsx
    ui/                 Button, Tag, Eyebrow, Section, Reveal, TiltCard,
                        ImageCarousel, Blobs, icons
  data/                 All real content — edit these, not the components
    site.ts             Name, email, phone, résumé path, social links
    projects.ts          VitalWatch (featured) + the project grid, with
                        achievements and optional screenshot arrays
    content.ts           Skills, leadership, certifications, achievements,
                        stats, timeline
  lib/
    utils.ts            `cn()` class-merging helper
public/
  images/
    profile.jpg          Real profile photo (cropped from your upload)
    projects/
      vitalwatch-1.png    Real VitalWatch dashboard screenshot
      studyswap-1.png     Real StudySwap screenshot
  resume-maryam-sajjad.pdf   Your real, uploaded résumé
```

## Editing content

Everything is data-driven — edit `src/data/*.ts`, not the components:

- **`src/data/site.ts`** — name, email, phone, résumé path, GitHub/LinkedIn.
- **`src/data/projects.ts`** — `featuredProject` (VitalWatch, with an
  `images` array feeding the carousel) and the `projects` array. Add more
  screenshots to any project's `images` array and the carousel will pick
  them up automatically (arrows + dots appear once there's more than one).
- **`src/data/content.ts`** — skill groups, leadership, certifications,
  achievements, stats (for the animated counters), and the journey timeline.

## Replacing or adding screenshots

Drop additional images into `public/images/projects/` and add them to the
relevant project's `images` array in `src/data/projects.ts`:

```ts
images: [
  { src: "/images/projects/vitalwatch-1.png", alt: "Dashboard overview" },
  { src: "/images/projects/vitalwatch-2.png", alt: "Model status page" },
],
```

Per the current design direction, only projects with a live deployment
(VitalWatch, StudySwap) should have an `images` array — leave it undefined
for the rest to keep those cards clean and text-only.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo — Vercel
   auto-detects Next.js, no configuration needed.
3. Click **Deploy**. Every push to `main` auto-redeploys.
