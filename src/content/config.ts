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

export const collections = { guides, core };
