import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects (case studies) — one Markdown file per project in src/content/projects/.
 * The file name is the URL slug: cubo-golf.md -> /projekti/cubo-golf
 * All content lives in the frontmatter; see AGENTS.md → "Add a project".
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** Big title in the project hero (and the card title on /project). */
    title: z.string(),
    /** One- or two-sentence intro under the title. */
    tagline: z.string(),
    /** Badges under "Storitve katere smo izvedli". Use the service names from src/data/services.ts. */
    services: z.array(z.string()).min(1),
    /** Position in the /project grid (1 = first). */
    order: z.number(),
    /** Shown in the "Naši projekti" grid on the home page (keep exactly 3 featured). */
    featured: z.boolean().default(false),
    /** Position in the home grid when featured (1 = first). */
    featuredOrder: z.number().optional(),
    /** true = not published: no page, no card, not in the sitemap. Set back to false to publish. */
    hidden: z.boolean().default(false),
    /** Card image, 4:5-ish portrait. Put files in public/images/. */
    cover: z.string(),
    /** Horizontal image (2.35:1, ~2600px wide). With it the project gets a full-width card on /project. */
    coverWide: z.string().optional(),
    coverAlt: z.string().optional(),
    coverSrcset: z.string().optional(),
    coverSizes: z.string().optional(),
    /** Card title if it should differ from `title`. */
    cardTitle: z.string().optional(),
    seo: z.object({
      title: z.string(),
      description: z.string().optional(),
      ogTitle: z.string().optional(),
      ogDescription: z.string().optional(),
      ogImage: z.string().optional(),
    }),
    /** Keep for migrated pages; new projects can omit it. */
    webflowPageId: z.string().optional(),
    /** Text blocks in order (CILJI STRANKE, NAŠA REŠITEV, REZULTATI). Body is Markdown. */
    sections: z.array(z.object({ title: z.string(), body: z.string() })),
    videosTitle: z.string().default('NAŠI IZDELKI'),
    /**
     * YouTube embeds (16:9), in order. An item with only `label` renders a bold text line between videos
     * (e.g. "(VERTIKALNI)" / "HORIZONTALEN VIDEO:").
     */
    videos: z
      .array(z.union([z.object({ youtubeId: z.string(), title: z.string().default('') }), z.object({ label: z.string() })]))
      .default([]),
    /** Optional photo grid (e.g. FOTOGRAFIJE, GRAFIČNI MATERIAL). */
    gallery: z
      .object({
        title: z.string(),
        images: z.array(z.object({ src: z.string(), alt: z.string().default('') })),
      })
      .optional(),
  }),
});

export const collections = { projects };
