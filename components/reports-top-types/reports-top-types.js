/**
 * ReportsTopTypes - Card "Tipos mais gerados" da sidebar de Relatórios.
 */
class ReportsTopTypes {
  static DEFAULT_ITEMS = [
    { id: 'executivo', rank: 1, label: 'Executivo', value: '84' },
    { id: 'analitico', rank: 2, label: 'Analítico', value: '92' },
    { id: 'operacional', rank: 3, label: 'Operacional', value: '51' },
    { id: 'tecnico', rank: 4, label: 'Técnico', value: '21' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ReportsTopTypes: container é obrigatório.');
    }

    this.title = options.title ?? 'Tipos mais gerados';
    this.headerIcon = options.headerIcon ?? 'fa-solid fa-trophy';
    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(ReportsTopTypes.DEFAULT_ITEMS);
    this.action = {
      id: options.action?.id ?? 'ver-ranking',
      label: options.action?.label ?? 'Ver ranking completo',
    };
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleActionClick = this._handleActionClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.items !== undefined) this.items = structuredClone(options.items);
    if (options.action !== undefined) this.action = { ...this.action, ...options.action };
    if (options.onAction !== undefined) {
      this.onAction = typeof options.onAction === 'function' ? options.onAction : null;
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
          <li class="reports-top-types-card__row" data-item-id="${this._escapeHtml(item.id)}">
            <span class="reports-top-types-card__rank" aria-hidden="true">${this._escapeHtml(item.rank)}</span>
            <p class="reports-top-types-card__label">${this._escapeHtml(item.label)}</p>
            <p class="reports-top-types-card__value">${this._escapeHtml(item.value)}</p>
          </li>
        `
      )
      .join('');
  }

  _handleActionClick() {
    this.onAction?.(this.action.id);
  }

  render() {
    this.container.innerHTML = `
      <section class="reports-top-types-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="reports-top-types-card__header">
          <span class="reports-top-types-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="reports-top-types-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="reports-top-types-card__list">
          ${this._renderItems()}
        </ul>
        <button type="button" class="reports-top-types-card__action" data-action-id="${this._escapeHtml(this.action.id)}">
          ${this._escapeHtml(this.action.label)}
        </button>
      </section>
    `;

    this.container.querySelector('.reports-top-types-card__action')?.addEventListener('click', this._handleActionClick);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReportsTopTypes;
}

if (typeof window !== 'undefined') {
  window.ReportsTopTypes = ReportsTopTypes;
}
