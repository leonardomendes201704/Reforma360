/**
 * SimulationSummary - Card de resumo da simulação.
 *
 * Parâmetros principais:
 * - title: título do card
 * - headerIcon: classe Font Awesome do ícone do cabeçalho
 * - items: array de { id, label, value, icon }
 * - colors: objeto com cores CSS customizáveis
 */
class SimulationSummary {
  static DEFAULT_COLORS = {
    title: '#1e3a5f',
    text: '#1e3a5f',
    label: '#1e3a5f',
    value: '#1e3a5f',
    icon: '#1e3a5f',
    cardBg: '#faf8f5',
    cardBorder: '#ebe6df',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationSummary: container é obrigatório.');
    }

    this.title = options.title ?? 'Resumo da simulação';
    this.headerIcon = options.headerIcon ?? 'fa-regular fa-file-lines';
    this.items = Array.isArray(options.items) ? [...options.items] : [];
    this.colors = { ...SimulationSummary.DEFAULT_COLORS, ...(options.colors ?? {}) };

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

  setItemValue(itemId, value) {
    const item = this.items.find((entry) => entry.id === itemId);
    if (!item) return;
    item.value = value;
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
    card.style.setProperty('--summary-color-title', c.title);
    card.style.setProperty('--summary-color-text', c.text);
    card.style.setProperty('--summary-color-label', c.label);
    card.style.setProperty('--summary-color-value', c.value);
    card.style.setProperty('--summary-color-icon', c.icon);
    card.style.setProperty('--summary-color-card-bg', c.cardBg);
    card.style.setProperty('--summary-color-card-border', c.cardBorder);
  }

  _renderItem(item) {
    return `
      <li class="simulation-summary-card__row" data-item-id="${this._escapeHtml(item.id)}">
        <span class="simulation-summary-card__icon" aria-hidden="true">
          <i class="${this._escapeHtml(item.icon)}"></i>
        </span>
        <p class="simulation-summary-card__label">${this._escapeHtml(item.label)}</p>
        <p class="simulation-summary-card__value">${this._escapeHtml(item.value)}</p>
      </li>
    `;
  }

  render() {
    const itemsHtml = this.items.map((item) => this._renderItem(item)).join('');

    this.container.innerHTML = `
      <section class="simulation-summary-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="simulation-summary-card__header">
          <span class="simulation-summary-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="simulation-summary-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="simulation-summary-card__list">
          ${itemsHtml}
        </ul>
      </section>
    `;

    const card = this.container.querySelector('.simulation-summary-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationSummary;
}

if (typeof window !== 'undefined') {
  window.SimulationSummary = SimulationSummary;
}
