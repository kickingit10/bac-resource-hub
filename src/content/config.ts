import { defineCollection, z } from 'astro:content';

const AUDIENCE_SLUGS = ['families', 'personal', 'coaches', 'teachers', 'kids'] as const;

// Spoke guides. Subfolder per audience (id = "families/some-guide").
const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    audience: z.enum(AUDIENCE_SLUGS),
    lastUpdated: z.coerce.date(),
    related: z.array(z.string()).default([]), // ids of related guides, e.g. "personal/plan-your-year"
    affiliateCtaText: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// The shared engine: the definitive "how to use your Big A## Calendar".
const core = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lastUpdated: z.coerce.date(),
    affiliateCtaText: z.string().optional(),
  }),
});

// Rich per-audience hub pages (one entry per audience slug, id = the slug).
// When an entry exists, /[audience]/ renders it as the flagship; otherwise a shell.
const hubs = defineCollection({
  type: 'content',
  schema: z.object({
    audience: z.enum(AUDIENCE_SLUGS),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.coerce.date(),
    affiliateCtaText: z.string().optional(),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, core, hubs };
