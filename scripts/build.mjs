import { build } from 'vite';
import { readFile, writeFile, mkdir, rm, access, copyFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { routes, normalizePath } from '../src/seo/site.js';
import { replaceHead } from './seo-html.mjs';
import { renderSitemap } from './seo-sitemap.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');
const serverDir = resolve(root, 'dist-ssr');

await build({ root, build: { outDir: dist } });
await writeFile(resolve(dist, 'sitemap.xml'), renderSitemap());
// Publicar explícitamente el manifiesto oculto y su recurso, incluso si el
// tratamiento de carpetas .well-known cambia en la copia de public de Vite.
for (const file of ['.well-known/ard.json', 'skills/dato-tovar-info/SKILL.md']) {
  const output = resolve(dist, file);
  await mkdir(dirname(output), { recursive: true });
  await copyFile(resolve(root, 'public', file), output);
}

const template = await readFile(resolve(dist, 'index.html'), 'utf8');
try {
  // Usamos la misma aplicación React, sin navegador ni dependencias extra.
  await build({ root, build: { ssr: resolve(root, 'src/entry-server.jsx'), outDir: serverDir, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } } } });
  const { render } = await import(pathToFileURL(resolve(serverDir, 'entry-server.mjs')).href);
  for (const path of [...routes, '/404']) {
    const is404 = path === '/404';
    const markup = render(path);
    if (!markup || !/<h1\b/.test(markup)) throw new Error(`HTML incompleto: ${path}`);
    // Si una URL importada por SSR no corresponde al build cliente, no publicar HTML roto.
    for (const [, asset] of markup.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) {
      await access(resolve(dist, `.${asset}`));
    }
    const rootTag = '<div id="root"></div>';
    if (!template.includes(rootTag)) throw new Error('No se encontró el contenedor de React');
    const html = replaceHead(template, path).replace(rootTag, () => `<div id="root" data-prerendered-path="${normalizePath(path)}">${markup}</div>`);
    const output = resolve(dist, is404 ? '404.html' : path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html);
    console.log(`SEO: ${path} → ${output}`);
  }
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
