/**
 * SEO — injeta JSON-LD e metadados complementares a partir de seo/site-config e seo/pages-config.
 * Requer: <html lang="pt-BR" data-seo-page="dashboard">
 */
(function initSeo() {
  if (typeof SEO_SITE === 'undefined' || typeof SEO_PAGES === 'undefined') {
    return;
  }

  const pageId = document.documentElement.dataset.seoPage;
  const page = SEO_PAGES[pageId];

  if (!page) {
    return;
  }

  const site = SEO_SITE;
  const canonicalUrl = `${site.url.replace(/\/$/, '')}${page.path}`;
  const imageUrl = page.image
    ? `${site.url.replace(/\/$/, '')}${page.image}`
    : `${site.url.replace(/\/$/, '')}${site.image}`;

  function upsertMeta(selector, attributes) {
    let element = document.head.querySelector(selector);

    if (!element) {
      element = document.createElement('meta');
      document.head.appendChild(element);
    }

    Object.entries(attributes).forEach(([key, value]) => {
      if (value) {
        element.setAttribute(key, value);
      }
    });
  }

  function upsertLink(rel, href) {
    if (!href) return;

    let element = document.head.querySelector(`link[rel="${rel}"]`);

    if (!element) {
      element = document.createElement('link');
      element.setAttribute('rel', rel);
      document.head.appendChild(element);
    }

    element.setAttribute('href', href);
  }

  if (site.googleSiteVerification) {
    upsertMeta('meta[name="google-site-verification"]', {
      name: 'google-site-verification',
      content: site.googleSiteVerification,
    });
  }

  upsertLink('canonical', canonicalUrl);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: `${site.url.replace(/\/$/, '')}/assets/favicon.svg`,
      description: site.defaultDescription,
      email: site.contactEmail,
      areaServed: {
        '@type': 'Country',
        name: 'Brasil',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
      description: site.defaultDescription,
      inLanguage: site.language,
      publisher: {
        '@type': 'Organization',
        name: site.name,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: site.name,
      url: site.url,
      applicationCategory: site.applicationCategory,
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      description: page.description,
      inLanguage: site.language,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'BRL',
      },
      featureList: [
        'Simulação da Reforma Tributária',
        'Comparativo CBS, IBS e IS',
        'Análise de créditos tributários',
        'Memória de cálculo',
        'Projeções plurianuais',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url: canonicalUrl,
      inLanguage: site.language,
      isPartOf: {
        '@type': 'WebSite',
        name: site.name,
        url: site.url,
      },
      about: {
        '@type': 'Thing',
        name: 'Reforma Tributária brasileira',
        description: 'Transição para CBS, IBS e IS conforme LC 214/2025',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: site.name,
          item: site.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.title.split('|')[0].trim(),
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (pageId === 'home') {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: site.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: site.defaultDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'BRL',
      },
    });
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(structuredData);
  document.head.appendChild(script);

  upsertMeta('meta[property="og:image:width"]', {
    property: 'og:image:width',
    content: String(site.imageWidth),
  });

  upsertMeta('meta[property="og:image:height"]', {
    property: 'og:image:height',
    content: String(site.imageHeight),
  });

  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: imageUrl,
  });

  if (site.twitterHandle) {
    upsertMeta('meta[name="twitter:site"]', {
      name: 'twitter:site',
      content: site.twitterHandle,
    });
  }
})();
