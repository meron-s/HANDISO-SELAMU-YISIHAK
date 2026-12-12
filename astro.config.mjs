import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const fallbackSiteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://selamu-handiso.vercel.app';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || fallbackSiteUrl,
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [tailwind({ applyBaseStyles: false })],
});
