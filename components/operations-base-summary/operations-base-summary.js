/**
 * OperationsBaseSummary - Card "Resumo da base" da sidebar de Operações.
 *
 * Parâmetros principais:
 * - title, headerIcon
 * - items: array de { id, label, value, icon }
 * - colors: objeto com cores CSS customizáveis
 */
class OperationsBaseSummary {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    label: '#475569',
    value: '#1e293b',
    icon: '#2563eb',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
  };

  static DEFAULT_ITEMS = [
    {
      id: 'empresa',
      label: 'Empresa:',
      value: 'Empresa Exemplo Ltda',
      icon: 'fa-regular fa-building',
    },
    {
      id: 'periodo',
      label: 'Período:',
      value: 'Últimos 12 meses',
      icon: 'fa-regular fa-clock',
    },
    {
      id: 'cobertura',
      label: 'Cobertura:',
      value: '96,8% do faturamento',
      icon: 'fa-solid fa-shield-check',
    },
    {
      id: 'ultima-importacao',
      label: 'Última importação:',
      value: '13/08/2033 08:42',
      icon: 'fa-regular fa-calendar',
    },
    {
      id: 'arquivos',
      label: 'Arquivos processados:',
      value: '128',
      icon: 'fa-regular fa-file-lines',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsBaseSummary: container é obrigatório.');
    }

    this.title = options.title ?? 'Resumo da base';
    this.headerIcon = options.headerIcon ?? 'fa-regular fa-file-lines';
    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(OperationsBaseSummary.DEFAULT_ITEMS);
    this.colors = { ...OperationsBaseSummary.DEFAULT_COLORS, ...(options.colors ?? {}) };

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.items !== undefined) this.items = structuredClone(options.items);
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
    card.style.setProperty('--obs-color-title', c.title);
    card.style.setProperty('--obs-color-label', c.label);
    card.style.setProperty('--obs-color-value', c.value);
    card.style.setProperty('--obs-color-icon', c.icon);
    card.style.setProperty('--obs-color-card-bg', c.cardBg);
    card.style.setProperty('--obs-color-card-border', c.cardBorder);
  }

  _renderItem(item) {
    return `
      <li class="operations-base-summary-card__row" data-item-id="${this._escapeHtml(item.id)}">
        <span class="operations-base-summary-card__icon" aria-hidden="true">
          <i class="${this._escapeHtml(item.icon)}"></i>
        </span>
        <p class="operations-base-summary-card__label">${this._escapeHtml(item.label)}</p>
        <p class="operations-base-summary-card__value${item.valueColor ? ' operations-base-summary-card__value--accent' : ''}"${item.valueColor ? ` style="--obs-item-value-color: ${this._escapeHtml(item.valueColor)};"` : ''}>${this._escapeHtml(item.value)}</p>
      </li>
    `;
  }

  render() {
    const itemsHtml = this.items.map((item) => this._renderItem(item)).join('');

    this.container.innerHTML = `
      <section class="operations-base-summary-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="operations-base-summary-card__header">
          <span class="operations-base-summary-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="operations-base-summary-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="operations-base-summary-card__list">
          ${itemsHtml}
        </ul>
      </section>
    `;

    const card = this.container.querySelector('.operations-base-summary-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsBaseSummary;
}

if (typeof window !== 'undefined') {
  window.OperationsBaseSummary = OperationsBaseSummary;
}
