# arnav.diddi: personal site

My personal and recruiting site. Built with **Astro + Tailwind CSS**, deployed on **Netlify**, and stored on **GitHub**.

The design is **The Block**: one Boston brownstone city block drawn in pixel art. Every place on the block is a section of the site (the Post Office is Contact, the Brownstone is About, the shops on Product Row are projects), and clicking a place opens its content in a panel beside it. On `/about` the camera pushes into my top floor window and the panel follows the objects in my room. A **Traditional view** switch in the top bar shows the same pages as a plain, text first site; send recruiters `?tour=off` (for example `https://arnavdiddi.netlify.app/resume?tour=off`) to open it that way. The resume PDF is always two clicks from `/`: **Resume** in the top bar, then **Download Resume**.

**Live:** https://arnavdiddi.netlify.app · every push to `main` redeploys automatically.

| Route | Place on the block | What's there |
| --- | --- | --- |
| `/` | The whole block | Welcome card (dismissible) and status line |
| `/about` | The Brownstone, then my room | Desk: bio and facts (default). `#product` bookshelf, `#weightlifting` gym bag, `#basketball`, `#skiing` skis, `#media` TV (also shows Anime) |
| `/resume` | The Square (notice board) | Education, work, projects, leadership and activities, skills, PDF download |
| `/resume#experience` | The Office | Scrolls the resume to Work Experience |
| `/resume#education` | Campus Corner | Scrolls the resume to Education |
| `/portfolio` | Product Row | All projects, the Skills Stand, product teardowns |
| `/portfolio/<project>` | That project's shop | One case study |
| `/portfolio#teardowns` and `/portfolio/teardowns/<teardown>` | Teardown Garage | Teardowns (an "Opening soon" sign shows while none are published) |
| `/blog` and `/blog/<post>` | The Newsstand | Blog list and posts ("First edition coming soon" while none are published) |
| `/contact` | Post Office | Contact form with reCAPTCHA (Netlify Forms); the mailbox flag goes up on `/contact/thanks` |
| `/sitemap-index.xml` | | Sitemap for search engines |
| `/api/posts` | | Private blog API (create, edit, draft, delete) |

---

## 1. Run it on your computer

This project needs **Node 22** (`.nvmrc` pins it).

```bash
nvm use
```

```bash
npm install
```

```bash
npm run dev
```

Then open `localhost:4322` in your browser. Pages reload as you save files. **Drafts are visible locally** (with a "Draft preview" banner) but never on the live site.

> `localhost` means *your own computer*, so that address only works on the machine where `npm run dev` is running, and it shows whatever is running there. To see the public site, use https://arnavdiddi.netlify.app.
>
> This site is pinned to port 4322 (in `astro.config.mjs`) so it never collides with other projects on Astro's default port, 4321. If 4322 is busy, Astro picks the next free one; check the terminal output for the URL.

---

## 2. Editing the site yourself (no Claude needed)

Everything you'd want to change lives in plain text files:

| I want to change… | Edit this file |
| --- | --- |
| Name, email, links, status line, top bar links, welcome card, footer line, page descriptions | `src/data/site.ts` |
| Resume: education, jobs, projects, leadership and activities, skills, certifications | `src/data/resume.ts` |
| The downloadable resume PDF | Replace `public/Arnav_Diddi_Resume.pdf` (keep the name) |
| About bio, the facts next to my photo, "How I think about product" | `src/data/about.ts` |
| Interest boxes in my room (weightlifting, basketball, skiing, movies and TV, anime) | `src/content/interests/*.md` |
| The pixel art: places, props, signs, name tags, dots, my room | `src/data/world.ts` (see section 7) |
| Projects / case studies | `src/content/projects/*.md` |
| Product teardowns | `src/content/teardowns/*.md` |
| Blog posts | `src/content/blog/*.md` |
| Headshot | Replace `src/assets/headshot.jpg` |
| Colors, fonts, panel and button styles | `src/styles/global.css` (the `@theme` block at the top) |
| The block, camera, panels, top bar, Traditional view | `src/styles/world.css` |

**Markdown cheat sheet:** `*italics*`, `**bold**`, `[link text](https://…)`, `## Heading`, `- bullet`. A blank line starts a new paragraph.

### Write a blog post by hand

```bash
npm run new-post "My Post Title"
```

That creates `src/content/blog/my-post-title.md` as a **draft**. Write it, preview it at `localhost:4322/blog/my-post-title`, then change `draft: true` → `draft: false` and push. (You can also copy `src/content/blog/_template.md`.)

Frontmatter fields (the block between the `---` lines):

```yaml
title: "Post title"
description: "One sentence for the list page and link previews."
pubDate: 2026-11-11
draft: false      # true = hidden on the live site
featured: false   # kept for the Blog API; the current design doesn't use it
tags: [product, ai]
```

### Add a project or teardown

Copy an existing file in `src/content/projects/` (or `src/content/teardowns/_template.md`) and rename it. The file name becomes the URL, and `order` controls its position on `/portfolio` (lower = first). To give a new project its own shop on Product Row, add a `shop({...})` entry in `src/data/world.ts`; otherwise its case study lights up the Product Row sign.

### Edit from the browser (no laptop setup)

On GitHub, open the repo and press the **.** (period) key. That opens a full editor in your browser. Edit a file, commit, and Netlify redeploys automatically.

### Publishing changes

```bash
git add -A
```

```bash
git commit -m "Update resume"
```

```bash
git push
```

Netlify sees the push and rebuilds the live site in about 1–2 minutes.

---

## 3. Deploying to Netlify (one-time setup)

1. **Push to GitHub.** Create an empty repo on GitHub (e.g. `personal-website`), then:
   ```bash
   git remote add origin https://github.com/arndiddi/<repo-name>.git
   ```
   ```bash
   git push -u origin main
   ```
2. **Import into Netlify.** Netlify → *Add new project* → *Import an existing project* → GitHub → pick the repo. Build settings are already in `netlify.toml`, so just click **Deploy**. (Don't use a `app.netlify.com/start/deploy?repository=…` link: that treats the repo as a template and makes a copy of it.)
3. **Turn on the contact form.** Netlify → your project → **Forms** → *Enable form detection*, then trigger a redeploy (*Deploys → Trigger deploy*). The `contact` form appears in the Forms tab.
   - The reCAPTCHA checkbox is built in: Netlify injects it automatically because the form has `data-netlify-recaptcha="true"`. No Google keys needed.
   - To get emails: **Forms → Form notifications → Add notification → Email notification** → your address.
4. **Add environment variables** (for the blog API). Netlify → **Project configuration → Environment variables**:

   | Key | Value |
   | --- | --- |
   | `BLOG_API_KEY` | A long random secret. Generate one with `openssl rand -hex 32`. |
   | `GITHUB_TOKEN` | A GitHub **fine-grained token**: GitHub → Settings → Developer settings → Fine-grained tokens → *Generate*. **Repository access:** only this repo. **Permissions:** *Contents → Read and write*. |
   | `GITHUB_REPO` | `arndiddi/<repo-name>` |
   | `GITHUB_BRANCH` | `main` |

   Then redeploy so the functions pick them up.
5. **(Optional) Custom domain:** Netlify → **Domain management**. The sitemap automatically uses whatever URL Netlify serves.

---

## 4. Blogging with Claude: the `/blog` command

The easiest way to write and manage posts. Type `/blog` in Claude Code (or just ask, e.g. "draft a blog post about…") and Claude writes the post with you, shows a preview, and saves, publishes, edits, unpublishes, or deletes it. **It never changes the site without your explicit yes** for that exact action.

It works in two modes and picks the right one automatically:

| | **Local mode** | **API mode** |
| --- | --- | --- |
| Where | Claude Code on this Mac, in this folder | Claude cloud sessions (claude.ai, phone, another computer) |
| How it saves | Edits `src/content/blog/<slug>.md` and pushes only that file with your GitHub login | Calls the Blog API below, which commits to GitHub |
| Key needed | None | `BLOG_API_KEY`, stored as a network secret on the cloud environment (never pasted in chat) |
| Preview | The real page at `localhost:4322/blog/<slug>`, plus a preview in chat | A preview in chat |

In cloud sessions, select the `arndiddi/personal-website` repo so the skill loads. The skill lives in `.claude/skills/blog/`.

---

## 5. Blog API

Create, edit, publish, and unpublish posts by calling an endpoint, from a script, a shortcut, Postman, or Claude (the `/blog` command uses it in cloud sessions).

**How it works:** the API saves each post as a Markdown file in `src/content/blog/` by **committing it to your GitHub repo**. That commit triggers a Netlify rebuild, so:

- GitHub keeps every post, with full history, whether written by hand or through the API.
- A new or edited post is live **about 1–2 minutes** after the call (the time a rebuild takes).
- In `npm run dev` (with no `GITHUB_TOKEN` in `.env`), the API writes to your local files instead, which is handy for testing.
- **Saving credits:** each live rebuild costs 15 of Netlify's 300 free monthly credits. Pushes that only touch hidden drafts (or `README.md`, `CLAUDE.md`, `.claude/`) skip the rebuild for free; see `scripts/netlify-ignore.mjs`. Publishing, unpublishing, and editing or deleting a live post still rebuild. The check compares each push with the commit that's live (published at `/build-info.json`), and Netlify's deploy log shows an `[ignore]` line explaining each decision. Pressing **Trigger deploy** on the live commit (for example after changing environment variables) always rebuilds.

**Auth:** every request needs your key in a header: `Authorization: Bearer <BLOG_API_KEY>` (or `x-api-key: <BLOG_API_KEY>`).

Below, `SITE` is your live URL (or `http://localhost:4322` locally) and `KEY` is your API key:

```bash
export SITE=https://your-site.netlify.app KEY=your-api-key
```

### Create a post: `POST /api/posts`

```bash
curl -X POST "$SITE/api/posts" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"title": "What I learned shipping my first AI feature", "description": "Three lessons from rolling out a generative AI tool at J&J.", "content": "## Lesson one\n\nWrite your **Markdown** here.", "tags": ["ai", "product"], "draft": true}'
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | |
| `description` | yes | One sentence, max 320 characters |
| `content` | yes | The post body, in Markdown |
| `slug` | no | The URL (`/blog/<slug>`). Made from the title if left out. |
| `draft` | no | Defaults to `false` (publishes). Send `true` to keep it hidden. |
| `featured` | no | Saved in the post; the current design doesn't use it |
| `tags` | no | List of strings |
| `pubDate` | no | `YYYY-MM-DD`. Defaults to today. |

Returns `201` with the slug and URL. Returns `409` if that slug already exists.

### Edit / publish / unpublish: `PATCH /api/posts/<slug>`

Send only the fields you want to change (any of `title`, `description`, `content`, `tags`, `draft`, `featured`, `pubDate`).

Publish a draft (also sets `pubDate` to today unless you pass one):

```bash
curl -X PATCH "$SITE/api/posts/what-i-learned-shipping-my-first-ai-feature" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"draft": false}'
```

Fix a typo in a published post (adds an "Updated" date automatically):

```bash
curl -X PATCH "$SITE/api/posts/what-i-learned-shipping-my-first-ai-feature" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"title": "What I learned shipping my first AI feature at J&J"}'
```

Unpublish (back to draft):

```bash
curl -X PATCH "$SITE/api/posts/what-i-learned-shipping-my-first-ai-feature" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"draft": true}'
```

### Delete a post: `DELETE /api/posts/<slug>`

Removes the file entirely (GitHub history still keeps the old version). To just hide a post, unpublish it instead.

```bash
curl -X DELETE "$SITE/api/posts/what-i-learned-shipping-my-first-ai-feature" -H "Authorization: Bearer $KEY"
```

### Read posts (drafts included)

All posts with their metadata:

```bash
curl "$SITE/api/posts" -H "Authorization: Bearer $KEY"
```

One post, including its Markdown:

```bash
curl "$SITE/api/posts/what-i-learned-shipping-my-first-ai-feature" -H "Authorization: Bearer $KEY"
```

### Errors

| Status | Meaning |
| --- | --- |
| `400` | Invalid body (the response lists what's wrong) or unknown field |
| `401` | Missing or wrong API key |
| `404` | No post with that slug |
| `409` | Slug already exists (POST), or the file changed on GitHub mid-save (retry) |
| `415` | Body wasn't sent as JSON |
| `502` | GitHub rejected the request (usually token permissions) |
| `503` | `BLOG_API_KEY` or GitHub variables aren't set on Netlify |

---

## 6. Project structure

```text
src/
  assets/headshot.jpg        Photo (auto-resized and optimized)
  components/                TopBar, Panel, PanelFooter, DraftBanner
  components/world/Block.astro  Draws the block and my room from src/data/world.ts
  content/
    blog/                    Blog posts (.md)
    projects/                Case studies (.md)
    teardowns/               Product teardowns (.md)
    interests/               Interest boxes for the objects in my room (.md)
  content.config.ts          Which frontmatter fields each folder uses
  data/
    site.ts                  Name, links, status, top bar, welcome card, page descriptions
    resume.ts                Resume entries
    about.ts                 Bio, facts, product principles, which room object opens which box
    world.ts                 The pixel art manifest: every place, prop, and room object
  layouts/World.astro        The one layout: <head>, top bar, the block (kept between pages), the camera, the panel
  scripts/world.ts           Traditional view, welcome card, active place, Escape to close
  lib/
    content.ts               Sorting + draft filtering
    api/                     Blog API: auth, validation, GitHub storage
  pages/                     One file per route (incl. pages/api/posts/)
  styles/global.css          Design tokens (palette, fonts) and component classes
  styles/world.css           The block, camera, panels, mobile bottom sheets, Traditional view
public/
  Arnav_Diddi_Resume.pdf     Download on /resume
  fonts/                     Departure Mono (pixel font, self hosted, with its license)
scripts/new-post.mjs         `npm run new-post "Title"`
scripts/netlify-ignore.mjs   Skips Netlify builds for draft-only changes
.claude/skills/blog/         The `/blog` command for Claude
netlify.toml                 Build settings for Netlify
```

Every page is pre-built to static HTML (fast and free to host). Only `/api/posts` runs as a Netlify Function.

---

## 7. The Block: art, sprites, and the camera

All of the pixel art is **placeholder** right now: flat rectangles in the final palette. Everything on the map comes from one file, `src/data/world.ts`, on a 480 by 270 grid (the block is one scene, my room on `/about` is a second one).

- **Swap in real art (no code changes):** export a PNG at the entry's exact `width` and `height`, put it in `public/sprites/`, and set `sprite: '/sprites/<file>.png'` on that entry. The placeholder shapes are ignored once `sprite` is set. Pixel art scales up crisply (whole number scales on desktop).
- **Places vs. props:** an entry with a `route` is a **place** (a real link, with an outline, a name tag on hover or keyboard focus, and a pulsing white dot). An entry without one is a **prop** (scenery, no dot, hidden from screen readers).
- **Name tags:** `label` is the name, `hint` says what opens there (it's also the link's accessible name), `caption` is one line in my voice.
- **Dots:** every place gets one in its middle; set `hotspot: [x, y]` to move it (usually onto the door).
- **Signs:** a shape with `text` is a sign in the pixel font. `$status` shows the project's status; `when: 'noPosts'` or `'noTeardowns'` shows a sign only while nothing is published.
- **My room:** `room` in `world.ts`. Each object links to `/about#<section>`, and `interestObject` in `src/data/about.ts` says which object opens which interest box. `roomWindow` is the Brownstone window the camera pushes into.
- **The camera** (in `src/layouts/World.astro`) frames the active place to the left of the panel, eases about 400 ms between places, and fits the whole room beside the panel on `/about`. It stays still for visitors who prefer reduced motion. Escape closes a panel and returns to `/`.
- **Phones:** below 820 pixels wide, panels become bottom sheets and the block pans sideways (with a "Swipe to look around" hint) when it would be too small to tap.

### Writing rules for visible copy

No hyphens, en dashes, or em dashes in anything a visitor sees: pages, `src/data/*.ts`, Markdown, name tags, signs, alt text, and page titles and descriptions. Write date ranges as "Aug 2025 to Dec 2025". Code, file names, URLs, slugs, and CSS classes are exempt. Keep the phone number off the site (it's only in the PDF), and keep anime to its object in my room.
