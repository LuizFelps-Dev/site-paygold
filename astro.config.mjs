import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: import.meta.env.PUBLIC_SITE_URL ?? 'https://seusite.com.br',
  output: 'static',
  integrations: [react()],
  build: {
    inlineStylesheets: 'auto',
  },
});
