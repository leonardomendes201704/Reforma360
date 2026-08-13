/**
 * OperationsInsightBanners - Banners informativos da view Operações.
 *
 * Parâmetros principais:
 * - items: array de banners com title, text, variant, icon, action?
 * - onAction: callback (actionId) => void
 */
class OperationsInsightBanners {
  static DEFAULT_ITEMS = [
    {
      id: 'base-pronta',
      variant: 'success',
      title: 'Base pronta para simulação',
      text: '96,8% das operações já estão validadas para cálculo.',
      icon: 'fa-solid fa-check',
      iconStyle: 'circle',
    },
    {
      id: 'memoria-rastreabilidade',
      variant: 'info',
      title: 'Memória e rastreabilidade',
      text: 'Cada operação possui origem, classificação e justificativa consultável.',
      icon: 'fa-regular fa-file-lines',
      iconStyle: 'square',
      action: {
        id: 'ver-historico',
        label: 'Ver histórico',
      },
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsInsightBanners: container é obrigatório.');
    }

    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(OperationsInsightBanners.DEFAULT_ITEMS);
    this.ariaLabel = options.ariaLabel ?? 'Informações das operações';
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleActionClick = this._handleActionClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.items !== undefined) this.items = structuredClone(options.items);
    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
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

  _renderIcon(item) {
    const iconClass =
      item.iconStyle === 'square'
        ? 'operations-insight-banner__icon operations-insight-banner__icon--square'
        : 'operations-insight-banner__icon';

    return `<span class="${iconClass}" aria-hidden="true"><i class="${this._escapeHtml(item.icon)}"></i></span>`;
  }

  _renderAction(item) {
    if (!item.action) return '';

    return `
      <button
        type="button"
        class="operations-insight-banner__action"
        data-action-id="${this._escapeHtml(item.action.id)}"
      >
        ${this._escapeHtml(item.action.label)}
      </button>
    `;
  }

  _renderItems() {
    return this.items
      .map(
        (item) => `
          <li class="operations-insight-banner operations-insight-banner--${this._escapeHtml(item.variant ?? 'info')}">
            ${this._renderIcon(item)}
            <div class="operations-insight-banner__content">
              <h3 class="operations-insight-banner__title">${this._escapeHtml(item.title)}</h3>
              <p class="operations-insight-banner__text">${this._escapeHtml(item.text)}</p>
            </div>
            ${this._renderAction(item)}
          </li>
        `
      )
      .join('');
  }

  _handleActionClick(event) {
    const actionId = event.currentTarget.dataset.actionId;
    if (!actionId) return;
    this.onAction?.(actionId);
  }

  render() {
    this.container.innerHTML = `
      <ul class="operations-insight-banners" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${this._renderItems()}
      </ul>
    `;

    this.container.querySelectorAll('.operations-insight-banner__action').forEach((button) => {
      button.addEventListener('click', this._handleActionClick);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsInsightBanners;
}

if (typeof window !== 'undefined') {
  window.OperationsInsightBanners = OperationsInsightBanners;
}
