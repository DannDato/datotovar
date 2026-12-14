// Metadatos compartidos entre HTML de producción y navegación React.
export const editionYear = 2027;
export const origin = 'https://dato.dannprod.com';
export const personId = `${origin}/#dato-tovar`;
export const siteId = `${origin}/#website`;
export const socialImage = `${origin}/img/dato-social-1200.jpg`;
export const docs = [
  { name: 'Dossier artístico de Dato Tovar 2027', file: 'PressKit_DatoTovar_2027.pdf' },
  { name: 'Rider técnico de Dato Tovar 2027', file: 'Dato_Tovar_Rider_Tecnico.pdf' },
];
export const profiles = [
  'https://www.instagram.com/datotovar',
  'https://www.facebook.com/DatoTovarfb/',
  'https://www.tiktok.com/@datotovar',
  'https://twitter.com/datotovar',
  'https://www.youtube.com/@datotovar',
  'https://www.twitch.tv/danndato',
  'https://open.spotify.com/artist/5TMlDvCbDsvQYkvU1uMCF9',
];
export const description = 'Dato Tovar (DannDato), rapero y productor independiente de Guadalajara, Jalisco, México, con más de una década de trayectoria en el hip-hop, labor cultural y creación de contenido digital.';
export const pages = {
  '/': { title: 'Dato Tovar (DannDato) | Rapero y productor de Guadalajara', description: 'Sitio oficial de Dato Tovar: rapero, productor musical y creador de contenido mexicano. Música, trayectoria, talleres de hip-hop y contrataciones.', type: 'WebPage' },
  '/biography': { title: 'Biografía de Dato Tovar | Hip-hop de Guadalajara, México', description: 'Conoce la historia de Dato Tovar desde el grafiti en San Andrés hasta el rap, la producción musical, los talleres culturales en Jalisco y La Habana, Cuba.', type: 'ProfilePage' },
  '/projects': { title: 'Música y proyectos de Dato Tovar (DannDato) | Sitio oficial', description: 'Discografía, producción musical, YouTube, Twitch y proyectos tecnológicos de Dato Tovar. Conoce su trabajo como artista y creador digital.', type: 'CollectionPage' },
  '/links': { title: 'Redes oficiales de Dato Tovar (DannDato) | Spotify, YouTube y Twitch', description: 'Encuentra los perfiles oficiales de Dato Tovar en Spotify, YouTube, Twitch, Instagram, Facebook, TikTok y X.', type: 'CollectionPage' },
  '/contact': { title: 'Contratar a Dato Tovar | Rap en vivo, charlas y talleres', description: 'Contacto oficial de Dato Tovar para conciertos, festivales, charlas de hip-hop y talleres de rap, producción musical y DJ en México y el extranjero.', type: 'ContactPage' },
  '/dossier': { title: 'Dossier de Dato Tovar 2027 | Shows, charlas y talleres de hip-hop', description: 'Contrata a Dato Tovar, rapero y productor de Guadalajara: rap en vivo, charlas y talleres de hip-hop. Descarga su dossier 2027 y rider técnico.', type: 'WebPage' },
};
export const routes = Object.keys(pages);
export const normalizePath = (path) => path.replace(/\/+$/, '') || '/';
export const pageUrl = (path) => `${origin}${path}`;

export function getSeo(pathname) {
  const path = normalizePath(pathname);
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  if (!page) return { title: 'Página no encontrada | Dato Tovar', description: 'La página que buscas no existe. Visita el sitio oficial de Dato Tovar.', canonical: null, robots: 'noindex, follow', schema: null };
  const canonical = pageUrl(path);
  const person = {
    '@type': 'Person', '@id': personId, name: 'Dato Tovar',
    alternateName: ['DannDato', 'Daniel Tovar', 'Dann Dato'],
    mainEntityOfPage: { '@id': `${origin}/biography#webpage` },
    url: `${origin}/`, image: { '@type': 'ImageObject', '@id': `${origin}/#portrait`, url: socialImage, width: 1200, height: 630 }, description,
    jobTitle: ['Rapero', 'Productor musical', 'Tallerista', 'Creador de contenido'],
    homeLocation: { '@type': 'Place', name: 'Guadalajara, Jalisco, México' },
    knowsAbout: ['Hip-hop', 'Rap', 'Producción musical', 'DJing', 'Gestión cultural', 'Creación de contenido digital'],
    sameAs: profiles,
  };
  const website = { '@type': 'WebSite', '@id': siteId, name: 'Dato Tovar', alternateName: 'DannDato', url: `${origin}/`, inLanguage: 'es-MX', publisher: { '@id': personId } };
  const webpage = {
    '@type': page.type, '@id': `${canonical}#webpage`, url: canonical,
    name: page.title, description: page.description, inLanguage: 'es-MX',
    isPartOf: { '@id': siteId }, about: { '@id': personId },
    primaryImageOfPage: { '@id': `${origin}/#portrait` },
  };
  if (path === '/' || path === '/biography' || path === '/dossier') webpage.mainEntity = { '@id': personId };
  if (path === '/contact' || path === '/dossier') {
    person.contactPoint = { '@type': 'ContactPoint', contactType: 'Contrataciones', email: 'contacto@dannprod.com', telephone: '+52 33 1249 3170', availableLanguage: 'es' };
  }
  const graph = [person, website, webpage];
  if (path !== '/') {
    const labels = { '/biography': 'Biografía', '/projects': 'Proyectos', '/links': 'Redes oficiales', '/contact': 'Contacto', '/dossier': 'Dossier' };
    const breadcrumb = { '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: labels[path], item: canonical },
    ] };
    graph.push(breadcrumb);
    webpage.breadcrumb = { '@id': breadcrumb['@id'] };
  }
  if (path === '/dossier') {
    const services = [
      ['rap-en-vivo', 'Rap en vivo', 'Presentación de rap: solista, con DJ o formato ampliado con dos voces adicionales.'],
      ['charlas', 'Charlas de hip-hop', 'Cultura hip-hop, trayectoria artística e independencia musical.'],
      ['talleres', 'Talleres de hip-hop', 'Talleres de rap, producción musical y DJ.'],
    ];
    graph.push(...services.map(([id, name, text]) => ({ '@type': 'Service', '@id': `${canonical}#${id}`, name, description: text, provider: { '@id': personId }, url: `${canonical}#${id}`, areaServed: ['México', 'Internacional'] })));
    graph.push(...docs.map(doc => ({ '@type': 'DigitalDocument', '@id': `${origin}/docs/${doc.file}#document`, name: doc.name, url: `${origin}/docs/${doc.file}`, encodingFormat: 'application/pdf', author: { '@id': personId }, about: { '@id': personId }, inLanguage: 'es-MX' })));
    webpage.hasPart = graph.filter(item => item['@type'] === 'DigitalDocument').map(item => ({ '@id': item['@id'] }));
    webpage.mentions = graph.filter(item => item['@type'] === 'Service').map(item => ({ '@id': item['@id'] }));
    person.subjectOf = [{ '@id': webpage['@id'] }, ...webpage.hasPart];
  }
  return { ...page, canonical, robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', schema: { '@context': 'https://schema.org', '@graph': graph } };
}

export function getMeta(seo) {
  return {
    name: { description: seo.description, robots: seo.robots, author: 'Dato Tovar', 'twitter:card': 'summary_large_image', 'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': socialImage, 'twitter:image:alt': 'Dato Tovar, rapero y productor musical de Guadalajara' },
    property: { 'og:type': seo.type === 'ProfilePage' ? 'profile' : 'website', 'og:locale': 'es_MX', 'og:site_name': 'Dato Tovar', 'og:title': seo.title, 'og:description': seo.description, 'og:image': socialImage, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': 'Dato Tovar, rapero y productor musical de Guadalajara', 'og:url': seo.canonical },
  };
}
