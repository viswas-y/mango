# Mango Juice — Scroll-Driven Product Landing Page

A Next.js App Router + TypeScript + Tailwind CSS + GSAP ScrollTrigger + Lenis product showcase modeled frame-by-frame after `mango.mp4`.

## Setup Steps

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To preview inside the floating pastel showcase frame (for screen recording), append `?mockup=true` to the URL or pass `showMockupFrame={true}` to `<Hero />` in `src/app/page.tsx` (defaults to `false`).

## Customizing Assets, Colours, and Copy

- **Can image**: Replace `/public/can.png` (transparent-background PNG; high-res `/public/can-mango.png` is also included).
- **Brand logo**: Replace `/public/logo.svg` (monochrome SVG works best for automatic contrast switching on the yellow section).
- **Theme colours, copy & animation timings**: Edit `src/config/site.ts`.
  - Swap `siteConfig.theme` (`primary`, `primaryLight`, `cream`, `ink`, `muted`) to switch to any fruit palette in one place.
  - Adjust `TIMELINE_TIMINGS` constants in `src/config/site.ts` to tweak scroll length (`400vh` desktop / `260vh` mobile), scrub smoothness, rotation angles, or scene cue points.
