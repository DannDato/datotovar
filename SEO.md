# Dato Tovar — SEO técnico y descubrimiento por IA

Segunda revisión SEO sobre `DatoTovar_Patch_Dossier_Ajustes_2027.zip`. No requiere nuevas dependencias ni cambios en el lockfile, en las rutas existentes o en el diseño global. Aplicar sobre la versión con Dossier.

## Compilación y despliegue

```bash
npm ci
npm run test:seo
npm run build
npm run test:seo -- --dist
npm run preview
```

`npm run build` ejecuta el build cliente de Vite y una segunda compilación SSR de la misma aplicación. Genera HTML inicial de las seis rutas, con datos estructurados y enlaces reales, y React hidrata la página en el navegador para mantener la interactividad. `dist-ssr` es temporal y no debe desplegarse. Publicar el directorio `dist` completo, no solo `index.html` ni solo `assets`.

- `dist/index.html`, `dist/dossier/index.html`, `dist/biography/index.html`, `dist/projects/index.html`, `dist/links/index.html`, `dist/contact/index.html`, `dist/404.html`.
- `dist/robots.txt`, `dist/sitemap.xml`, `dist/llms.txt`, `dist/docs/` y `dist/img/`.
- Si se utiliza `vite build` directamente, se omite el prerender; usar siempre `npm run build`.
- Las rutas canónicas son las actuales, sin barra final excepto `/`. El servidor debe entregar el HTML específico con HTTP 200 al pedir `/dossier`, `/biography`, etc., no reenviar indiscriminadamente todas las rutas a `index.html`. Evitar redirigir las URL canónicas a otras variantes. Para rutas inexistentes, responder HTTP 404 con `404.html`. Si el proveedor obliga a utilizar barras finales, ajustar `pageUrl`, el sitemap y los enlaces internos de manera coherente.
- Ejemplo orientativo para Nginx (adaptar al alojamiento; no se instala por este patch):

```nginx
root /ruta/al/dist;
index index.html;
error_page 404 /404.html;
location / {
    try_files $uri/index.html $uri =404;
}
location = /404.html { internal; }
```

Los PDF de 2027 son los originales del patch anterior, sin modificaciones. Los enlaces de descarga y las imágenes estáticas deben responder HTTP 200. Si hay Cloudflare, un WAF, autenticación o una protección contra bots, revisar que no bloquee el acceso legítimo a los rastreadores de búsqueda y los recursos de la web.

## Comprobaciones después de publicar

1. En `view-source:https://dato.dannprod.com/dossier` o con `curl`, confirmar que el HTML inicial contiene el texto del dossier y su título y canonical propios, sin ejecutar JS. Comprobar también las otras rutas y que la navegación React funciona, los menús y modales siguen operativos y las imágenes cargan.
2. Verificar `https://dato.dannprod.com/robots.txt`, `https://dato.dannprod.com/sitemap.xml`, `https://dato.dannprod.com/llms.txt` y las descargas.
3. En Google Search Console, verificar la propiedad y enviar `https://dato.dannprod.com/sitemap.xml`. Inspeccionar las seis rutas y solicitar indexación de Inicio, Dossier y Biografía. Revisar la indexación y canonical seleccionado por Google. Si existe un sitio antiguo, configurar redirecciones 301 solo de las URL equivalentes.
4. En Bing Webmaster Tools, verificar el sitio y enviar el sitemap. Se puede importar la propiedad de Search Console. No se incluyen códigos de verificación ni claves IndexNow inventados.
5. Validar JSON-LD con Schema Markup Validator (https://validator.schema.org/) y, cuando corresponda, Rich Results Test (https://search.google.com/test/rich-results). Medir rendimiento móvil en PageSpeed Insights (https://pagespeed.web.dev/).
6. Añadir enlaces hacia el sitio oficial en los perfiles reales de Spotify, YouTube, Twitch, Instagram y demás redes, en la medida en que cada plataforma lo permita. Buscar menciones editoriales reales de festivales, instituciones y proyectos con enlace hacia el dossier. No comprar backlinks ni generar contenido repetitivo.

## Contenido y rastreo

- `src/seo/site.js`: títulos, descripciones, URL canónicas, Open Graph, Twitter Cards, grafo JSON-LD de Person, WebSite, WebPage/ProfilePage, Service y DigitalDocument. Usa el mismo identificador para Dato Tovar en todo el sitio; sin premios, métricas ni créditos inventados. Las conexiones artísticas distinguen estudio y/o escenario.
- `robots.txt`: permiso explícito para rastreadores de búsqueda conocidos y acceso público general. El comodín permite también otros rastreadores, incluidos los de entrenamiento; si se desea excluir el entrenamiento, configurar sus agentes específicos por separado (por ejemplo GPTBot). No hay garantías de cumplimiento de terceros ni de inclusión en respuestas.
- `llms.txt`: guía adicional en texto legible con enlaces, biografía, producción musical, impacto cultural, oferta y contacto. No es requisito de Google ni garantía de posicionamiento. Mantenerlo actualizado al editar el dossier.
- El sitemap se genera a partir de las seis rutas y los dos documentos públicos en `src/seo/site.js`, con imágenes de Dossier y Biografía. Al agregar rutas o documentos, actualizar el manifiesto y regenerar `public/sitemap.xml` con `node --input-type=module -e "import {writeFileSync} from 'node:fs'; import {renderSitemap} from './scripts/seo-sitemap.mjs'; writeFileSync('public/sitemap.xml',renderSitemap());"`. El build regenera también el sitemap de producción. No se incluyen fechas `lastmod` ficticias.
- Se han sustituido las dos fotos interiores del Dossier por `photo4.webp` y `photo2.webp`, de la galería original; la portada y los PDF permanecen intactos. Se crearon versiones optimizadas de las imágenes originales para el fondo, perfiles y redes sociales. Los archivos originales no se eliminan.
- El PDF adjunto de 2027 indica 2012 como inicio del rap, mientras que la entrevista original indica 2014. Para no publicar un año contradictorio, la nueva metadata y el resumen usan «más de una década», y los PDF no se editan.

## Pruebas del patch

`npm run test:seo` valida archivos y metadatos sin instalar dependencias. `npm run test:seo -- --dist` valida adicionalmente el HTML de producción. La sintaxis de los 29 archivos JSX/JS/MJS se revisó con el parser TypeScript. La ejecución completa del build y la verificación visual quedan pendientes: el entorno de preparación no tiene acceso a todas las dependencias npm (Vite no instalado). No se ha desplegado el sitio ni enviado solicitudes de indexación. El SEO técnico facilita el descubrimiento; no garantiza el primer resultado.

## Revisión editorial 2027

- Año de edición centralizado en `editionYear` para los pies de página y Links. Se conservan las fechas históricas (nacimiento, DD Records y Cuba), no se convierten en fechas futuras. No se adelantan fechas de modificación SEO.
- Se elimina la referencia a la gira estatal, sus dos años y los aproximadamente 30 municipios de todo el contenido web propio y `llms.txt`. Se mantienen seis años de labor cultural y el alcance estimado de más de 10,000 personas. El PDF final adjunto de 2027 aún contiene las cifras retiradas en su página 3; permanece intacto por petición anterior, por lo que hay que sustituirlo por una edición corregida si también se quiere retirar esa información del archivo descargable y de los índices de búsqueda que lean el PDF.
- Se elimina la selección discográfica detallada del Dossier y de los resúmenes biográficos y SEO, así como las menciones institucionales que no aparecen en el PDF final. Se conserva el proyecto Música con enlace a Spotify, la oferta de contrataciones y la faceta de creador de contenido.
- Los proyectos conservan sus tarjetas y modales originales. Un directorio compacto con elementos `details` muestra sus descripciones y enlaces reales incluso sin JavaScript. Se reforzaron los enlaces internos y se corrigió el botón Contacto anidado en un enlace.
- Se incorporan `BreadcrumbList`, identificadores estables, referencias a documentos y servicios con anclas reales; las áreas de servicio incluyen disponibilidad nacional e internacional. Las preguntas frecuentes visibles no se promocionan como resultados enriquecidos garantizados.
- Se crearon variantes WebP del mismo material visual: portada 144,434 → 41,432 bytes; retrato biográfico 1,846,776 → 145,492 bytes. Los originales se conservan y el encuadre del Dossier no cambia.
- No se ha ejecutado el build de producción: `npm run build` se detuvo por falta del paquete Vite en este entorno. Las pruebas de fuente y de metadatos sí pasaron. No se afirma una mejora medida de Core Web Vitals ni posición efectiva.

## Referencias

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.openai.com/api/docs/bots
