/**
 * SimulationAnalysis - Card "O que será analisado?" com grid de itens.
 *
 * Parâmetros principais:
 * - title: título do card
 * - headerIcon: classe Font Awesome do ícone do cabeçalho
 * - items: array de { id, label, icon, iconBg?, iconColor?, active? }
 * - colors: objeto com cores CSS customizáveis
 */
class SimulationAnalysis {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    label: '#1e293b',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    itemBorder: '#e2e8f0',
    itemBg: '#ffffff',
    headerIcon: '#1e293b',
    check: '#22c55e',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationAnalysis: container é obrigatório.');
    }

    this.title = options.title ?? 'O que será analisado?';
    this.headerIcon = options.headerIcon ?? 'fa-solid fa-bullseye';
    this.items = Array.isArray(options.items) ? [...options.items] : [];
    this.colors = { ...SimulationAnalysis.DEFAULT_COLORS, ...(options.colors ?? {}) };

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.items !== undefined) this.items = [...options.items];
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    this.render();
  }

  setItemActive(itemId, active = true) {
    const item = this.items.find((entry) => entry.id === itemId);
    if (!item) return;
    item.active = active;
    this.render();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _applyColors(card) {
    const c = this.colors;
    card.style.setProperty('--analysis-color-title', c.title);
    card.style.setProperty('--analysis-color-label', c.label);
    card.style.setProperty('--analysis-color-card-bg', c.cardBg);
    card.style.setProperty('--analysis-color-card-border', c.cardBorder);
    card.style.setProperty('--analysis-color-item-border', c.itemBorder);
    card.style.setProperty('--analysis-color-item-bg', c.itemBg);
    card.style.setProperty('--analysis-color-header-icon', c.headerIcon);
    card.style.setProperty('--analysis-color-check', c.check);
  }

  _renderItem(item) {
    const isActive = item.active !== false;
    const iconBg = item.iconBg ?? '#f1f5f9';
    const iconColor = item.iconColor ?? '#64748b';

    return `
      <li
        class="simulation-analysis-item${isActive ? '' : ' simulation-analysis-item--inactive'}"
        data-item-id="${this._escapeHtml(item.id)}"
      >
        <span
          class="simulation-analysis-item__icon"
          style="--item-icon-bg: ${iconBg}; --item-icon-color: ${iconColor};"
          aria-hidden="true"
        >
          <i class="${this._escapeHtml(item.icon)}"></i>
        </span>
        <p class="simulation-analysis-item__label">${this._escapeHtml(item.label)}</p>
        <span class="simulation-analysis-item__check" aria-hidden="true">
          <i class="fa-solid fa-check"></i>
        </span>
      </li>
    `;
  }

  render() {
    const itemsHtml = this.items.map((item) => this._renderItem(item)).join('');

    this.container.innerHTML = `
      <section class="simulation-analysis-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="simulation-analysis-card__header">
          <span class="simulation-analysis-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="simulation-analysis-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="simulation-analysis-card__grid">
          ${itemsHtml}
        </ul>
      </section>
    `;

    const card = this.container.querySelector('.simulation-analysis-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationAnalysis;
}

if (typeof window !== 'undefined') {
  window.SimulationAnalysis = SimulationAnalysis;
}
