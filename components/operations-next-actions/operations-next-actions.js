/**
 * OperationsNextActions - Card "Próximas ações" da sidebar de Operações.
 *
 * Parâmetros principais:
 * - title, headerIcon
 * - items: array de { id, text }
 */
class OperationsNextActions {
  static DEFAULT_ITEMS = [
    { id: 'validar-entradas', text: 'Validar entradas com potencial de crédito' },
    { id: 'revisar-risco', text: 'Revisar itens marcados como risco' },
    { id: 'confirmar-nfse', text: 'Confirmar regras para NFS-e' },
    { id: 'executar-simulacao', text: 'Executar nova simulação após ajustes' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsNextActions: container é obrigatório.');
    }

    this.title = options.title ?? 'Próximas ações';
    this.headerIcon = options.headerIcon ?? 'fa-regular fa-clipboard';
    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(OperationsNextActions.DEFAULT_ITEMS);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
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
          <li class="operations-next-actions-card__item" data-item-id="${this._escapeHtml(item.id)}">
            <span class="operations-next-actions-card__check" aria-hidden="true">
              <i class="fa-solid fa-check"></i>
            </span>
            <p class="operations-next-actions-card__text">${this._escapeHtml(item.text)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="operations-next-actions-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="operations-next-actions-card__header">
          <span class="operations-next-actions-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="operations-next-actions-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="operations-next-actions-card__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsNextActions;
}

if (typeof window !== 'undefined') {
  window.OperationsNextActions = OperationsNextActions;
}
