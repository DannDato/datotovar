import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, getMeta } from './site.js';

// Actualiza el head al navegar sin recargar. El mismo SEO se incluye en el HTML prerenderizado.
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    for (const [attribute, values] of Object.entries(getMeta(seo))) {
      for (const [key, value] of Object.entries(values)) {
        let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
        if (value == null) { tag?.remove(); continue; }
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute(attribute, key);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', value);
      }
    }
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonical) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
      canonical.href = seo.canonical;
    } else canonical?.remove();
    let schema = document.getElementById('site-schema');
    if (seo.schema) {
      if (!schema) { schema = document.createElement('script'); schema.id = 'site-schema'; schema.type = 'application/ld+json'; document.head.appendChild(schema); }
      schema.textContent = JSON.stringify(seo.schema);
    } else schema?.remove();
  }, [pathname]);
  return null;
}
