import { routes, pageUrl, origin, docs, socialImage } from '../src/seo/site.js';
export function renderSitemap() {
  const images = { '/': socialImage, '/biography': `${origin}/img/dato-biografia.webp`, '/dossier': `${origin}/img/dato-dossier-hero.webp` };
  const urls = routes.map(path => `  <url><loc>${pageUrl(path)}</loc>${images[path] ? `<image:image><image:loc>${images[path]}</image:loc></image:image>` : ''}</url>`);
  urls.push(...docs.map(({file}) => `  <url><loc>${origin}/docs/${file}</loc></url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}
