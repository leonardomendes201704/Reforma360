/**
 * OperationsClassificationPending - Card "Pendências de classificação".
 *
 * Parâmetros principais:
 * - title, headerIcon
 * - items: array de { id, label, value }
 * - action: { id, label }
 * - onAction: callback (actionId) => void
 */
class OperationsClassificationPending {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    label: '#64748b',
    value: '#1e293b',
    headerIcon: '#ea580c',
    accent: '#2563eb',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
  };

  static DEFAULT_ITEMS = [
    { id: 'cfop', label: 'CFOP sem regra definida', value: '42' },
    { id: 'ncm', label: 'NCM pendente de revisão', value: '31' },
    { id: 'credito', label: 'Itens com crédito duvidoso', value: '18' },
    { id: 'servicos', label: 'Serviços com premissa manual', value: '9' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsClassificationPending: container é obrigatório.');
    }

    this.title = options.title ?? 'Pendências de classificação';
    this.headerIcon = options.headerIcon ?? 'fa-solid fa-triangle-exclamation';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(OperationsClassificationPending.DEFAULT_ITEMS);
    this.action = {
      id: options.action?.id ?? 'revisar-pendencias',
      label: options.action?.label ?? 'Revisar pendências',
    };
    this.colors = { ...OperationsClassificationPending.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleActionClick = this._handleActionClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.items !== undefined) this.items = structuredClone(options.items);
    if (options.action !== undefined) this.action = { ...this.action, ...options.action };
    if (options.colors !== undefined) this.colors = { ...this.colors, ...options.colors };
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
          <li class="operations-pending-card__row" data-item-id="${this._escapeHtml(item.id)}">
            <p class="operations-pending-card__label">${this._escapeHtml(item.label)}</p>
            <p class="operations-pending-card__value">${this._escapeHtml(item.value)}</p>
          </li>
        `
      )
      .join('');
  }

  _applyColors(card) {
    const c = this.colors;
    card.style.setProperty('--op-color-title', c.title);
    card.style.setProperty('--op-color-label', c.label);
    card.style.setProperty('--op-color-value', c.value);
    card.style.setProperty('--op-color-warning', c.headerIcon);
    card.style.setProperty('--op-color-accent', c.accent);
    card.style.setProperty('--op-color-card-bg', c.cardBg);
    card.style.setProperty('--op-color-card-border', c.cardBorder);
  }

  _handleActionClick() {
    this.onAction?.(this.action.id);
  }

  render() {
    this.container.innerHTML = `
      <section class="operations-pending-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="operations-pending-card__header">
          <span class="operations-pending-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="operations-pending-card__title">${this._escapeHtml(this.title)}</h2>
        </header>

        <ul class="operations-pending-card__list">
          ${this._renderItems()}
        </ul>

        <button type="button" class="operations-pending-card__action" data-action-id="${this._escapeHtml(this.action.id)}">
          ${this._escapeHtml(this.action.label)}
        </button>
      </section>
    `;

    this.container.querySelector('.operations-pending-card__action')?.addEventListener('click', this._handleActionClick);

    const card = this.container.querySelector('.operations-pending-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsClassificationPending;
}

if (typeof window !== 'undefined') {
  window.OperationsClassificationPending = OperationsClassificationPending;
}
