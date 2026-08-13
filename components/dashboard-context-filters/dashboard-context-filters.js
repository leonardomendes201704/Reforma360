/**
 * DashboardContextFilters - Indicadores de contexto da view Dashboard.
 *
 * Parâmetros principais:
 * - items: array de { id, label, value, icon }
 */
class DashboardContextFilters {
  static DEFAULT_ITEMS = [
    {
      id: 'regime',
      label: 'Regime:',
      value: 'Lucro Presumido',
      icon: 'fa-solid fa-file-invoice',
    },
    {
      id: 'uf',
      label: 'UF:',
      value: 'SP',
      icon: 'fa-solid fa-location-dot',
    },
    {
      id: 'segmento',
      label: 'Segmento:',
      value: 'Comércio',
      icon: 'fa-solid fa-tag',
    },
    {
      id: 'periodo',
      label: 'Período analisado:',
      value: 'Últimos 12 meses',
      icon: 'fa-regular fa-calendar',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardContextFilters: container é obrigatório.');
    }

    this.ariaLabel = options.ariaLabel ?? 'Filtros de contexto do dashboard';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(DashboardContextFilters.DEFAULT_ITEMS);

    this.render();
  }

  update(options = {}) {
    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
    if (options.items !== undefined) this.items = structuredClone(options.items);
    this.render();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _renderItems() {
    return this.items
      .map(
        (item) => `
          <li class="dashboard-context-filter" data-filter-id="${this._escapeHtml(item.id)}">
            <span class="dashboard-context-filter__icon" aria-hidden="true">
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <p class="dashboard-context-filter__text">
              <span class="dashboard-context-filter__label">${this._escapeHtml(item.label)}</span>
              <span class="dashboard-context-filter__value"> ${this._escapeHtml(item.value)}</span>
            </p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <ul class="dashboard-context-filters" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${this._renderItems()}
      </ul>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardContextFilters;
}

if (typeof window !== 'undefined') {
  window.DashboardContextFilters = DashboardContextFilters;
}
