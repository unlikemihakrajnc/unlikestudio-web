# Unlike Studios — website (Astro)

1:1 migration of [www.unlikestudios.io](https://www.unlikestudios.io) from Webflow to Astro.
Same markup, same CSS, same animations, same URLs and SEO, now as a static site you own.

- **Editing content / working with AI agents:** read [AGENTS.md](AGENTS.md).
- **Design system (colours, type, components, rules):** [DESIGN.md](DESIGN.md).

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
```

## Deploying

`dist/` is plain static HTML. Any static host works (Cloudflare Pages, Netlify, Vercel, Nginx).

- Build command `npm run build`, output directory `dist`, Node 22+.
- Pages are emitted as `about.html`, `projekti/cubo-golf.html` …; the host must serve `/about` from `about.html`
  without redirecting to a trailing slash (Cloudflare Pages, Netlify and Vercel do this by default).
- Point `www.unlikestudios.io` at the new host and redirect the apex domain `unlikestudios.io` to `www`, as Webflow did.
- After the switch: submit `https://www.unlikestudios.io/sitemap-index.xml` in Google Search Console.

## What changed vs Webflow (all invisible)

- Images, CSS and the Webflow JS runtime are self-hosted (`public/`), no Webflow CDN.
- Google Fonts (Anton, Geist) are self-hosted (GDPR, faster).
- Added: canonical URLs, `og:url`, `og:locale`, Twitter images on project pages, JSON-LD
  (Organization, CreativeWork, BreadcrumbList), `sitemap-index.xml`, `robots.txt` sitemap line,
  `noindex` on the 404 page, alt text on client logos, `loading="lazy"` on YouTube embeds.
- Projects, services, testimonials, team and client logos are data files instead of hand-placed Webflow elements.
