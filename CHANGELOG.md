# changelog

reverse-chronological. plain language.

## 2026-04-25 (later)

- revised apple-style page (`/`) — feels more Jony Ive / LoveFrom monograph and less corporate broadcasting:
  - swapped SF Pro for Newsreader (humanist serif)
  - warm cream background (#F2EBDC) with a subtle paper-grain overlay
  - italic title moments, classical proportions, hand-set feel
  - "plate" markers on each project, archival figure captions
  - colophon-style footer in place of corporate "kianlavi@protonmail.com · @kianlavi"
- folded in real Meta projects from dd's research:
  - **biz msg discovery** (existing, updated copy with the "sole PD" framing)
  - **profile to whatsapp** ($924k/day, above goal)
  - **ctwa integrity** (downranking V2, native ads creation on WA web)
  - **suggested post** (compounding 0-1 entry point)

## 2026-04-25

- project initialized
- created `CONTEXT.md`, `FEATURES.md`, `CHANGELOG.md`
- git repo initialized on `main` branch
- scaffolded astro project: `package.json`, `astro.config.mjs`, `tsconfig.json`
- built content loader (`src/lib/projects.ts`) — auto-loads folders from `public/projects/`, detects media type by extension
- added 4 placeholder projects with SVG cover art: biz msg discovery, lp, appy, photography
- built shared components: `StyleNav` (floating bottom switcher), `Media` (renders video or image)
- shipped 5 style prototypes:
  - `/` — apple HIG (refined, monochrome, big type)
  - `/magazine` — editorial (asymmetric grid, big serifs, cormorant + dm sans)
  - `/playful` — colorful (pastel cards with tilt, fraunces + dm mono)
  - `/brutal` — brutalist (mono, hard borders, neon green hover)
  - `/maximal` — trendy maximal (dark, gradient type, aurora orbs, big inter)
- README with setup, content authoring, and GitHub Pages deploy instructions
