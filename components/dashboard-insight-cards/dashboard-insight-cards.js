/**
 * DashboardInsightCards - Cards informativos abaixo da tabela de economia.
 *
 * Parâmetros principais:
 * - items: array de cards (highlight | action | checklist)
 * - onAction: callback (actionId) => void
 */
class DashboardInsightCards {
  static DEFAULT_ITEMS = [
    {
      id: 'economia-estimada',
      type: 'highlight',
      variant: 'success',
      title: 'Economia estimada',
      icon: 'fa-solid fa-check',
      highlight: 'R$ 364.280',
      text: ' por ano a partir de 2033.',
    },
    {
      id: 'memoria-calculo',
      type: 'action',
      variant: 'info',
      title: 'Memória de cálculo disponível',
      icon: 'fa-regular fa-file-lines',
      text: 'Consulte todos os cálculos, premissas, alíquotas e classificações que embasam esta simulação.',
      action: { id: 'abrir-memoria-calculo' },
    },
    {
      id: 'premissas-simulacao',
      type: 'checklist',
      variant: 'neutral',
      title: 'Premissas da simulação',
      icon: 'fa-regular fa-clipboard',
      items: [
        { id: 'base', text: 'Base: XML NF-e e NFS-e importados' },
        { id: 'dados', text: 'Dados cobertos: 96,8% do faturamento' },
        { id: 'regras', text: 'Regras vigentes: LC 214/2025' },
        { id: 'resultado', text: 'Resultado sujeito à classificação fiscal' },
      ],
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardInsightCards: container é obrigatório.');
    }

    this.ariaLabel = options.ariaLabel ?? 'Informações do dashboard';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(DashboardInsightCards.DEFAULT_ITEMS);
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleActionClick = this._handleActionClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
    if (options.items !== undefined) this.items = structuredClone(options.items);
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

  _renderCircleIcon(item) {
    return `
      <span class="dashboard-insight-card__icon dashboard-insight-card__icon--circle" aria-hidden="true">
        <i class="${this._escapeHtml(item.icon)}"></i>
      </span>
    `;
  }

  _renderSquareIcon(item) {
    return `
      <span class="dashboard-insight-card__icon dashboard-insight-card__icon--square" aria-hidden="true">
        <i class="${this._escapeHtml(item.icon)}"></i>
      </span>
    `;
  }

  _renderHighlightCard(item) {
    return `
      <li class="dashboard-insight-card dashboard-insight-card--${this._escapeHtml(item.variant ?? 'success')}">
        ${this._renderCircleIcon(item)}
        <div class="dashboard-insight-card__content">
          <h3 class="dashboard-insight-card__title">${this._escapeHtml(item.title)}</h3>
          <p class="dashboard-insight-card__text">
            <strong class="dashboard-insight-card__highlight">${this._escapeHtml(item.highlight)}</strong>${this._escapeHtml(item.text)}
          </p>
        </div>
      </li>
    `;
  }

  _renderActionCard(item) {
    const actionId = item.action?.id ?? item.id;
    const actionButton = item.actionButtonLabel
      ? `
        <button
          type="button"
          class="dashboard-insight-card__text-btn"
          data-action-id="${this._escapeHtml(actionId)}"
        >
          ${this._escapeHtml(item.actionButtonLabel)}
        </button>
      `
      : `
        <button
          type="button"
          class="dashboard-insight-card__chevron-btn"
          data-action-id="${this._escapeHtml(actionId)}"
          aria-label="${this._escapeHtml(item.title)}"
        >
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      `;

    return `
      <li class="dashboard-insight-card dashboard-insight-card--${this._escapeHtml(item.variant ?? 'info')}">
        ${this._renderSquareIcon(item)}
        <div class="dashboard-insight-card__content">
          <h3 class="dashboard-insight-card__title">${this._escapeHtml(item.title)}</h3>
          <p class="dashboard-insight-card__text">${this._escapeHtml(item.text)}</p>
        </div>
        ${actionButton}
      </li>
    `;
  }

  _renderChecklistItems(items) {
    return (items ?? [])
      .map(
        (entry) => `
          <li class="dashboard-insight-card__check-item" data-item-id="${this._escapeHtml(entry.id)}">
            <span class="dashboard-insight-card__check" aria-hidden="true">
              <i class="fa-solid fa-check"></i>
            </span>
            <p class="dashboard-insight-card__check-text">${this._escapeHtml(entry.text)}</p>
          </li>
        `
      )
      .join('');
  }

  _renderChecklistCard(item) {
    return `
      <li class="dashboard-insight-card dashboard-insight-card--${this._escapeHtml(item.variant ?? 'neutral')} dashboard-insight-card--checklist">
        <header class="dashboard-insight-card__checklist-header">
          ${this._renderSquareIcon(item)}
          <h3 class="dashboard-insight-card__title">${this._escapeHtml(item.title)}</h3>
        </header>
        <ul class="dashboard-insight-card__checklist">
          ${this._renderChecklistItems(item.items)}
        </ul>
      </li>
    `;
  }

  _renderItem(item) {
    if (item.type === 'action') return this._renderActionCard(item);
    if (item.type === 'checklist') return this._renderChecklistCard(item);
    return this._renderHighlightCard(item);
  }

  _handleActionClick(event) {
    const actionId = event.currentTarget.dataset.actionId;
    if (actionId) {
      this.onAction?.(actionId);
    }
  }

  render() {
    this.container.innerHTML = `
      <ul class="dashboard-insight-cards" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${this.items.map((item) => this._renderItem(item)).join('')}
      </ul>
    `;

    this.container
      .querySelectorAll('.dashboard-insight-card__chevron-btn, .dashboard-insight-card__text-btn')
      .forEach((button) => {
        button.addEventListener('click', this._handleActionClick);
      });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardInsightCards;
}

if (typeof window !== 'undefined') {
  window.DashboardInsightCards = DashboardInsightCards;
}
