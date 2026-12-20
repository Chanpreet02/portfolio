# Chanpreet Singh — Portfolio

Personal developer portfolio for **Chanpreet Singh** (Flutter & Android Developer).

## Tech Stack

- **React 18 + Vite + TypeScript** — Static SPA build (`npm run build`), fast initial load, clean client-side routing (`/` and `/projects`).
- **Tailwind CSS + CSS Variables** (`src/styles/tokens.css`) — Dark theme by default with a persistent light-mode toggle.
- **GSAP + ScrollTrigger** — Split-text hero reveal, count-up metrics, scroll-driven timeline line drawing, and section reveals.
- **Lenis** — Smooth scrolling (respects `prefers-reduced-motion` and the floating `Effects: ON/OFF` toggle).
- **Three.js (`@react-three/fiber` + `@react-three/drei`)** — Lazy-loaded hero 3D backdrop on desktop when Effects are enabled.
- **lucide-react** — Crisp icon primitives.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Editing All Portfolio Content

All copy, stats, projects, experience, skills, education, bot jokes, and contact details live in a single file:

- `src/data/content.ts`

### Key toggles in `src/data/content.ts`

- **Testimonials (`KindWords`)**: Set `flags.showTestimonials` to `true` and populate `testimonials` when you have real quotes to display.
- **LinkedIn URL**: Update `contact.linkedinUrl` with your exact LinkedIn profile URL.

## Production Build

```bash
npm run build
```

The production static bundle is generated in `dist/`.

## Free Deployment

### Option 1: Vercel
1. Push this folder to a repository or install the Vercel CLI (`npm i -g vercel`).
2. Run `vercel` in the project root (or import the project in the Vercel dashboard).
3. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
4. Add a `vercel.json` rewrite if you want direct refreshes on `/projects` to serve `index.html`:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```

### Option 2: Netlify
1. Run `npm run build` or connect your project in the Netlify dashboard.
2. Build command: `npm run build` · Publish directory: `dist`.
3. Add `public/_redirects` with `/* /index.html 200` so direct navigation to `/projects` resolves cleanly.
