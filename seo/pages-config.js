/**
 * Metadados SEO por página (id = data-seo-page no <html>).
 */
const SEO_PAGES = {
  home: {
    path: '/',
    title: 'Reforma360 | Simule o impacto da Reforma Tributária na sua empresa',
    description:
      'Simule CBS, IBS e IS, compare carga tributária atual vs reforma, identifique créditos e oportunidades. Plataforma completa para empresas no Brasil.',
    keywords:
      'reforma tributária 2026, simulador reforma tributária, CBS IBS, impacto fiscal empresa, calculadora reforma tributária',
    priority: 1,
    changefreq: 'weekly',
  },
  dashboard: {
    path: '/pages/dashboard.html',
    title: 'Dashboard da Reforma Tributária | Reforma360',
    description:
      'Visão consolidada do impacto da Reforma Tributária: economia estimada, carga atual, carga projetada, créditos aproveitáveis e gráficos comparativos.',
    keywords: 'dashboard reforma tributária, impacto CBS IBS, carga tributária empresa, economia fiscal',
    priority: 0.9,
    changefreq: 'weekly',
  },
  'nova-simulacao': {
    path: '/pages/nova-simulacao.html',
    title: 'Nova Simulação Tributária | Reforma360',
    description:
      'Configure cenário, regime, UF e base de XMLs para simular o impacto da Reforma Tributária com análise Express, Profissional ou 360°.',
    keywords: 'nova simulação tributária, simular CBS IBS, importar XML NF-e, cenário 2033',
    priority: 0.9,
    changefreq: 'weekly',
  },
  'resultado-simulacao': {
    path: '/pages/resultado-simulacao.html',
    title: 'Resultado da Simulação Tributária | Reforma360',
    description:
      'Comparativo antes e depois da Reforma Tributária, composição do impacto, riscos, oportunidades e detalhamento por operação.',
    keywords: 'resultado simulação reforma tributária, comparativo carga tributária, impacto por operação',
    priority: 0.8,
    changefreq: 'monthly',
  },
  'memoria-calculo': {
    path: '/pages/memoria-calculo.html',
    title: 'Memória de Cálculo da Reforma Tributária | Reforma360',
    description:
      'Detalhamento técnico da simulação: bases, alíquotas, créditos, premissas LC 214/2025 e memória do cálculo por tributo.',
    keywords: 'memória de cálculo tributário, LC 214, premissas simulação, CBS IBS cálculo',
    priority: 0.7,
    changefreq: 'monthly',
  },
  operacoes: {
    path: '/pages/operacoes.html',
    title: 'Operações e Classificação Fiscal | Reforma360',
    description:
      'Analise operações, produtos e serviços com impacto da reforma, classificação fiscal e pendências de validação.',
    keywords: 'operações fiscais, classificação fiscal, NCM reforma tributária, produtos serviços',
    priority: 0.8,
    changefreq: 'weekly',
  },
  creditos: {
    path: '/pages/creditos.html',
    title: 'Créditos Tributários CBS e IBS | Reforma360',
    description:
      'Identifique créditos aproveitáveis de CBS e IBS, origens elegíveis e potencial de economia na transição tributária.',
    keywords: 'créditos CBS, créditos IBS, aproveitamento crédito tributário, reforma tributária créditos',
    priority: 0.8,
    changefreq: 'weekly',
  },
  oportunidades: {
    path: '/pages/oportunidades.html',
    title: 'Oportunidades Fiscais da Reforma | Reforma360',
    description:
      'Oportunidades de economia tributária identificadas na simulação: créditos, categorias estratégicas e revisão de fornecedores.',
    keywords: 'oportunidades fiscais, economia tributária, redução carga tributária reforma',
    priority: 0.8,
    changefreq: 'weekly',
  },
  projecoes: {
    path: '/pages/projecoes.html',
    title: 'Projeções Plurianuais da Reforma Tributária | Reforma360',
    description:
      'Projeções de carga tributária de 2027 a 2033, cenários de transição, sensibilidade e evolução da economia estimada.',
    keywords: 'projeção reforma tributária, transição 2027 2033, cenários tributários, evolução CBS IBS',
    priority: 0.8,
    changefreq: 'weekly',
  },
  relatorios: {
    path: '/pages/relatorios.html',
    title: 'Relatórios e Exportações Tributárias | Reforma360',
    description:
      'Biblioteca de relatórios, exportação PDF, memória de cálculo e agendamentos para análise da Reforma Tributária.',
    keywords: 'relatório reforma tributária, exportar PDF fiscal, relatórios CBS IBS',
    priority: 0.7,
    changefreq: 'monthly',
  },
};

if (typeof window !== 'undefined') {
  window.SEO_PAGES = SEO_PAGES;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEO_PAGES };
}
