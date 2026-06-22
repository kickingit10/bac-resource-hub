// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Live production URL — repoint to the custom domain once purchased.
// Used for canonical URLs, sitemap, and Open Graph absolute links.
export const SITE = 'https://big-ass-calendar-setup-jvtm.vercel.app';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
