/**
 * Gera bloco de meta tags SEO para cada página.
 * Uso: node scripts/generate-seo-meta.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const SEO_SITE = {
  name: 'Reforma360',
  url: 'https://reforma360.vercel.app',
  themeColor: '#2563eb',
  image: '/assets/og-image.svg',
};

const SEO_PAGES = {
  home: {
    path: '/',
    file: 'index.html',
    title: 'Reforma360 | Simule o impacto da Reforma Tributária na sua empresa',
    description:
      'Simule CBS, IBS e IS, compare carga tributária atual vs reforma, identifique créditos e oportunidades. Plataforma completa para empresas no Brasil.',
    keywords:
      'reforma tributária 2026, simulador reforma tributária, CBS IBS, impacto fiscal empresa, calculadora reforma tributária',
  },
  dashboard: {
    path: '/pages/dashboard.html',
    file: 'pages/dashboard.html',
    title: 'Dashboard da Reforma Tributária | Reforma360',
    description:
      'Visão consolidada do impacto da Reforma Tributária: economia estimada, carga atual, carga projetada, créditos aproveitáveis e gráficos comparativos.',
    keywords: 'dashboard reforma tributária, impacto CBS IBS, carga tributária empresa, economia fiscal',
  },
  'nova-simulacao': {
    path: '/pages/nova-simulacao.html',
    file: 'pages/nova-simulacao.html',
    title: 'Nova Simulação Tributária | Reforma360',
    description:
      'Configure cenário, regime, UF e base de XMLs para simular o impacto da Reforma Tributária com análise Express, Profissional ou 360°.',
    keywords: 'nova simulação tributária, simular CBS IBS, importar XML NF-e, cenário 2033',
  },
  'resultado-simulacao': {
    path: '/pages/resultado-simulacao.html',
    file: 'pages/resultado-simulacao.html',
    title: 'Resultado da Simulação Tributária | Reforma360',
    description:
      'Comparativo antes e depois da Reforma Tributária, composição do impacto, riscos, oportunidades e detalhamento por operação.',
    keywords: 'resultado simulação reforma tributária, comparativo carga tributária, impacto por operação',
  },
  'memoria-calculo': {
    path: '/pages/memoria-calculo.html',
    file: 'pages/memoria-calculo.html',
    title: 'Memória de Cálculo da Reforma Tributária | Reforma360',
    description:
      'Detalhamento técnico da simulação: bases, alíquotas, créditos, premissas LC 214/2025 e memória do cálculo por tributo.',
    keywords: 'memória de cálculo tributário, LC 214, premissas simulação, CBS IBS cálculo',
  },
  operacoes: {
    path: '/pages/operacoes.html',
    file: 'pages/operacoes.html',
    title: 'Operações e Classificação Fiscal | Reforma360',
    description:
      'Analise operações, produtos e serviços com impacto da reforma, classificação fiscal e pendências de validação.',
    keywords: 'operações fiscais, classificação fiscal, NCM reforma tributária, produtos serviços',
  },
  creditos: {
    path: '/pages/creditos.html',
    file: 'pages/creditos.html',
    title: 'Créditos Tributários CBS e IBS | Reforma360',
    description:
      'Identifique créditos aproveitáveis de CBS e IBS, origens elegíveis e potencial de economia na transição tributária.',
    keywords: 'créditos CBS, créditos IBS, aproveitamento crédito tributário, reforma tributária créditos',
  },
  oportunidades: {
    path: '/pages/oportunidades.html',
    file: 'pages/oportunidades.html',
    title: 'Oportunidades Fiscais da Reforma | Reforma360',
    description:
      'Oportunidades de economia tributária identificadas na simulação: créditos, categorias estratégicas e revisão de fornecedores.',
    keywords: 'oportunidades fiscais, economia tributária, redução carga tributária reforma',
  },
  projecoes: {
    path: '/pages/projecoes.html',
    file: 'pages/projecoes.html',
    title: 'Projeções Plurianuais da Reforma Tributária | Reforma360',
    description:
      'Projeções de carga tributária de 2027 a 2033, cenários de transição, sensibilidade e evolução da economia estimada.',
    keywords: 'projeção reforma tributária, transição 2027 2033, cenários tributários, evolução CBS IBS',
  },
  relatorios: {
    path: '/pages/relatorios.html',
    file: 'pages/relatorios.html',
    title: 'Relatórios e Exportações Tributárias | Reforma360',
    description:
      'Biblioteca de relatórios, exportação PDF, memória de cálculo e agendamentos para análise da Reforma Tributária.',
    keywords: 'relatório reforma tributária, exportar PDF fiscal, relatórios CBS IBS',
  },
};

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function buildMetaBlock(pageId, page) {
  const base = SEO_SITE.url.replace(/\/$/, '');
  const canonical = `${base}${page.path}`;
  const image = `${base}${SEO_SITE.image}`;
  const scriptPrefix = page.file.startsWith('pages/') ? '../' : '';

  return `
  <!-- SEO -->
  <meta name="description" content="${escapeAttr(page.description)}">
  <meta name="keywords" content="${escapeAttr(page.keywords)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="author" content="${SEO_SITE.name}">
  <meta name="theme-color" content="${SEO_SITE.themeColor}">
  <meta name="application-name" content="${SEO_SITE.name}">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="pt-BR" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${canonical}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.svg">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SEO_SITE.name}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${escapeAttr(page.title)}">
  <meta property="og:description" content="${escapeAttr(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(page.title)}">
  <meta name="twitter:description" content="${escapeAttr(page.description)}">
  <meta name="twitter:image" content="${image}">
  <script src="${scriptPrefix}seo/site-config.js"></script>
  <script src="${scriptPrefix}seo/pages-config.js"></script>
  <script src="${scriptPrefix}scripts/seo.js"></script>`;
}

function buildAnalyticsBlock() {
  return `
  <!-- Vercel Web Analytics -->
  <script>
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  </script>
  <script defer src="/_vercel/insights/script.js"></script>`;
}

function buildHeadInjection(pageId, page) {
  return `${buildMetaBlock(pageId, page)}${buildAnalyticsBlock()}`;
}

for (const [pageId, page] of Object.entries(SEO_PAGES)) {
  const filePath = path.join(root, page.file);
  let html = fs.readFileSync(filePath, 'utf8');

  html = html.replace(/<html lang="pt-BR"[^>]*>/, `<html lang="pt-BR" data-seo-page="${pageId}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);

  const injectionRegex =
    /<!-- SEO -->[\s\S]*?(?=\n\s*(?:<link rel="preconnect"|<!-- Font Awesome -->|<link rel="stylesheet href="\.\.\/styles\/memoria-calculo-print|<link rel="stylesheet" href="\.\.\/styles\/page-layout|<link rel="stylesheet" href="styles\/landing))/;

  if (injectionRegex.test(html)) {
    html = html.replace(injectionRegex, buildHeadInjection(pageId, page).trim());
  } else {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>${buildHeadInjection(pageId, page)}`);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated SEO + Analytics: ${page.file}`);
}
