# Big A## Calendar — Owner's Guide (resource hub)

Independent, free, SEO-first resource library teaching people how to actually use the Big A##
Calendar (the 1-6-4 system). Static Astro site, hub-and-spoke architecture, affiliate-supported.

> This is the Session-4 **engine**: the shared "how to use your calendar" core + the hub-and-spoke
> shell for five audiences (families, personal, coaches, teachers, kids). Audience flagship guides
> come in Session 5.

## Stack
Astro (static) · Markdown content collections · `@astrojs/sitemap` · deploy on Vercel.

## Commands
```bash
npm install      # install deps
npm run dev      # local dev at http://localhost:4321
npm run build    # production build -> dist/  (must pass before deploy)
npm run preview  # preview the production build
```

## Structure
- `src/config/site.ts` — site copy + the five audience definitions (single source of truth)
- `src/config/affiliate.ts` — **the one place** the affiliate URL/disclosure lives (Shopify Collabs)
- `src/content/core/` — the engine guide (the definitive "how to use your calendar")
- `src/content/guides/<audience>/` — spoke guides per hub (seeded in Session 5)
- `src/pages/[audience]/` — hub (`index.astro`) + spoke (`[slug].astro`) routes
- `src/layouts/`, `src/components/` — BaseLayout, GuideLayout, SEO head, AffiliateCTA, Breadcrumbs, RelatedGuides

## Editing content
Add a guide: drop a Markdown file in `src/content/guides/<audience>/<slug>.md` with frontmatter
(`title`, `description`, `audience`, `lastUpdated`, `related[]`, optional `affiliateCtaText`). It
auto-appears on that hub. Link related guides by id (e.g. `personal/plan-your-year`).

## Images
Product/lifestyle/team images live in `public/images/` and are referenced by absolute path
(`/images/<name>`). Source originals live in the campaign repo at
`BIG ASS CALENDAR/prototype/images/` — when Scott adds new ones there, copy the needed files into
`public/images/` (use clean, hyphenated names). These are BAC's real product images, used here for a
prototype shown to the BAC team; swap them if the site is ever run independently.

## Deploy (Vercel)
Push to GitHub → import in Vercel (Astro preset, zero config) → it builds `npm run build` and serves
`dist/`. **Set the production domain** in Vercel and update `SITE` in `astro.config.mjs` +
`public/robots.txt` to the real domain once purchased.

## Brand
Blue `#2472C7` primary · orange `#FFA400` = rare hero CTA only · display **Bebas Neue** (Zuume
stand-in) · body **Abel**. Source: campaign `research/brand-kit.md`.

## Non-negotiables
- No backend/DB. Static only.
- Never ship an affiliate link without the visible FTC disclosure (it's built into `AffiliateCTA`).
- Don't invent methodology — adapt Jesse Itzler's 1-6-4 (source: campaign `research/theme-tracker.md`).
- Independent/fan resource — not affiliated with The Big A## Calendar Company (stated in the footer).
