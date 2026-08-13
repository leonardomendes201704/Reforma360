const APP_NAV_ROUTES = {

  dashboard: 'dashboard.html',

  'nova-simulacao': 'nova-simulacao.html',

  'resultado-simulacao': 'resultado-simulacao.html',

  'memoria-calculo': 'memoria-calculo.html',

  operacoes: 'operacoes.html',

  creditos: 'creditos.html',

  oportunidades: 'oportunidades.html',

  projecoes: 'projecoes.html',

  relatorios: 'relatorios.html',

};



function createAppSidebar(activeItemId) {

  const items = AppSidebar.DEFAULT_ITEMS.map((item) => ({

    ...item,

    href: APP_NAV_ROUTES[item.id] ?? item.href ?? null,

  }));



  const instance = new AppSidebar({

    container: document.getElementById('app-sidebar-root'),

    items,

    activeItemId,

  });

  window.__appSidebar = instance;

  return instance;

}



function createAppTopbar(options = {}) {

  const container = document.getElementById('app-topbar-root');

  if (!container) {

    return null;

  }

  const userOnMenuClick = options.onMenuClick;



  return new AppTopbar({

    container,

    ...options,

    onMenuClick: () => {

      window.__appSidebar?.toggleMobile();

      if (typeof userOnMenuClick === 'function') {

        userOnMenuClick();

      }

    },

  });

}



if (typeof window !== 'undefined') {

  window.APP_NAV_ROUTES = APP_NAV_ROUTES;

  window.createAppSidebar = createAppSidebar;

  window.createAppTopbar = createAppTopbar;

}

