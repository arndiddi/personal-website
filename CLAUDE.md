# Personal site (Astro 7 + Tailwind 4, Netlify)

Recruiting site for Arnav Diddi (aspiring APM; Summer 2027 PM internships). Audience is recruiters and PMs:
keep copy first-person, warm, concise, and grounded in real facts from `src/data/resume.ts` and the project
READMEs. Never invent facts or metrics.

## Commands
- Node 22 is required (system Node is older): `source ~/.nvm/nvm.sh && nvm use 22` first.
- `npm run dev` (or `npx astro dev --background`; stop with `npx astro dev stop`). Port 4322.
- `npm run build` and `npm run check` must pass before pushing.
- Each production deploy costs 15 of 300 monthly Netlify credits: work locally, batch changes, show the user
  screenshots, and push to `main` only when they say so.

## Design: "The Block"
One Boston brownstone city block in pixel art (480 by 270 grid). Every place is a section of the site; clicking
one opens a server rendered **panel** beside it. Every route uses `src/layouts/World.astro` (top bar, the
persisted pixel world, the camera script, the panel slot). `/about` switches the camera to a second scene, my room.
- **Art manifest:** `src/data/world.ts` (`block` and `room`). All art is placeholder rectangles; real art goes in
  `public/sprites/` and is wired by setting `sprite` on an entry. Never hard code art in components.
  Entries with a `route` are places (link, name tag, pulsing `hotspot` dot); entries without are props.
- **Styles:** palette and fonts in `src/styles/global.css` (`@theme static`: ink, night, brick, stone, leaf, paper,
  wood, amber, husky; Geist for text, Departure Mono for labels and pixel signs). World, camera, panels, mobile
  sheets and Traditional view in `src/styles/world.css`. Reuse `.card`, `.btn`/`.btn-primary`, `.chip`, `.label`,
  `.link`, `.facts`, `.door-sign`, `.panel-*`, `.prose-panel` instead of one-off styles. Panels are flat paper
  cards: 1px ink border, 12px radius, no shadows, gradients, neon, or CRT effects.
- **Behavior:** `src/scripts/world.ts` (Traditional view, welcome card, active place, Escape to close) plus the inline
  camera script in `World.astro`. Panel sections owned by another place map through `hashPlaces` there.
- **Traditional view** (`html[data-tour='off']`, `?tour=off`, localStorage `block:tour`) must keep showing every
  panel as a plain, full width, text first page on the same URLs.
- The resume PDF must stay two clicks from `/` (top bar **Resume**, then **Download Resume**).

## Where things live
- Copy/data: `src/data/site.ts`, `src/data/resume.ts`, `src/data/about.ts`
- Markdown collections (schemas in `src/content.config.ts`): `src/content/{blog,projects,teardowns,interests}`
- Blog API: `src/pages/api/posts/*` + `src/lib/api/*`; commits Markdown to GitHub in production,
  writes local files in dev. The `/blog` skill lives in `.claude/skills/blog/`.

## Rules
- **No hyphens, en dashes, or em dashes in visible copy:** pages, `src/data/*.ts`, Markdown, labels, signs, alt
  text, meta titles and descriptions. Write ranges as "Aug 2025 to Dec 2025". Code, file names, URLs, slugs and
  CSS classes are exempt. Grep the built HTML before finishing.
- `draft: true` content must never appear on the production site (filtering is in `src/lib/content.ts`).
- Contact form uses Netlify Forms + reCAPTCHA; keep `data-netlify`, `data-netlify-recaptcha` and its empty div,
  the hidden `form-name` input, the honeypot, the subject line script, `data-astro-reload`, and `/contact/thanks`.
- Keep `scripts/netlify-ignore.mjs` and `src/pages/build-info.json.ts` working.
- Don't put the phone number on site pages (it's only in the PDF). No RSS.
- Anime appears only as an object in the room, never in the footer, meta, status line, contact page or welcome card.
