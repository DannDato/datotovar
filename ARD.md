# Descubrimiento ARD — Dato Tovar

Patch incremental sobre SEO Fase 2 y Dossier sin etiquetas. No cambia el diseño ni instala dependencias.

El error `Unexpected token '<', "<!doctype ..." is not valid JSON` indica que el endpoint de descubrimiento devolvió HTML en vez de JSON. En la versión anterior del código no existía `public/.well-known/ard.json`; un fallback SPA puede devolver index.html al pedir esa URL inexistente.

El manifiesto declara una habilidad informativa real de solo lectura en Markdown (Agent Skills), con cinco consultas representativas y vínculos a fuentes oficiales existentes. No anuncia herramientas MCP, una API, reservas automáticas ni un agente ejecutable. ARD facilita el descubrimiento de recursos compatibles, no garantiza indexación ni ranking de búsqueda.

## Aplicar y desplegar

```sh
npm run test:seo
npm run build
npm run test:seo -- --dist
```

Publicar todo `dist/`, incluyendo la carpeta oculta `dist/.well-known/` y `dist/skills/`. Si se copian archivos manualmente, no usar un glob `dist/*` que omita archivos ocultos. El build copia estos dos recursos explícitamente y las páginas prerenderizadas conservan `rel="ard"` fuera de los marcadores SEO. robots.txt también declara Agentmap.

## Servidor

La URL `https://dato.dannprod.com/.well-known/ard.json` debe responder HTTP 200, Content-Type application/json (o application/ard+json), y el JSON real. No debe quedar interceptada por un fallback SPA, una regla que bloquee directorios ocultos o una redirección a la página de inicio.

Si usas Nginx, añade estas ubicaciones exactas dentro de tu bloque server existente, con root apuntando a dist. Son ejemplos; no reemplazan tu configuración actual:

```nginx
location = /.well-known/ard.json {
    types { application/json json; }
    default_type application/json;
    try_files $uri =404;
}
location = /skills/dato-tovar-info/SKILL.md {
    types { text/markdown md; }
    default_type text/markdown;
    try_files $uri =404;
}
```

Si usas otro servidor, aplica la misma prioridad de archivos estáticos antes del fallback. Conserva los demás ajustes SEO y de rutas. Si hay caché CDN, invalida estas dos URL y robots.txt/HTML cuando corresponda.

## Verificar tras desplegar

```sh
curl -fsSI https://dato.dannprod.com/.well-known/ard.json
curl -fsS https://dato.dannprod.com/.well-known/ard.json | python -m json.tool
curl -fsS https://dato.dannprod.com/skills/dato-tovar-info/SKILL.md
```

Abrir Lighthouse nuevamente. La prueba local valida la estructura documentada del manifiesto, identificador, tipo, consultas, enlaces y descubrimiento; no sustituye la auditoría oficial ni comprueba el servidor de producción. No se ejecutó Vite completo por falta de dependencias instaladas en el entorno de preparación.

Referencias:
- https://developer.chrome.com/docs/lighthouse/agentic-browsing/ard
- https://agenticresourcediscovery.org/spec/
- https://agentskills.io/specification
