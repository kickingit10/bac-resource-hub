# Big A## Calendar Resource Site

> This file is the CLAUDE.md for the NEW website repo (copy it into `~/Projects/bac-resource-hub`
> when you scaffold). It is NOT the campaign workspace's CLAUDE.md. Refined 2026-06-20.

## What this is
A free, SEO-first resource library of evergreen "how to use the Big A## Calendar" guides for five
audiences (families, personal, coaches, teachers, kids). The definitive getting-started + how-to-use
resource. Affiliate site aiming to earn official partnership. Content site — static, no backend.

## Stack
Astro · Markdown/MDX content collections · Notion-authored content synced to MD · Git · Vercel

## Commands
- `npm run dev` — local dev
- `npm run build` — production build (must pass before deploy)
- `npm run sync-notion` — pull guides from Notion into content collections
- Deploy: push to main → Vercel auto-deploys

## Rules
- DO NOT add a database, auth, or server backend. This is a static content site.
- DO NOT structure as a chronological/dated blog. It is a hub-and-spoke resource library.
- DO NOT ship an affiliate link without a visible FTC disclosure near it.
- DO NOT hardcode affiliate URLs in pages — they live in one config file, referenced by the
  AffiliateCTA component. Primary affiliate = **Shopify Collabs** custom link.
- DO NOT invent a planning methodology. Adapt the existing Jesse Itzler 1-6-4 method
  (1 Misogi, 6 mini-adventures, 4 quarterly habits, "rocks first," evening/Sunday routine).
- WHEN Lighthouse SEO or performance scores below 95, DO NOT consider the page done.
- WHEN writing for a hub, the guide must be audience-specific, not generic planning filler.

## Non-obvious context
- Two distinct products: the **calendar** (year-at-a-glance wall, the focus) and the **planner**
  (weekly/daily desk). Never conflate them in guides.
- Brand name is stylized "Big A## Calendar" — match the company's styling. Brand kit: Zuume
  (display) + Abel (body), blue #2472C7 primary, orange #FFA400 for the rare hero CTA only.
- Hub-and-spoke internal linking (hubs ↔ spokes + lateral links between related guides across
  hubs) is the core SEO mechanism — more important than any single page.
- The five audiences are top-level routes: /families /personal /coaches /teachers **/kids**
- **Methodology source of truth = `theme-tracker.md` (frameworks F0–F25, citation-backed in
  Jesse's own words)** from the campaign workspace. A Notion "User Guide" may supplement, but
  theme-tracker is authoritative — pull from it; don't reinvent.
- Affiliate is confirmed: BAC runs four programs (Shopify Collabs = official hub/primary, plus
  TikTok Shop, Amazon Associates, Impact). Social proof: 300,000+ customers.
