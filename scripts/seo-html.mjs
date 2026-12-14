import { getSeo, getMeta } from '../src/seo/site.js';
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export function renderHead(path) {
  const seo = getSeo(path);
  const tags = [`<title>${escapeHtml(seo.title)}</title>`];
  for (const [attr, values] of Object.entries(getMeta(seo))) {
    for (const [key, value] of Object.entries(values)) {
      if (value != null) tags.push(`<meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
    }
  }
  if (seo.canonical) tags.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`);
  if (seo.schema) tags.push(`<script id="site-schema" type="application/ld+json">${JSON.stringify(seo.schema).replace(/</g, '\\u003c')}</script>`);
  return tags.join('\n    ');
}

export function replaceHead(html, path) {
  // Los comentarios delimitan exclusivamente los metadatos propios, no los assets de Vite.
  const marker = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
  if (!marker.test(html)) throw new Error('No se encontraron los marcadores SEO en index.html');
  return html.replace(marker, () => `<!-- SEO:START -->\n    ${renderHead(path)}\n    <!-- SEO:END -->`);
}
