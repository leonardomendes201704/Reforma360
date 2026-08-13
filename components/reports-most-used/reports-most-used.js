/**
 * ReportsMostUsed - Card "Relatórios mais utilizados" da view Relatórios.
 *
 * Parâmetros principais:
 * - title: título do card
 * - items: array de { id, label, downloads, lastUsed, icon, iconBg?, iconColor?, valueColor? }
 */
class ReportsMostUsed {
  static DEFAULT_ITEMS = [
    {
      id: 'resumo-executivo',
      label: 'Resumo executivo',
      downloads: '84',
      lastUsed: '13/08/2033',
      icon: 'fa-regular fa-file-lines',
      iconBg: '#eff6ff',
      iconColor: '#2563eb',
      valueColor: '#16a34a',
    },
    {
      id: 'creditos',
      label: 'Créditos',
      downloads: '72',
      lastUsed: '12/08/2033',
      icon: 'fa-solid fa-wallet',
      iconBg: '#ecfeff',
      iconColor: '#0891b2',
      valueColor: '#0891b2',
    },
    {
      id: 'oportunidades',
      label: 'Oportunidades',
      downloads: '61',
      lastUsed: '12/08/2033',
      icon: 'fa-regular fa-lightbulb',
      iconBg: '#f5f3ff',
      iconColor: '#7c3aed',
      valueColor: '#7c3aed',
    },
    {
      id: 'projecoes',
      label: 'Projeções',
      downloads: '58',
      lastUsed: '11/08/2033',
      icon: 'fa-solid fa-chart-line',
      iconBg: '#eff6ff',
      iconColor: '#2563eb',
      valueColor: '#2563eb',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ReportsMostUsed: container é obrigatório.');
    }

    this.title = options.title ?? 'Relatórios mais utilizados';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(ReportsMostUsed.DEFAULT_ITEMS);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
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
      .map((item) => {
        const iconBg = item.iconBg ?? '#eff6ff';
        const iconColor = item.iconColor ?? '#2563eb';
        const valueColor = item.valueColor ?? iconColor;

        return `
          <li
            class="reports-most-used-item"
            data-item-id="${this._escapeHtml(item.id)}"
            style="--rmu-icon-bg: ${this._escapeHtml(iconBg)}; --rmu-icon-color: ${this._escapeHtml(iconColor)}; --rmu-value-color: ${this._escapeHtml(valueColor)};"
          >
            <span class="reports-most-used-item__icon" aria-hidden="true">
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <div class="reports-most-used-item__content">
              <p class="reports-most-used-item__label">${this._escapeHtml(item.label)}</p>
              <div class="reports-most-used-item__metric">
                <p class="reports-most-used-item__value">${this._escapeHtml(item.downloads)}</p>
                <p class="reports-most-used-item__downloads">downloads</p>
              </div>
              <p class="reports-most-used-item__last-used">Último uso: ${this._escapeHtml(item.lastUsed)}</p>
            </div>
          </li>
        `;
      })
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="reports-most-used-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="reports-most-used-card__title">${this._escapeHtml(this.title)}</h2>
        <ul class="reports-most-used-card__grid">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReportsMostUsed;
}

if (typeof window !== 'undefined') {
  window.ReportsMostUsed = ReportsMostUsed;
}
