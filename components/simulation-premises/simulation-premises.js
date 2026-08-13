/**
 * SimulationPremises - Card "Premissas da simulação".
 *
 * Parâmetros principais:
 * - title: título do card
 * - headerIcon: classe Font Awesome do ícone do cabeçalho
 * - items: array de { id, text, active? }
 * - colors: objeto com cores CSS customizáveis
 */
class SimulationPremises {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    text: '#475569',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    headerIcon: '#1e293b',
    check: '#22c55e',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationPremises: container é obrigatório.');
    }

    this.title = options.title ?? 'Premissas da simulação';
    this.headerIcon = options.headerIcon ?? 'fa-regular fa-clipboard';
    this.items = Array.isArray(options.items) ? [...options.items] : [];
    this.colors = { ...SimulationPremises.DEFAULT_COLORS, ...(options.colors ?? {}) };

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
    card.style.setProperty('--premises-color-title', c.title);
    card.style.setProperty('--premises-color-text', c.text);
    card.style.setProperty('--premises-color-card-bg', c.cardBg);
    card.style.setProperty('--premises-color-card-border', c.cardBorder);
    card.style.setProperty('--premises-color-header-icon', c.headerIcon);
    card.style.setProperty('--premises-color-check', c.check);
  }

  _renderItem(item) {
    const isActive = item.active !== false;

    return `
      <li
        class="simulation-premises-item${isActive ? '' : ' simulation-premises-item--inactive'}"
        data-item-id="${this._escapeHtml(item.id)}"
      >
        <span class="simulation-premises-item__check" aria-hidden="true">
          <i class="fa-solid fa-check"></i>
        </span>
        <p class="simulation-premises-item__text">${this._escapeHtml(item.text)}</p>
      </li>
    `;
  }

  render() {
    const itemsHtml = this.items.map((item) => this._renderItem(item)).join('');

    this.container.innerHTML = `
      <section class="simulation-premises-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="simulation-premises-card__header">
          <span class="simulation-premises-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="simulation-premises-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="simulation-premises-card__list">
          ${itemsHtml}
        </ul>
      </section>
    `;

    const card = this.container.querySelector('.simulation-premises-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationPremises;
}

if (typeof window !== 'undefined') {
  window.SimulationPremises = SimulationPremises;
}
