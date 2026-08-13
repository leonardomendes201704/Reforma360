/**
 * Configuração global de SEO — atualize SITE_URL após definir o domínio na Vercel.
 */
const SEO_SITE = {
  name: 'Reforma360',
  legalName: 'Reforma360',
  tagline: 'Simulação e análise de impacto da Reforma Tributária',
  url: 'https://reforma360.vercel.app',
  locale: 'pt_BR',
  language: 'pt-BR',
  country: 'BR',
  defaultDescription:
    'Plataforma para simular o impacto da Reforma Tributária (CBS, IBS e IS), comparar cenários, identificar créditos e oportunidades fiscais para empresas brasileiras.',
  defaultKeywords:
    'reforma tributária, simulação reforma tributária, CBS, IBS, IS, créditos tributários, impacto fiscal, lucro presumido, lucro real, LC 214, memória de cálculo, economia tributária',
  author: 'Reforma360',
  themeColor: '#2563eb',
  twitterHandle: '',
  googleSiteVerification: '',
  contactEmail: 'contato@reforma360.com.br',
  image: '/assets/og-image.svg',
  imageWidth: 1200,
  imageHeight: 630,
  foundingDate: '2025',
  applicationCategory: 'BusinessApplication',
};

if (typeof window !== 'undefined') {
  window.SEO_SITE = SEO_SITE;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEO_SITE };
}
