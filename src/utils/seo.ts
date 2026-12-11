export interface PageSeoParams {
  title: string;
  description: string;
  path: string;
  section: string;
  itemTitle: string;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageSeo({ title, description, path, section, itemTitle }: PageSeoParams) {
  const origin = window.location.origin.startsWith('http')
    ? window.location.origin
    : 'https://stack-lilac-psi.vercel.app';
  const canonicalUrl = `${origin}${path}`;
  const cleanDesc = description.replace(/`/g, '').slice(0, 160);
  const ogImage = `${origin}/og-image.jpg`;

  document.title = title;
  setMeta('name', 'description', cleanDesc);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', cleanDesc);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('property', 'og:image', ogImage);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', cleanDesc);
  setMeta('name', 'twitter:image', ogImage);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  // Dynamic LearningResource + BreadcrumbList JSON-LD
  let ld = document.getElementById('dynamic-jsonld') as HTMLScriptElement | null;
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'dynamic-jsonld';
    ld.type = 'application/ld+json';
    document.head.appendChild(ld);
  }

  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        name: itemTitle,
        description: cleanDesc,
        url: canonicalUrl,
        educationalLevel: 'Beginner to Intermediate',
        learningResourceType: 'Interactive Tutorial',
        isPartOf: {
          '@type': 'WebSite',
          name: 'StackPath',
          url: origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'StackPath', item: origin },
          { '@type': 'ListItem', position: 2, name: section, item: canonicalUrl },
          { '@type': 'ListItem', position: 3, name: itemTitle, item: canonicalUrl },
        ],
      },
    ],
  });
}
