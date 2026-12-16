import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteUrl = 'https://drfabiohirata.com.br';

function singleSitemap() {
  return {
    name: 'single-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const files = await fs.readdir(outDir);
        const chunks = files.filter((name) => /^sitemap-\d+\.xml$/.test(name)).sort();

        if (chunks.length === 0) {
          logger.warn('Nenhum sitemap parcial encontrado; sitemap.xml não foi gerado.');
          return;
        }

        const urls = [];
        for (const name of chunks) {
          const xml = await fs.readFile(path.join(outDir, name), 'utf8');
          for (const match of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
            urls.push(match[0]);
          }
        }

        const sitemapXml =
          '<?xml version="1.0" encoding="UTF-8"?>' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          urls.join('') +
          '</urlset>\n';

        await fs.writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml);
        await Promise.all(
          [...chunks, 'sitemap-index.xml'].map((name) =>
            fs.rm(path.join(outDir, name), { force: true }),
          ),
        );

        const robotsPath = path.join(outDir, 'robots.txt');
        const robots = await fs.readFile(robotsPath, 'utf8');
        const nextRobots = robots.replace(
          /Sitemap:\s*\S+/g,
          `Sitemap: ${siteUrl}/sitemap.xml`,
        );
        await fs.writeFile(
          robotsPath,
          nextRobots.endsWith('\n') ? nextRobots : `${nextRobots}\n`,
        );

        logger.info(`sitemap.xml gerado com ${urls.length} URLs.`);
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/obrigado-whatsapp/') &&
        !page.includes('/obrigado-telefone/') &&
        !page.includes('/politica-de-privacidade-2/'),
    }),
    singleSitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
