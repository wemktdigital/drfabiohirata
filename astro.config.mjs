import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://drfabiohirata.com.br',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/obrigado-whatsapp/') &&
        !page.includes('/obrigado-telefone/') &&
        !page.includes('/politica-de-privacidade-2/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
