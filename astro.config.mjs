import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Em arquivos de configuração, variáveis de ambiente vêm de process.env (não de import.meta.env).
  site: process.env.PUBLIC_SITE_URL ?? 'https://paygold.shop',
  output: 'static',
  integrations: [react(), sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
