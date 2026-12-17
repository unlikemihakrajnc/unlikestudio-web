---
name: Unlike Studios
description: Slovenian creative agency for short-form video, social media and Meta ads. Loud orange condensed type on near-black, quiet light-grey reading sections.
colors:
  signal-orange: "#eb5624"
  ink-black: "#0d0c0e"
  paper-grey: "#f3f3f2"
  white: "#ffffff"
  graphite-text: "#656565"
  ash-grey: "#969696"
  night-blue: "#262157"
  black-stroke: "#29282a"
  stroke-light: "#dbdbdb"
  fill-grey: "#e7e7e7"
  acid-lime: "#dcff5f"
typography:
  display:
    fontFamily: "Futura Condensed, Arial, sans-serif"
    fontSize: "7rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Futura Condensed, Arial, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Futura Condensed, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Quicksand, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-geist:
    fontFamily: "Geist, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Quicksand, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    letterSpacing: "0.05em"
  button:
    fontFamily: "Quicksand, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  heading-base:
    fontFamily: "Anton, sans-serif"
    fontSize: "160px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-3px"
rounded:
  badge: "1rem"
  icon: "6px"
  card: "3rem"
  pill: "120px"
  nav-pill: "360px"
spacing:
  gutter: "15px"
  container: "1390px"
  section-y: "5rem"
  section-y-tablet: "60px"
  section-y-mobile-l: "50px"
  section-y-mobile: "40px"
  grid-gap: "3rem"
  card-gap: "16px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "1rem"
  button-nav:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-grey}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "18px 24px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.nav-pill}"
    padding: "0.5rem 16px"
  nav-link-current:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.nav-pill}"
  service-badge:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-grey}"
    rounded: "{rounded.badge}"
    padding: "0.5rem 0.75rem"
  project-card-image:
    rounded: "{rounded.card}"
  service-card:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.white}"
    padding: "2.625rem 2.625rem 1.375rem"
  service-card-hover:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink-black}"
---

# Design System: Unlike Studios

> This file describes the design **as migrated 1:1 from Webflow**. The source of truth for every
> value is the original stylesheet `public/webflow/css/unlikestudios-a9758c.webflow.shared.a60c02d4e.css`
> (CSS variables on `:root`: `--primary-color`, `--black-color`, `--bg-color` …). New work reuses its
> classes; it never restyles them. How to add content: [AGENTS.md](AGENTS.md).

## Overview

**Creative North Star: "The Loud Studio Wall"**

The site is a studio wall in two moods. The dark rooms (hero, "Naši projekti", the closing call to action, footer) are near-black with huge orange condensed type set like a poster: `UNLIKE ANYONE ELSE`, `KDO SMO?`, `LET'S CREATE SOMETHING UNLIKE`. The light rooms (about, services, testimonials, project write-ups) are a warm paper grey where black condensed headlines and small rounded body text do the reading. The page alternates between the two, and every section starts on a hard 1px black rule, like panels butted together.

The personality is cheeky and confident ("Nismo za vsakega. Smo za tiste, ki si želijo nekaj UNLIKE."). Hierarchy comes from scale and the single orange, not from decoration: no gradients, no glass, almost no shadows. The work itself (portrait video stills, client photos, YouTube embeds) is shown in big rounded frames. The mascot (a camera character holding the orange "U") is the only illustration and belongs to the hero and brand moments.

Motion is part of the identity: headings rise and un-skew into place, blocks slide up 100px and fade in as they enter, buttons swap their label and arrow on hover, the client logos drift endlessly, team photos are revealed by an orange curtain, counters roll like an odometer.

**Key Characteristics:**
- One accent, Signal Orange (#eb5624), on near-black or paper grey; nothing else competes.
- Poster-scale condensed uppercase headlines (Futura Condensed ExtraBold), friendly rounded small text (Quicksand).
- Sections are full-width bands separated by a 1px black top border, alternating dark and light.
- Pill buttons and pill nav links; generous 3rem radius on project images; square-cornered service tiles.
- Big entrance motion on headings and blocks, timed 1000 ms with an outQuart ease.

## Colors

A two-mood palette: Ink Black and Paper Grey grounds, one hot orange accent, greys for secondary text.

### Primary
- **Signal Orange** (#eb5624, `--primary-color`): the brand. Display headlines on dark grounds (hero, inner-page heroes, CTA), highlighted words inside black headlines ("UNLIKE", "konča z vidnimi rezultati"), primary and nav buttons, service badges on project pages, the hover state of service cards, team names, the client logos (supplied pre-coloured orange) and the curtain in the team-photo reveal.

### Neutral
- **Ink Black** (#0d0c0e, `--black-color`): dark section grounds (`.section.bg-black`, `.inner-hero`, `.cta`, footer), headline and body colour on light grounds, service cards at rest, the open mobile menu.
- **Paper Grey** (#f3f3f2, `--bg-color`): page and light-section ground; text colour on orange buttons and badges; the fixed project-page navbar once scrolled.
- **White** (#ffffff, `--white-color`): nav links and small titles on dark grounds, current nav pill, footer links.
- **Graphite Text** (#656565, `--gray-color`): secondary text on light grounds (testimonial roles, "Storitve katere smo izvedli").
- **Ash Grey** (#969696, `--gray-light`): footer labels ("E-mail", "Strani:").
- **Black Stroke** (#29282a, `--black-stroke`): divider lines on dark grounds (footer rule).
- **Stroke Light / Fill Grey** (#dbdbdb / #e7e7e7): hairlines and quiet fills inherited from the template; rarely visible.
- **Night Blue** (#262157, `--blue-color`): the default body text colour from the template. Almost every visible text sets its own colour, so treat it as a fallback, not a brand colour.

### Tertiary (template leftovers, do not introduce)
- **Acid Lime** (#dcff5f, `--green`): default `.primary-button` fill from the template; every live button overrides it with `.primary-color`. `--pink-tint`, `--yellow-tink`, `--blue-tint`, `--whisper-gray`, `--vanilla-dust` are unused.

### Named Rules
**The One Orange Rule.** Orange is the only chromatic colour on any screen. A second accent (lime, blue, pink) is never introduced, even though the template variables exist.

**The Two Grounds Rule.** A section is either Ink Black or Paper Grey. Orange is for type, buttons, badges and hover, never a full-section ground.

## Typography

**Display Font:** Futura Condensed ExtraBold (self-hosted, `Futura Condensed`, weight 700; fallback Arial)
**Body Font:** Quicksand variable 300–700 (self-hosted; fallback Arial) for labels, nav, buttons, descriptions
**Secondary body:** Geist 300–700 (self-hosted from Google Fonts) for `body` default text and testimonials
**Base heading face:** Anton (self-hosted) is the `h1–h6` default from the template, but nearly every heading class overrides it to Futura Condensed. **Team names** use `Futura` (regular .ttc).

**Character:** a shouting poster face against a soft, round, friendly sans. The contrast is the brand voice: bold claim, easy explanation.

### Hierarchy
- **Display** (Futura Condensed 700, `.primary-title`: 7rem → 8rem ≥1280px, 5rem ≤991px, 10vw ≤767px; line-height 1.25; −0.03em; uppercase via content): hero and inner-page heroes, orange on black. CTA title `.primary-white-title.cta` is 7.5rem → 4.375rem → 3.5rem → 3.1rem.
- **Headline** (Futura Condensed 700, `.secondary-title`, uppercase, −0.02em; `.works` 64px → 3.5rem → 3rem; `.what-they-say` 4rem → 3rem → 2rem; project title 5.375rem ≥1280px): section headlines.
- **Statement** (Futura Condensed 700, `h4.taitle`: 56px → 50px → 3.5rem → 2rem, −0.03em): the big black sentences on light grounds, with an orange `.highlighted-text` span.
- **Title** (Futura Condensed 700, `.small-title`, `h5/h6` 24–32px; `.small-title.capitalize` 2rem uppercase): card titles, project section titles ("CILJI STRANKE").
- **Body** (Quicksand 400, `.description-regular` 16px / 1.5; Geist 400 `.small-title.slide` 1rem / 1.5 centred for testimonials; `.project-post` inherits 20px Geist): reading text. Keep lines under ~75ch.
- **Label** (Quicksand 600, `.section-title-text` 1.25rem, 0.05em, uppercase, with an orange dot before it): section eyebrows ("O NAS", "NAŠI PROJEKTI", "REVIEWS"). Nav links: Quicksand 600 16px uppercase.

### Named Rules
**The Uppercase Shout Rule.** Display, headline and eyebrow text is uppercase (by CSS or by content). Body text never is.

**The No-New-Faces Rule.** Only Futura Condensed, Quicksand, Geist, Anton and Futura exist. No new font is loaded.

## Layout

- **Container:** `.container` max 1390px, centred, 15px side padding. The navbar uses `.auto-container` (Webflow `w-container`).
- **Sections:** full-width `.section` bands, Paper Grey by default, `border-top: 1px solid #000`, vertical padding 5rem → 60px (≤991) → 50px (≤767) → 40px (≤479). Dark variants: `.bg-black`, `.inner-hero` (170px top for the fixed navbar → 160 / 150 / 140px), `.cta` (100px → 80 / 70 / 60px), `footer.section.footer`.
- **Breakpoints (Webflow):** desktop >991px, tablet ≤991px, mobile landscape ≤767px, mobile ≤479px; one extra step ≥1280px for display sizes.
- **Grids:** project grid 3 columns, 3rem column gap, 40px row gap → 2 columns (16px / 30px) ≤991 → 1 column ≤479. On /project a row of three alternates with a full-width 2.35:1 card, starting with the row of three (which stays down to 768px). Services grid 2 columns, 16px gap → 1 column ≤767. Project gallery 3 columns, 12px gap → 2 columns, 8px gap ≤767. Section headers are a two-sided row: eyebrow left, headline right-aligned (`.hero-inner-title-wrap`).
- **Project page:** a vertical stack of content rows (`.project-bottom-flex-box`, 60px → 40 / 30 / 24px gap); each row is title left, content right (`.project-single-content-box`, wraps to a column on tablet).
- **Navbar:** fixed to the top, transparent over dark heroes with a black bottom border; on scroll it fills and the logo swaps white → black. Project pages use the light variant (black logo, fills Paper Grey on scroll). Collapses to a full-height black menu at ≤991px.

### Named Rules
**The Hard Seam Rule.** Every section begins with the 1px black top border. Sections butt together; there is no floating card section, no gap between bands.

## Elevation & Depth

Flat. Depth comes from the dark/light alternation and from overlap (the fixed navbar over the hero, the mascot cut out against the black hero). There are no card shadows in use; the only shadows in the stylesheet belong to Webflow defaults (lightbox, slider dots) and the template. Hover feedback is colour and scale, not lift.

### Named Rules
**The Flat Poster Rule.** No drop shadows, glows, blurs or gradients on new components. If something must stand out, make it orange or bigger.

## Shapes

- **Pills** (120px radius) for buttons; 360px pills for nav links (the current page is a white pill with black text).
- **Big soft frames** (3rem radius, `overflow: hidden`) on project card images; on mobile the image becomes a fixed 17.5rem tall crop.
- **Badges** (1rem radius) for project services.
- **Square** service tiles (no radius) that turn orange on hover.
- **Small rounded square** (6px) icon box inside buttons, holding the diagonal arrow icon.
- Circular dots: the orange dot before section eyebrows; round slider pagination.

## Components

### Buttons
Tactile and loud: an orange pill whose label is a two-line mask.
- **Shape:** full pill (120px), 1px border `#fff3`.
- **Primary** (`.primary-button.primary-color`): Signal Orange ground, white uppercase Quicksand 600 1rem label, 1rem padding, a 24px icon box with the diagonal arrow (`Button Icon Image.svg`).
- **Hover:** the label slides up 100px and its copy slides in from below; the arrow exits top-right while its copy enters from bottom-left (500 ms, outQuart). Webflow animates migrated buttons; buttons added later get the same motion from `public/site/motion.css`.
- **Nav button** (`.nav-button`, "Kontakt"): same pill, 18px × 24px padding, Paper Grey text.
- Markup to copy: any `<a class="primary-button primary-color w-inline-block">` in `src/pages/project.astro` (hero). Remove its `data-w-id` and inline styles when reusing it.

### Chips (service badges)
- **Style:** Signal Orange ground, Paper Grey Quicksand text 1.125rem (0.875rem ≥1280px, 1rem on mobile), 1rem radius, 0.5rem × 0.75rem padding, wrapping row with 1rem gap.
- **Cover badge** (`.project-card-badge` in `ProjectCard.astro`): a smaller chip (1rem, 0.875rem ≤991px) in the top right corner of project card images. Only two texts: "Video produkcija" (horizontal projects) and "Družbena omrežja" (the rest).
- The service badges are used only for "Storitve katere smo izvedli" on project pages. Text must match a service name from `src/data/services.ts`.

### Cards / Containers
- **Project card** (`ProjectCard.astro`): portrait image in a 3rem-radius frame (image scales to 1.05 on hover over 1 s), title below in Futura Condensed 2rem uppercase: white on the black home section, orange on /project. Horizontal video projects (`coverWide`) get a full-width 2.35:1 card on /project (16:9 on mobile) with a 3rem title.
- **Service card** (`ServiceCards.astro`): Ink Black tile, min-height 30rem, centred Futura Condensed title and Quicksand description; on hover the tile turns Signal Orange and text turns black.
- **Team card** (`TeamCards.astro`): portrait photo revealed by three orange columns collapsing (the "Image show effect"), first name and last name stacked in orange Futura 3rem (2rem mobile), position below.
- **Testimonial slide** (`TestimonialSlides.astro`): centred Geist 1rem text, optional bold pull-quote line, author in uppercase black Quicksand, role in Graphite Text. Webflow slider with arrows and round dots.

### Inputs / Fields
None. Contact is by e-mail and phone links (`/contact`), no forms. Adding a form needs a form backend (Webflow forms no longer work after the migration).

### Navigation
- Logo left (white on dark pages, black on project pages, `max-height: 4rem` → 2.5rem on mobile), three pill links centre (Domov, O nas, Projekti), orange "Kontakt" pill right.
- Links: Quicksand 600 16px uppercase, white; current page = white pill with black text.
- Mobile/tablet (≤991px): hamburger opens a full-height Ink Black menu; body scroll locks while open.
- Footer: Ink Black, white "U." logo, contact block (E-mail, Telefon), "Strani:" and "Socialna omrežja:" link columns in white uppercase (hover slides right 10px), a Black Stroke rule, copyright line.

### Signature: poster headings with highlighted word
A black Futura Condensed statement on Paper Grey with one orange uppercase word or phrase (`<span class="highlighted-text">UNLIKE</span>`), animated in with the heading rise. Use it for section statements, one per section.

### Signature: client logo strip
An endless left-drifting row of orange client logos (40 s per loop) between the about block and the projects. Logos are orange on transparent; add them in `src/data/clients.ts`.

### Signature: counters
Odometer-style rolling numbers (`57+ projektov`, `videov`, `ogledov`) in Futura Condensed 6rem with a big "+". The digits are hard-coded columns in `src/pages/index.astro` and `about.astro`; changing a number means changing the digit columns.

## Do's and Don'ts

### Do:
- **Do** build new sections from existing classes: `section` > `container`, `.section-title` eyebrow + `.secondary-title` headline, `.primary-button.primary-color`, `.project-grid`, `.service-grid`.
- **Do** keep every section a full-width band with the 1px black top border, Ink Black (#0d0c0e) or Paper Grey (#f3f3f2).
- **Do** use Signal Orange (#eb5624) for the one thing to look at: the display headline, the highlighted word, the button.
- **Do** write headlines short and uppercase; let Quicksand body copy carry the explanation.
- **Do** frame work images with the 3rem radius and real client imagery (video stills, photos); portrait covers for projects.
- **Do** give new elements the house motion with `data-reveal` / `data-reveal-heading` (1000 ms outQuart) and check `prefers-reduced-motion`.
- **Do** check every change at 1440, 991, 768 and 390px; the Webflow breakpoints are 991 / 767 / 479.

### Don't:
- **Don't** edit `public/webflow/**` or rename Webflow classes; the CSS and the animations depend on the exact markup.
- **Don't** add a second accent colour (the template's lime #dcff5f, pinks or blues) or gradients.
- **Don't** add drop shadows, glassmorphism or blurred backgrounds; the system is flat.
- **Don't** set body text in Futura Condensed or headlines in Quicksand.
- **Don't** put orange text on orange, or white body text on Paper Grey.
- **Don't** add new fonts, icon sets or a CSS framework (Tailwind, Bootstrap).
- **Don't** add stock photography; the site shows Unlike Studios' own work and clients.
