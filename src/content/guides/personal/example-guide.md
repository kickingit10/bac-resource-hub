---
# TEMPLATE / EXAMPLE — draft:true means it never renders or appears in any list.
# Copy this file to start a real Session-5 guide, then set draft:false.
title: "Example Guide (template — does not publish)"
description: "Copy this file to author a real audience guide. Delete or keep as a reference."
audience: "personal"   # one of: families | personal | coaches | teachers | kids
lastUpdated: 2026-06-20
related: []            # ids of related guides, e.g. ["families/family-command-center"]
affiliateCtaText: "Get your Big A## Calendar"
draft: true
---

This file exists only as a template and to keep the `guides` collection non-empty. Because
`draft: true`, it is filtered out of every hub list, the sitemap, and route generation — it produces
no page.

To write a real guide (Session 5):

1. Copy this file to `src/content/guides/<audience>/<slug>.md`.
2. Fill in the frontmatter (`title`, `description`, `audience`, `lastUpdated`, `related`).
3. Set `draft: false`.
4. Write the body in Markdown. Lead with the payoff (why it matters), then the mechanics.

It will automatically appear on its hub page and generate `/[audience]/[slug]`.
