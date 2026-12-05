# Cruciverba Gratis

Free Italian crossword site: a daily crossword you play in the browser, no
account, no app. Homepage plus 8 pages (bambini, anziani, da stampare,
soluzioni, crea cruciverba, crucipuzzle, formati speciali, inglese).

Live site: https://cruciverbagratis.online (domain not connected yet;
preview deploys from `main` on Cloudflare Pages).

## Stack

Vite + React 19 + TypeScript, Tailwind CSS v4. No framework router: pages are
plain components resolved by path in `src/App.tsx`. Every route is
prerendered to static HTML at build time (`scripts/prerender.mjs` reads the
routes from `public/sitemap.xml` and renders each one in jsdom), so Google
sees real content and the first paint is the finished page.

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit
npm run build    # vite build + prerender -> dist/
```

## Deploy

Cloudflare Pages, connected to this repo, branch `main`, build command
`npm run build`, output directory `dist`, Node 22. A push to `main` goes live
in about 2 minutes; other branches produce preview links only.

## Content

Articles follow the teacher's SEO content writer skill (brief, Italy SERP,
competitors, deep research with 2+ sources per fact, write, finalize, max 2
fix rounds). Homepage article: `cruciverba_work/content/homepage/` in the
working notes, source of truth for keywords is the v2 grouping Excel.

## Puzzles

Daily puzzles are generated offline from a curated Italian word+clue list
(`cruciverba_work/generate_puzzles.py`) into `src/data/puzzles.ts`: 7 per
level (facile 9×9, medio 11×11, difficile 13×13), rotated by day of year.
Answers are uppercase without accents, as Italian crosswords require.
