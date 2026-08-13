/**
 * DashboardKpiCards - Cards de KPI da view Dashboard.
 *
 * Parâmetros principais:
 * - items: array de { id, label, value, icon, color, borderColor?, badge? }
 *   badge: { text, icon? }
 */
class DashboardKpiCards {
  static DEFAULT_ITEMS = [
    {
      id: 'economia-potencial',
      label: 'Economia potencial anual',
      value: 'R$ 364.280',
      icon: 'fa-solid fa-arrow-trend-up',
      color: '#16a34a',
      borderColor: '#bbf7d0',
      badge: { text: '8,7%', icon: 'fa-solid fa-arrow-down' },
    },
    {
      id: 'carga-atual',
      label: 'Carga atual',
      value: 'R$ 4,19 mi',
      icon: 'fa-solid fa-chart-pie',
      color: '#2563eb',
      borderColor: '#bfdbfe',
    },
    {
      id: 'carga-projetada',
      label: 'Carga projetada',
      value: 'R$ 3,82 mi',
      icon: 'fa-solid fa-chart-column',
      color: '#0891b2',
      borderColor: '#a5f3fc',
    },
    {
      id: 'creditos-aproveitaveis',
      label: 'Créditos aproveitáveis',
      value: 'R$ 512 mil',
      icon: 'fa-solid fa-wallet',
      color: '#0f766e',
      borderColor: '#99f6e4',
    },
    {
      id: 'confianca-simulacao',
      label: 'Confiança da simulação',
      value: '94%',
      icon: 'fa-solid fa-shield-check',
      color: '#7c3aed',
      borderColor: '#ddd6fe',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardKpiCards: container é obrigatório.');
    }

    this.ariaLabel = options.ariaLabel ?? 'Indicadores do dashboard';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(DashboardKpiCards.DEFAULT_ITEMS);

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

  _renderBadge(badge, color) {
    if (!badge) return '';

    const iconHtml = badge.icon
      ? `<i class="${this._escapeHtml(badge.icon)} dashboard-kpi-card__badge-icon" aria-hidden="true"></i>`
      : '';

    return `
      <span class="dashboard-kpi-card__badge" style="--dkpi-color: ${this._escapeHtml(color)}; --dkpi-badge-bg: ${this._escapeHtml(badge.bg ?? '#ecfdf5')};">
        ${iconHtml}
        <span>${this._escapeHtml(badge.text)}</span>
      </span>
    `;
  }

  _renderItems() {
    return this.items
      .map((item) => {
        const color = item.color ?? '#2563eb';
        const borderColor = item.borderColor ?? '#e2e8f0';

        return `
          <li
            class="dashboard-kpi-card"
            data-item-id="${this._escapeHtml(item.id)}"
            style="--dkpi-color: ${this._escapeHtml(color)}; --dkpi-border-color: ${this._escapeHtml(borderColor)};"
          >
            <span class="dashboard-kpi-card__icon" aria-hidden="true">
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <div class="dashboard-kpi-card__content">
              <p class="dashboard-kpi-card__label">${this._escapeHtml(item.label)}</p>
              <div class="dashboard-kpi-card__value-row">
                <p class="dashboard-kpi-card__value">${this._escapeHtml(item.value)}</p>
                ${this._renderBadge(item.badge, color)}
              </div>
            </div>
          </li>
        `;
      })
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <ul class="dashboard-kpi-cards" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${this._renderItems()}
      </ul>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardKpiCards;
}

if (typeof window !== 'undefined') {
  window.DashboardKpiCards = DashboardKpiCards;
}
