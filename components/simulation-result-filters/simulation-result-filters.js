/**
 * SimulationResultFilters - Filtros de contexto + badge de status da simulação.
 *
 * Parâmetros principais:
 * - items: array de { id, label, value, icon }
 * - status: { label, icon? }
 */
class SimulationResultFilters {
  static DEFAULT_ITEMS = [
    {
      id: 'cenario',
      label: 'Cenário:',
      value: '2033',
      icon: 'fa-solid fa-calendar-days',
    },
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
      label: 'Período:',
      value: 'Últimos 12 meses',
      icon: 'fa-regular fa-calendar',
    },
  ];

  static DEFAULT_STATUS = {
    label: 'Simulação concluída',
    icon: 'fa-solid fa-circle-check',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultFilters: container é obrigatório.');
    }

    this.ariaLabel = options.ariaLabel ?? 'Filtros da simulação';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(SimulationResultFilters.DEFAULT_ITEMS);
    this.status = { ...SimulationResultFilters.DEFAULT_STATUS, ...(options.status ?? {}) };

    this.render();
  }

  update(options = {}) {
    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
    if (options.items !== undefined) this.items = structuredClone(options.items);
    if (options.status !== undefined) {
      this.status = { ...this.status, ...options.status };
    }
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
          <li class="simulation-result-filters__item" data-filter-id="${this._escapeHtml(item.id)}">
            <span class="simulation-result-filters__icon" aria-hidden="true">
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <p class="simulation-result-filters__text">
              <span class="simulation-result-filters__label">${this._escapeHtml(item.label)}</span>
              <span class="simulation-result-filters__value"> ${this._escapeHtml(item.value)}</span>
            </p>
          </li>
        `
      )
      .join('');
  }

  _renderStatus() {
    const icon = this.status.icon
      ? `<i class="simulation-result-filters__status-icon ${this._escapeHtml(this.status.icon)}" aria-hidden="true"></i>`
      : '';

    return `
      <span class="simulation-result-filters__status">
        ${icon}
        <span>${this._escapeHtml(this.status.label)}</span>
      </span>
    `;
  }

  render() {
    this.container.innerHTML = `
      <div class="simulation-result-filters page-section" aria-label="${this._escapeHtml(this.ariaLabel)}">
        <ul class="simulation-result-filters__list">
          ${this._renderItems()}
        </ul>
        ${this._renderStatus()}
      </div>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationResultFilters;
}

if (typeof window !== 'undefined') {
  window.SimulationResultFilters = SimulationResultFilters;
}
