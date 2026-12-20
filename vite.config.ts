import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {COUNTRIES} from './src/data/countries';
import {TOOL_CATEGORIES} from './src/data/categories';
import {getPublishedTools, getToolsByCategory, getToolsByCountry} from './src/data/tools';

const SITE_ORIGIN = 'https://rajstudybox.online';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

function buildSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const pushEntry = (urlPath: string, lastmod: string, changefreq: SitemapEntry['changefreq'], priority: string) => {
    const normalized = urlPath === '/' ? '/' : urlPath.replace(/\/+$/, '');
    const loc = `${SITE_ORIGIN}${normalized}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({loc, lastmod, changefreq, priority});
  };

  // Core homepage & directory pages
  pushEntry('/', today, 'weekly', '1.0');
  pushEntry('/tools', today, 'weekly', '0.9');
  pushEntry('/categories', today, 'weekly', '0.85');
  pushEntry('/countries', today, 'weekly', '0.85');

  // Published study tools only (automatically skips drafts or duplicates)
  for (const tool of getPublishedTools()) {
    pushEntry(`/tools/${tool.slug}`, tool.addedAt || today, 'weekly', '0.9');
  }

  // Non-empty country hub pages only
  for (const country of COUNTRIES) {
    if (getToolsByCountry(country.slug).length > 0) {
      pushEntry(`/country/${country.slug}`, today, 'weekly', '0.85');
    }
  }

  // Non-empty category pages only
  for (const category of TOOL_CATEGORIES) {
    if (getToolsByCategory(category.slug).length > 0) {
      pushEntry(`/category/${category.slug}`, today, 'weekly', '0.8');
    }
  }

  // Public informational pages
  pushEntry('/about', today, 'monthly', '0.6');
  pushEntry('/contact', today, 'monthly', '0.6');
  pushEntry('/privacy-policy', today, 'monthly', '0.5');
  pushEntry('/disclaimer', today, 'monthly', '0.5');
  pushEntry('/terms-and-conditions', today, 'monthly', '0.5');

  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'generate-rajstudybox-sitemap',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const xml = buildSitemapXml();
          const publicSitemap = path.resolve(__dirname, 'public/sitemap.xml');
          const distDir = path.resolve(__dirname, 'dist');
          const distSitemap = path.resolve(distDir, 'sitemap.xml');
          fs.writeFileSync(publicSitemap, xml, 'utf8');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(distSitemap, xml, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
