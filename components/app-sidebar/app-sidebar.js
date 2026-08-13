/**
 * AppSidebar - Menu lateral recolhível da aplicação.
 *
 * Parâmetros principais:
 * - items: array de { id, label, icon, href?, activeIconBox? }
 * - activeItemId: id do item ativo
 * - collapsed: estado inicial recolhido
 * - helpCard: { title, text, buttonLabel, icon? }
 * - logo: { primary, accent }
 * - colors: objeto com cores CSS customizáveis
 * - onNavigate: callback (itemId) => void
 * - onCollapseChange: callback (collapsed) => void
 * - onHelpClick: callback () => void
 */
class AppSidebar {
  static DEFAULT_COLORS = {
    bg: '#ffffff',
    border: '#e2e8f0',
    text: '#475569',
    textActive: '#0f2d6b',
    logoPrimary: '#0047bb',
    logoAccent: '#00b5b5',
    activeBg: '#ebf4ff',
    activeIconBg: '#2563eb',
    helpBg: '#eff6ff',
    helpBorder: '#bfdbfe',
    helpTitle: '#0f2d6b',
    helpText: '#64748b',
    helpBtnBorder: '#2563eb',
    helpBtnText: '#2563eb',
    toggle: '#94a3b8',
    toggleHover: '#2563eb',
  };

  static DEFAULT_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high', href: 'dashboard.html' },
    {
      id: 'nova-simulacao',
      label: 'Nova Simulação',
      icon: 'fa-solid fa-plus',
      href: 'nova-simulacao.html',
      activeIconBox: true,
    },
    { id: 'operacoes', label: 'Operações', icon: 'fa-solid fa-briefcase', href: 'operacoes.html' },
    { id: 'creditos', label: 'Créditos', icon: 'fa-solid fa-coins', href: 'creditos.html' },
    { id: 'oportunidades', label: 'Oportunidades', icon: 'fa-regular fa-lightbulb', href: 'oportunidades.html' },
    { id: 'projecoes', label: 'Projeções', icon: 'fa-solid fa-chart-line', href: 'projecoes.html' },
    { id: 'relatorios', label: 'Relatórios', icon: 'fa-regular fa-file-lines', href: 'relatorios.html' },
    { id: 'configuracoes', label: 'Configurações', icon: 'fa-solid fa-gear' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('AppSidebar: container é obrigatório.');
    }

    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(AppSidebar.DEFAULT_ITEMS);
    this.activeItemId = options.activeItemId ?? 'nova-simulacao';
    this.collapsed = options.collapsed === true;
    this.logo = {
      primary: options.logo?.primary ?? 'Reforma',
      accent: options.logo?.accent ?? '360',
    };
    this.helpCard = {
      title: options.helpCard?.title ?? 'Precisa de ajuda?',
      text: options.helpCard?.text ?? 'Fale com nosso time de especialistas.',
      buttonLabel: options.helpCard?.buttonLabel ?? 'Falar com especialista',
      icon: options.helpCard?.icon ?? 'fa-solid fa-headset',
    };
    this.colors = { ...AppSidebar.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onNavigate = typeof options.onNavigate === 'function' ? options.onNavigate : null;
    this.onCollapseChange = typeof options.onCollapseChange === 'function' ? options.onCollapseChange : null;
    this.onHelpClick = typeof options.onHelpClick === 'function' ? options.onHelpClick : null;

    this.mobileOpen = false;
    this._mobileQuery = window.matchMedia('(max-width: 1100px)');

    this._handleNavigate = this._handleNavigate.bind(this);
    this._handleToggle = this._handleToggle.bind(this);
    this._handleHelpClick = this._handleHelpClick.bind(this);
    this._handleBackdropClick = this._handleBackdropClick.bind(this);
    this._handleMobileQueryChange = this._handleMobileQueryChange.bind(this);
    this._handleEscapeKey = this._handleEscapeKey.bind(this);

    this._bindMobileListeners();
    this.render();
  }

  static MOBILE_MAX_WIDTH = 1100;

  _bindMobileListeners() {
    if (this._mobileListenersBound) return;
    this._mobileListenersBound = true;

    this._mobileQuery.addEventListener('change', this._handleMobileQueryChange);
    document.addEventListener('keydown', this._handleEscapeKey);
    window.addEventListener('app-sidebar:toggle-mobile', () => this.toggleMobile());
  }

  _isMobile() {
    return this._mobileQuery.matches;
  }

  openMobile() {
    if (!this._isMobile()) return;
    this.mobileOpen = true;
    this._syncMobileState();
  }

  closeMobile() {
    if (!this.mobileOpen) return;
    this.mobileOpen = false;
    this._syncMobileState();
  }

  toggleMobile() {
    if (!this._isMobile()) return;
    if (this.mobileOpen) {
      this.closeMobile();
    } else {
      this.openMobile();
    }
  }

  _syncMobileState() {
    const sidebar = this.container?.querySelector('.app-sidebar');
    const backdrop = this.container?.querySelector('.app-sidebar-backdrop');
    const toggle = this.container?.querySelector('.app-sidebar__toggle');

    sidebar?.classList.toggle('app-sidebar--mobile-open', this.mobileOpen);
    backdrop?.classList.toggle('app-sidebar-backdrop--visible', this.mobileOpen);
    document.body.classList.toggle('app-sidebar-mobile-open', this.mobileOpen);

    if (toggle && this._isMobile()) {
      const label = this.mobileOpen ? 'Fechar menu' : 'Abrir menu';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('aria-expanded', String(this.mobileOpen));
    }
  }

  _handleBackdropClick() {
    this.closeMobile();
  }

  _handleMobileQueryChange() {
    if (!this._isMobile()) {
      this.closeMobile();
    }
    this._syncMobileState();
  }

  _handleEscapeKey(event) {
    if (event.key === 'Escape' && this.mobileOpen) {
      this.closeMobile();
    }
  }

  update(options = {}) {
    if (options.items !== undefined) this.items = structuredClone(options.items);
    if (options.activeItemId !== undefined) this.activeItemId = options.activeItemId;
    if (options.collapsed !== undefined) this.collapsed = options.collapsed === true;
    if (options.logo !== undefined) this.logo = { ...this.logo, ...options.logo };
    if (options.helpCard !== undefined) this.helpCard = { ...this.helpCard, ...options.helpCard };
    if (options.colors !== undefined) this.colors = { ...this.colors, ...options.colors };
    if (options.onNavigate !== undefined) {
      this.onNavigate = typeof options.onNavigate === 'function' ? options.onNavigate : null;
    }
    if (options.onCollapseChange !== undefined) {
      this.onCollapseChange = typeof options.onCollapseChange === 'function' ? options.onCollapseChange : null;
    }
    if (options.onHelpClick !== undefined) {
      this.onHelpClick = typeof options.onHelpClick === 'function' ? options.onHelpClick : null;
    }
    this.render();
  }

  setCollapsed(collapsed) {
    this.collapsed = collapsed === true;
    this.render();
    this.onCollapseChange?.(this.collapsed);
  }

  toggleCollapsed() {
    this.setCollapsed(!this.collapsed);
  }

  setActiveItem(itemId) {
    this.activeItemId = itemId;
    this.render();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _applyColors(sidebar) {
    const c = this.colors;
    sidebar.style.setProperty('--as-color-bg', c.bg);
    sidebar.style.setProperty('--as-color-border', c.border);
    sidebar.style.setProperty('--as-color-text', c.text);
    sidebar.style.setProperty('--as-color-text-active', c.textActive);
    sidebar.style.setProperty('--as-color-logo-primary', c.logoPrimary);
    sidebar.style.setProperty('--as-color-logo-accent', c.logoAccent);
    sidebar.style.setProperty('--as-color-active-bg', c.activeBg);
    sidebar.style.setProperty('--as-color-active-icon-bg', c.activeIconBg);
    sidebar.style.setProperty('--as-color-help-bg', c.helpBg);
    sidebar.style.setProperty('--as-color-help-border', c.helpBorder);
    sidebar.style.setProperty('--as-color-help-title', c.helpTitle);
    sidebar.style.setProperty('--as-color-help-text', c.helpText);
    sidebar.style.setProperty('--as-color-help-btn-border', c.helpBtnBorder);
    sidebar.style.setProperty('--as-color-help-btn-text', c.helpBtnText);
    sidebar.style.setProperty('--as-color-toggle', c.toggle);
    sidebar.style.setProperty('--as-color-toggle-hover', c.toggleHover);
  }

  _renderIcon(item, isActive) {
    if (isActive && item.activeIconBox) {
      return `<span class="app-sidebar__icon-box"><i class="${this._escapeHtml(item.icon)}" aria-hidden="true"></i></span>`;
    }
    return `<i class="${this._escapeHtml(item.icon)} app-sidebar__icon" aria-hidden="true"></i>`;
  }

  _renderNavItems() {
    return this.items
      .map((item) => {
        const isActive = item.id === this.activeItemId;
        const activeClass = isActive ? ' app-sidebar__link--active' : '';
        const ariaCurrent = isActive ? ' aria-current="page"' : '';
        const tag = item.href ? 'a' : 'button';
        const hrefAttr = item.href ? ` href="${this._escapeHtml(item.href)}"` : '';
        const typeAttr = item.href ? '' : ' type="button"';

        return `
          <li>
            <${tag}
              class="app-sidebar__link${activeClass}"
              data-item-id="${this._escapeHtml(item.id)}"
              title="${this._escapeHtml(item.label)}"${hrefAttr}${typeAttr}${ariaCurrent}
            >
              ${this._renderIcon(item, isActive)}
              <span class="app-sidebar__label">${this._escapeHtml(item.label)}</span>
            </${tag}>
          </li>
        `;
      })
      .join('');
  }

  _handleNavigate(event) {
    const element = event.currentTarget;
    const itemId = element.dataset.itemId;
    if (!itemId) return;

    const item = this.items.find((entry) => entry.id === itemId);
    this.onNavigate?.(itemId);

    if (this._isMobile()) {
      this.closeMobile();
    }

    if (item?.href) {
      return;
    }

    event.preventDefault();
    this.activeItemId = itemId;
    this.render();
  }

  _handleToggle() {
    if (this._isMobile()) {
      this.closeMobile();
      return;
    }
    this.toggleCollapsed();
  }

  _handleHelpClick() {
    this.onHelpClick?.();
  }

  render() {
    const collapsedClass = this.collapsed ? ' app-sidebar--collapsed' : '';
    const isMobile = this._isMobile();
    const toggleLabel = isMobile
      ? this.mobileOpen
        ? 'Fechar menu'
        : 'Abrir menu'
      : this.collapsed
        ? 'Expandir menu'
        : 'Recolher menu';
    const toggleIcon = isMobile
      ? 'fa-solid fa-xmark'
      : this.collapsed
        ? 'fa-solid fa-angles-right'
        : 'fa-solid fa-angles-left';

    this.container.innerHTML = `
      <button
        type="button"
        class="app-sidebar-backdrop"
        aria-label="Fechar menu"
        tabindex="-1"
      ></button>
      <aside class="app-sidebar${collapsedClass}" aria-label="Menu principal">
        <div class="app-sidebar__header">
          <button type="button" class="app-sidebar__logo" aria-label="Reforma360">
            <span class="app-sidebar__logo-primary">${this._escapeHtml(this.logo.primary)}</span>
            <span class="app-sidebar__logo-accent-wrap">
              <span class="app-sidebar__logo-ring" aria-hidden="true"></span>
              <span class="app-sidebar__logo-accent">${this._escapeHtml(this.logo.accent)}</span>
            </span>
          </button>
          <button
            type="button"
            class="app-sidebar__toggle"
            aria-label="${this._escapeHtml(toggleLabel)}"
            aria-expanded="${isMobile ? this.mobileOpen : !this.collapsed}"
          >
            <i class="${toggleIcon}" aria-hidden="true"></i>
          </button>
        </div>

        <nav class="app-sidebar__nav" aria-label="Navegação">
          <ul class="app-sidebar__list">
            ${this._renderNavItems()}
          </ul>
        </nav>

        <div class="app-sidebar__footer">
          <div class="app-sidebar__help">
            <i class="${this._escapeHtml(this.helpCard.icon)} app-sidebar__help-icon" aria-hidden="true"></i>
            <h3 class="app-sidebar__help-title">${this._escapeHtml(this.helpCard.title)}</h3>
            <p class="app-sidebar__help-text">${this._escapeHtml(this.helpCard.text)}</p>
            <button type="button" class="app-sidebar__help-btn">${this._escapeHtml(this.helpCard.buttonLabel)}</button>
          </div>
        </div>
      </aside>
    `;

    const sidebar = this.container.querySelector('.app-sidebar');
    this._applyColors(sidebar);

    this.container.querySelector('.app-sidebar__toggle')?.addEventListener('click', this._handleToggle);
    this.container.querySelector('.app-sidebar-backdrop')?.addEventListener('click', this._handleBackdropClick);
    this.container.querySelector('.app-sidebar__help-btn')?.addEventListener('click', this._handleHelpClick);
    this.container.querySelectorAll('.app-sidebar__link').forEach((link) => {
      link.addEventListener('click', this._handleNavigate);
    });

    this._syncMobileState();
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AppSidebar;
}

if (typeof window !== 'undefined') {
  window.AppSidebar = AppSidebar;
}
