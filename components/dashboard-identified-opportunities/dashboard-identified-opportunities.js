/**
 * DashboardIdentifiedOpportunities - Card "Oportunidades identificadas" do Dashboard.
 *
 * Parâmetros principais:
 * - title
 * - items: array de { id, label, value, icon, color, iconBg }
 */
class DashboardIdentifiedOpportunities {
  static DEFAULT_ITEMS = [
    {
      id: 'credito',
      label: 'Maior aproveitamento de crédito',
      value: '+ R$ 184.200/ano',
      icon: 'fa-solid fa-credit-card',
      color: '#16a34a',
      iconBg: '#dcfce7',
    },
    {
      id: 'categoria',
      label: 'Redução em categoria estratégica',
      value: '+ R$ 97.500/ano',
      icon: 'fa-solid fa-tag',
      color: '#2563eb',
      iconBg: '#dbeafe',
    },
    {
      id: 'fornecedores',
      label: 'Revisão de fornecedores',
      value: '+ R$ 63.800/ano',
      icon: 'fa-solid fa-users',
      color: '#7c3aed',
      iconBg: '#ede9fe',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardIdentifiedOpportunities: container é obrigatório.');
    }

    this.title = options.title ?? 'Oportunidades identificadas';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(DashboardIdentifiedOpportunities.DEFAULT_ITEMS);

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
      .map(
        (item) => `
          <li class="dashboard-identified-opportunities__item" data-item-id="${this._escapeHtml(item.id)}">
            <span
              class="dashboard-identified-opportunities__icon"
              style="--dio-icon-color: ${this._escapeHtml(item.color)}; --dio-icon-bg: ${this._escapeHtml(item.iconBg)};"
              aria-hidden="true"
            >
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <div class="dashboard-identified-opportunities__content">
              <p class="dashboard-identified-opportunities__label">${this._escapeHtml(item.label)}</p>
              <p class="dashboard-identified-opportunities__value">${this._escapeHtml(item.value)}</p>
            </div>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="dashboard-identified-opportunities" aria-label="${this._escapeHtml(this.title)}">
        <header class="dashboard-identified-opportunities__header">
          <h2 class="dashboard-identified-opportunities__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="dashboard-identified-opportunities__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardIdentifiedOpportunities;
}

if (typeof window !== 'undefined') {
  window.DashboardIdentifiedOpportunities = DashboardIdentifiedOpportunities;
}
