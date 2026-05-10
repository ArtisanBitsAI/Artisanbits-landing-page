import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://www.artisanbits.ai',
  integrations: [
    sitemap(),
    tailwind(),
    icon({ include: { lucide: ['*'] } }),
  ],
});
