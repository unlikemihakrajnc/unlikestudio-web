# AGENTS.md — Unlike Studios website

Instructions for AI agents (Claude Code, Cursor, Codex …) and people editing this site.
Read this file and **[DESIGN.md](DESIGN.md)** before changing anything.

The site is a 1:1 migration of the Webflow site www.unlikestudios.io to [Astro](https://docs.astro.build).
Language of all content: **Slovenian** (`lang="sl"`). Keep the tone short, confident, a little cheeky.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321 (use `astro dev --background` from an agent)
npm run build     # static site -> dist/  (must pass before you finish)
npm run preview   # serve dist/
npm run images    # WebP variants of project images (runs automatically before dev/build)
npx prettier --write "src/**/*.{astro,ts}"
```

Done = `npm run build` passes with no errors, and you looked at the changed page at 1440px, 768px and 390px.

## How the site is built (read once)

| Path | What it is |
| --- | --- |
| `src/content/projects/*.md` | **Case studies** (one file per project, all content in frontmatter). File name = URL: `cubo-golf.md` → `/projekti/cubo-golf`. Schema: `src/content.config.ts`. |
| `src/data/services.ts` | "Naše storitve" cards on the home page (also the names used for project service badges). |
| `src/data/testimonials.ts` | "Kaj pravijo naše stranke" slider (home + o nas). |
| `src/data/team.ts` | "Ekipa" cards on /about. |
| `src/data/clients.ts` | Client logo strip on the home page. |
| `src/data/site.ts` | Site name, URL, e-mail, phone, socials, default share image. |
| `src/pages/*.astro` | Pages: `index` (/), `about` (/about), `project` (/project), `contact` (/contact), `404`, `projekti/[slug]` (project template). |
| `src/components/` | `Navbar`, `Footer`, `ProjectCard`, `ServiceCards`, `TestimonialSlides`, `TeamCards`, `ClientLogos`. |
| `src/layouts/BaseLayout.astro` | `<head>` (SEO, Open Graph, JSON-LD, canonical), Webflow CSS + runtime. |
| `public/images/` | All images (original Webflow files, names kept). Add new images here. |
| `public/webflow/` | **Vendor. Never edit.** The original Webflow CSS and JS (jQuery + webflow.js). |
| `public/site/motion.{js,css}` | Motion for content added after the migration (see "Animations"). |
| `public/fonts/` | Self-hosted Anton + Geist (latin + latin-ext). |

### Rules that keep it 1:1

1. **Never edit `public/webflow/**`.** Styling comes from the original Webflow CSS. Use its existing classes (see DESIGN.md → Components). If you truly need new CSS, add a small `<style>` in the component that needs it and keep to the DESIGN.md tokens.
2. **Never remove or change `data-w-id`, `data-wf-page`, `data-wf-site`, or the inline `style="…opacity:0…transform…"` attributes** on migrated markup. They are the Webflow animations' start states; webflow.js animates them by id.
3. **Do not rename URLs.** `/about`, `/project`, `/contact`, `/projekti/<slug>` are indexed by Google. New pages: lowercase Slovenian slugs, no trailing slash. If a URL must change, add a redirect (see SEO).
4. Content goes in `src/content` / `src/data`, not hard-coded in pages, wherever a data file exists.
5. Copy is Slovenian. Headings in the design are UPPERCASE through CSS — write them in normal case unless the existing entry is uppercase.

## Recipes

### Add a project (case study)

1. Put images in `public/images/`: a **cover** (portrait, ~600×750 or larger, `.webp`), optional gallery photos (`.jpg`/`.webp`). Use lowercase, hyphenated names, e.g. `novastranka-cover.webp`.
2. Copy `src/content/projects/ofem.md` to `src/content/projects/<slug>.md` (slug = lowercase, hyphens, no diacritics: `točka 213` → `tocka-213`).
3. Fill the frontmatter:

```yaml
---
title: "Ime stranke"                       # hero title + card title
tagline: "Ena ali dve povedi o stranki."   # under the title
services:                                  # badges; reuse names from src/data/services.ts
  - "Video vsebina kratkega formata"
  - "Social media management"
order: 20                                  # position on /project (1 = first)
featured: false                            # true = on the home page (keep exactly 3 featured, set featuredOrder 1-3)
cover: "/images/novastranka-cover.webp"
coverWide: "/images/novastranka-wide.webp" # optional, only for horizontal video projects: full-width card on /project
coverAlt: "Ime stranke – Unlike Studios"
seo:
  title: "Ime stranke - Unlike Studios"    # pattern used by every project
  description: "1–2 sentences, ≤ 160 characters."
  ogImage: "/images/novastranka-cover.webp"
sections:                                  # Markdown bodies; keep these three titles
  - title: "CILJI STRANKE"
    body: |
      Kaj je stranka želela doseči.
  - title: "NAŠA REŠITEV"
    body: |
      Kaj smo naredili. **Krepko** in seznami so dovoljeni:

      - prva točka
      - druga točka
  - title: "REZULTATI"                     # optional, only with real numbers
    body: |
      Več kot 100K ogledov …
videosTitle: "NAŠI IZDELKI"
videos:                                    # YouTube ids (the part after /embed/ or watch?v=)
  - youtubeId: "aiND4UO4MWc"
    title: "Kratek opis videa"
  - label: "HORIZONTALEN VIDEO:"           # optional bold line between videos
gallery:                                   # optional
  title: "FOTOGRAFIJE"                     # or "GRAFIČNI MATERIAL"
  images:
    - src: "/images/novastranka-01.jpg"
      alt: "Ime stranke – Unlike Studios"
---
```

4. `webflowPageId` is only for migrated pages — leave it out for new projects.
5. The card appears on `/project` automatically. The grid alternates: a row of three normal projects, then one full-width project (has `coverWide`); each group is sorted by `order`. Renumber `order` if you insert in the middle. Keep three normal projects per wide one, otherwise the last row has gaps. `coverWide` is a clean horizontal still (no subtitles), cropped to 2.35:1, at least 1600px wide. The badge on the cover is automatic: "Video produkcija" with `coverWide`, "Družbena omrežja" without.
6. If you add the client's logo to the home strip, see below.
7. `npm run build` (it first runs `scripts/optimize-images.mjs`, which writes 480/800/1200px WebP variants of the cover and gallery images to `public/images/opt/`; the card and gallery pick them up automatically), then check `/project` and `/projekti/<slug>` at 1440 / 768 / 390.

### Hide a project

Add `hidden: true` to its frontmatter: no page, no card on `/project` or the home page, not in the sitemap. Delete the line (or set `false`) to publish it again. The grid on `/project` reflows by itself, so check the rows still come out in threes.

### Change the 3 projects on the home page

Set `featured: true` + `featuredOrder: 1|2|3` on exactly three projects, and `featured: false` on the rest.

### Add / edit a service, testimonial, team member or client logo

Edit the array in the matching `src/data/*.ts` file — order in the array = order on the page.

- **Testimonial:** `headline` (optional bold quote), `body` (HTML allowed, `<br />` for line breaks), `author`, `role`. `image` is required by the type but hidden by the design — reuse an existing one.
- **Team member:** photo in `public/images/` (portrait), `firstName`, `lastName` (rendered on two lines), `position`. For `revealId`, reuse any existing member's id — webflow.js animates every element with that id (`[data-w-id="id"]`).
- **Client logo:** orange (#eb5624) logo on a transparent background, `.webp`, ~600px wide. Add `{ name, src }` to `clients.ts`. Crop away transparent margins: the gap between logos is measured from image edge to image edge.
- **Service:** `{ title, description }`. The grid is 2 columns on desktop, so keep an even count.

### Add a new section or page

- Compose it from existing classes in the Webflow CSS: `section` > `container` > content, headings `h1–h6`, `.secondary-title`, `.section-title-text`, `.primary-button primary-color`, etc. Copy a similar section from an existing page and change its content. DESIGN.md lists the patterns.
- A new page: create `src/pages/<slug>.astro`, wrap it in `<BaseLayout title description wfPage="68c991d46bc0c4704d1d42ad">` (reuse the /about page id), add `<Navbar />` and `<Footer />` inside `<div class="page-wrapper">`, and add the link to Navbar/Footer if it belongs in the menu.

### Animations

- Migrated elements animate through webflow.js. Leave their `data-w-id` and inline start styles alone.
- **New elements** (copied markup without a working Webflow id, or brand-new markup): remove the copied `data-w-id` and the inline `style="opacity:0;transform…"`, then use:
  - `data-reveal` (+ optional `data-reveal-delay="300"`) — slide up + fade in on scroll, 1 s outQuart, same as Webflow.
  - `data-reveal-heading` on an `.animation-content-wrap` — the heading skew-and-rise.
  - Buttons (`.primary-button`, `.nav-button`) without `data-w-id` get the text/arrow swap on hover automatically (`public/site/motion.css`).
- Respect `prefers-reduced-motion` (motion.js already does).

## SEO (do not regress)

- Every page passes `title` + `description` to `BaseLayout`. Pattern: `"<Page> – Unlike Studios"` for pages, `"<Client> - Unlike Studios"` for projects. Description 120–160 characters, Slovenian.
- `BaseLayout` writes canonical, Open Graph, Twitter, `og:locale=sl_SI` and JSON-LD (Organization on home, CreativeWork + BreadcrumbList on projects). Absolute URLs come from `site` in `astro.config.mjs`.
- `sitemap-index.xml` is generated at build time; `public/robots.txt` points to it.
- One `h1` per page where the original has one. Every content image needs a meaningful `alt`.
- **Redirects:** if a URL ever changes, add it to `redirects` in `astro.config.mjs` (`'/old': '/new'`), and to the host's redirect rules when deploying.

## Performance & accessibility (do not regress)

Lighthouse (mobile, production build `npm run build && npm run preview` — never measure `npm run dev`): performance 90+, accessibility, best practices and SEO ~100.

- **Images:** every content image needs a meaningful Slovenian `alt` (describe what is shown, e.g. "Maskota Unlike Studios na rolki s kavo v roki"). Only purely decorative icons (arrows, button icons, hamburger, close) keep `alt=""`.
- Above-the-fold images (the LCP): `loading="eager"` + `fetchpriority="high"` + `width`/`height`. Everything else `loading="lazy"`. Give `sizes` the real rendered width, never `100vw` for small images.
- No new `.png`/`.jpg` heavier than needed: use `.webp`.
- **Fonts:** Futura Condensed and Quicksand are served as WOFF2 from `public/fonts/` (overriding the Webflow .ttf in `fonts.css`) and preloaded in `BaseLayout`.
- **Scripts:** the Webflow runtime loads with `defer`. Don't add render-blocking scripts in `<head>`.
- **Headings:** the Webflow tags don't follow a logical order, so the outline is fixed with `aria-level` (no visual change). New headings: pick the tag for the look and set `aria-level` for the outline (h1 → 2 → 3).
- **Counters:** the odometer digit columns are `aria-hidden="true"`; the real value sits in a `<span class="sr-only">50+</span>` before them. Update both when a number changes.

## Don'ts

- Don't add Tailwind, a UI framework or a CSS reset — they will fight the Webflow CSS.
- Don't "modernise" the markup (removing wrappers, renaming classes): the CSS and animations depend on the exact structure.
- Don't hot-link images from `cdn.prod.website-files.com`; the Webflow CDN goes away when the Webflow plan ends.
- Don't add Google Fonts `<link>`s; fonts are self-hosted in `public/fonts/`.
