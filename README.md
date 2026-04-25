# portfolio

kian's design portfolio — built with [astro](https://astro.build), deployed to GitHub Pages.

## quick start

```bash
npm install
npm run dev    # local server at http://localhost:4321
npm run build  # static export → dist/
```

## the 5 prototypes

each lives at its own URL so you can compare:

| route          | style                | vibe                                          |
| -------------- | -------------------- | --------------------------------------------- |
| `/`            | apple HIG            | refined, monochrome, generous whitespace      |
| `/magazine`    | editorial magazine   | asymmetric, big serif, point of view          |
| `/playful`     | playful              | colorful, soft motion, personality-forward    |
| `/brutal`      | brutalist            | mono font, hard borders, neon hover           |
| `/maximal`     | trendy maximal       | dark, gradient type, scroll motion            |

a floating switcher at the bottom of every page lets you flip between them.

## adding a project

drop a folder into `public/projects/`:

```
public/projects/05-my-thing/
  meta.json
  cover.png       # tile/hero image
  01-flow.mp4     # any media files
  02-screens.png
  03-prototype.gif
```

then update `meta.json`:

```json
{
  "title": "My Thing",
  "subtitle": "what it is",
  "company": "Meta",
  "role": "Product Designer",
  "year": "2025",
  "tags": ["Product", "iOS"],
  "summary": "A sentence or two about the project.",
  "link": "https://optional-link.com",
  "featured": false,
  "order": 5,
  "cover": "cover.png",
  "media": [
    { "src": "01-flow.mp4", "caption": "Main flow" },
    { "src": "02-screens.png", "caption": "Final screens" }
  ]
}
```

media types are auto-detected from extension:
- `.mp4`, `.webm`, `.mov` → video (autoplays muted, loops)
- `.gif`, `.png`, `.jpg`, `.svg`, `.webp` → image

## supported media

- **videos** — mp4, webm, mov, m4v
- **images** — png, jpg, svg, webp, gif
- **prototypes** — drop a screen recording (mp4/gif) or embed a figma frame as an image export

## deploying to GitHub Pages

1. update `astro.config.mjs` with your repo info:

   ```js
   site: 'https://kianlavi.github.io',
   base: '/portfolio',
   ```

2. push to GitHub, then enable Pages on the `gh-pages` branch (or use a GitHub Action).

3. easiest: use the official `withastro/action`:

   ```yaml
   # .github/workflows/deploy.yml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   jobs:
     deploy:
       runs-on: ubuntu-latest
       permissions:
         contents: read
         pages: write
         id-token: write
       steps:
         - uses: actions/checkout@v4
         - uses: withastro/action@v3
   ```

## project structure

```
portfolio/
├── public/
│   ├── projects/        # content — drop folders here
│   └── favicon.svg
├── src/
│   ├── components/      # StyleNav, Media
│   ├── lib/
│   │   └── projects.ts  # auto-loads from public/projects/
│   ├── pages/           # one file per style prototype
│   └── styles/
│       └── reset.css
├── astro.config.mjs
└── package.json
```
