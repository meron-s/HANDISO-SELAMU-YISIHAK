import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://selamu-handiso.pages.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [tailwind({ applyBaseStyles: false })],
});
