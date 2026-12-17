# Anaya Awais — Portfolio

A premium, highly interactive personal portfolio for **Anaya Awais** — web developer, graphic designer, MUN director and leadership advocate from APSACS Fort Road, Pakistan.

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for component/page animations
- **GSAP + ScrollTrigger** for scroll-driven animations
- **Lenis** for smooth scrolling
- **Lucide** icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the dev server with hot reload         |
| `npm run build` | Create an optimized production build         |
| `npm run start` | Serve the production build locally           |
| `npm run lint`  | Run ESLint                                   |

## Structure

```
src/
  app/            # App Router pages and layout
  components/     # All section and UI components
  data/           # All portfolio content (projects, story, skills)
public/
  images/         # Hero photo and cut-out
```

All written content lives in `src/data/portfolio.ts` — edit there to update projects, story entries, skills and navigation.

## Deployment

The site is configured for **Vercel** and deploys with zero setup:

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Framework auto-detects as **Next.js** — no environment variables or build overrides needed.

Project images are served from the existing `anayaportfolio.vercel.app` domain, which is allow-listed in `next.config.mjs`.
"# anayaportfolio" 
