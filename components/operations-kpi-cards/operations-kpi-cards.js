/**
 * OperationsKpiCards - Cards de KPI da view Operações.
 *
 * Parâmetros principais:
 * - items: array de { id, label, value, subtitle, icon, iconBg?, valueColor? }
 */
class OperationsKpiCards {
  static DEFAULT_ITEMS = [
    {
      id: 'documentos',
      label: 'Documentos importados',
      value: '128',
      subtitle: 'NF-e e NFS-e',
      icon: 'fa-regular fa-file-lines',
      iconBg: '#eff6ff',
      valueColor: '#2563eb',
    },
    {
      id: 'itens-analisados',
      label: 'Itens analisados',
      value: '12.483',
      subtitle: '98,6% classificados',
      icon: 'fa-solid fa-layer-group',
      iconBg: '#ecfeff',
      valueColor: '#0891b2',
    },
    {
      id: 'faturamento',
      label: 'Faturamento coberto',
      value: 'R$ 18,5 mi',
      subtitle: 'últimos 12 meses',
      icon: 'fa-solid fa-chart-column',
      iconBg: '#ecfdf5',
      valueColor: '#16a34a',
    },
    {
      id: 'atencao',
      label: 'Itens com atenção',
      value: '214',
      subtitle: 'pendentes de revisão',
      icon: 'fa-solid fa-triangle-exclamation',
      iconBg: '#fff7ed',
      valueColor: '#ea580c',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsKpiCards: container é obrigatório.');
    }

    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(OperationsKpiCards.DEFAULT_ITEMS);
    this.ariaLabel = options.ariaLabel ?? 'Indicadores de operações';
    this.columns = options.columns ?? 4;
    this.render();
  }

  update(options = {}) {
    if (options.items !== undefined) {
      this.items = structuredClone(options.items);
    }
    if (options.ariaLabel !== undefined) {
      this.ariaLabel = options.ariaLabel;
    }
    if (options.columns !== undefined) {
      this.columns = options.columns;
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
          <li
            class="operations-kpi-card"
            style="--kpi-icon-bg: ${this._escapeHtml(item.iconBg ?? '#eff6ff')}; --kpi-value-color: ${this._escapeHtml(item.valueColor ?? '#2563eb')};"
          >
            <span class="operations-kpi-card__icon" aria-hidden="true">
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <div class="operations-kpi-card__content">
              <p class="operations-kpi-card__label">${this._escapeHtml(item.label)}</p>
              <p class="operations-kpi-card__value">${this._escapeHtml(item.value)}</p>
              ${item.subtitle ? `<p class="operations-kpi-card__subtitle">${this._escapeHtml(item.subtitle)}</p>` : ''}
            </div>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <ul class="operations-kpi-cards operations-kpi-cards--cols-${this.columns}" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${this._renderItems()}
      </ul>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsKpiCards;
}

if (typeof window !== 'undefined') {
  window.OperationsKpiCards = OperationsKpiCards;
}
