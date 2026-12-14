import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { routes, getSeo, origin, docs, socialImage, editionYear, personId } from '../src/seo/site.js';
import { renderHead, replaceHead } from './seo-html.mjs';
import { renderSitemap } from './seo-sitemap.mjs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sitemap = read('public/sitemap.xml');
const robots = read('public/robots.txt');
const llms = read('public/llms.txt');
const index = read('index.html');
const ardPath = '/.well-known/ard.json';
const skillPath = '/skills/dato-tovar-info/SKILL.md';
const manifest = JSON.parse(read(`public${ardPath}`));
assert(Array.isArray(manifest.entries) && manifest.entries.length > 0);
assert(robots.includes(`Agentmap: ${origin}${ardPath}`));
assert(index.includes(`rel="ard" href="${ardPath}"`));
for (const entry of manifest.entries) {
  assert.match(entry.identifier, /^urn:air:dato\.dannprod\.com:[a-z0-9-]+:[a-z0-9-]+$/);
  assert(typeof entry.displayName === 'string' && entry.displayName.length > 0);
  assert.equal(entry.type, 'application/agent-skills+md');
  assert.equal(Number(Object.hasOwn(entry, 'url')) + Number(Object.hasOwn(entry, 'data')), 1);
  assert.equal(entry.url, origin + skillPath);
  assert(Array.isArray(entry.representativeQueries) && entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5);
  assert(entry.representativeQueries.every(query => typeof query === 'string' && query.trim()));
}
const skill = read(`public${skillPath}`);
assert.match(skill, /^---\nname: dato-tovar-info\ndescription: [^\n]+\n---\n/);
for (const route of ['/dossier', '/biography', '/projects', '/links', '/contact', '/llms.txt', ...docs.map(doc => `/docs/${doc.file}`)]) {
  assert(skill.includes(`${origin}${route}`));
}
console.log('ARD: JSON válido, entradas, consultas, URLs, recurso y descubrimiento comprobados.');
const titles = new Set();
const descriptions = new Set();
assert.equal(editionYear, 2027);
assert.equal(sitemap, renderSitemap());
for (const route of routes) {
  const seo = getSeo(route);
  assert.equal(seo.canonical, origin + route);
  assert(!titles.has(seo.title)); titles.add(seo.title);
  assert(!descriptions.has(seo.description)); descriptions.add(seo.description);
  assert.equal(getSeo(route === '/' ? route : route + '/').canonical, seo.canonical);
  assert(sitemap.includes(`<loc>${seo.canonical}</loc>`));
  assert(llms.includes(`(${seo.canonical})`));
  const head = renderHead(route);
  const parsed = JSON.parse(head.match(/<script id="site-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert(parsed['@graph'].some(n => n['@type'] === 'Person' && n.name === 'Dato Tovar'));
  const graph = parsed['@graph'];
  assert.equal(graph.find(n => n['@type'] === 'Person')['@id'], personId);
  if (route !== '/') {
    const crumbs = graph.find(n => n['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.itemListElement[1].item, seo.canonical);
  }
  const html = replaceHead(index, route);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert(html.includes(`rel="ard" href="${ardPath}"`));
  assert.equal((html.match(/<title>/g) || []).length, 1);
  assert(html.includes(`href="${seo.canonical}"`));
}
assert.equal(getSeo('/no-existe').robots, 'noindex, follow');
assert.equal(getSeo('/constructor').canonical, null);
assert(!renderHead('/404').includes('rel="canonical"'));
for (const doc of docs) {
  const url = `${origin}/docs/${doc.file}`;
  assert(sitemap.includes(url) && llms.includes(url));
  assert(existsSync(new URL(`../public/docs/${doc.file}`, import.meta.url)));
}
for (const agent of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'PerplexityBot']) assert(robots.includes(`User-agent: ${agent}\nAllow: /`));
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert(existsSync(new URL(`../public${new URL(socialImage).pathname}`, import.meta.url)));
const dossier = read('src/pages/Dossier.jsx');
assert(dossier.includes('../assets/photos/photo4.webp') && dossier.includes('../assets/photos/photo2.webp'));
assert(!dossier.includes('img/dato-stage.webp') && !dossier.includes('img/dato-studio.webp'));
const retired = /gira estatal|gira por|30 municipios|≈30|años de gira|Sin Soul|Lik Kan Clan|Pádua|Young Mich/i;
for (const file of ['src/pages/Dossier.jsx','src/content/biography.jsx','src/components/Bio.jsx','src/pages/Projects.jsx','public/llms.txt']) {
  assert(!retired.test(read(file)), `Contenido retirado: ${file}`);
}
assert(dossier.includes('10,000+') && dossier.includes('Años de labor cultural'));
assert(read('src/content/biography.jsx').includes('2018')); // fecha histórica, no año de edición
assert(read('src/pages/Projects.jsx').includes('href={project.link}'));
assert(read('src/components/Footer.jsx').includes('editionYear') && read('src/pages/Links.jsx').includes('editionYear'));
for (const service of getSeo('/dossier').schema['@graph'].filter(n => n['@type'] === 'Service')) {
  assert(dossier.includes(`"${service.url.split('#')[1]}"`));
}
console.log('SEO: metadatos únicos, canonicals, JSON-LD, sitemap, robots, documentos, fotos y contenido revisado.');

// Con --dist, comprobar el HTML de producción tras npm run build.
if (process.argv.includes('--dist')) {
  for (const route of [...routes, '/404']) {
    const file = route === '/' ? 'dist/index.html' : route === '/404' ? 'dist/404.html' : `dist${route}/index.html`;
    const html = read(file);
    assert(html.includes(`data-prerendered-path="${route}"`));
    assert(html.includes(`rel="ard" href="${ardPath}"`));
    assert.equal((html.match(/<h1\b/g) || []).length, 1, file);
    assert(!retired.test(html), `Contenido retirado en ${file}`);
    assert(html.includes('Dato Tovar') || html.includes('DATO'));
    const seo = getSeo(route);
    if (seo.canonical) assert(html.includes(`href="${seo.canonical}"`));
    else assert(html.includes('noindex, follow'));
    if (route === '/dossier') for (const term of ['10,000+', 'Años de labor cultural', 'PressKit_DatoTovar_2027.pdf', 'Dato_Tovar_Rider_Tecnico.pdf', 'contacto@dannprod.com']) assert(html.includes(term), term);
  }
  assert.equal(read('dist/sitemap.xml'), renderSitemap());
  assert.deepEqual(JSON.parse(read(`dist${ardPath}`)), manifest);
  assert.equal(read(`dist${skillPath}`), skill);
  assert(read('dist/robots.txt').includes(`Agentmap: ${origin}${ardPath}`));

  console.log('SEO: HTML estático de seis rutas y 404 verificado.');
}
