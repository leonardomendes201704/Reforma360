/**
 * OperationsDistribution - Card "Distribuição das operações".
 *
 * Parâmetros principais:
 * - title: título do card
 * - items: array de { id, label, value, valueColor? }
 */
class OperationsDistribution {
  static DEFAULT_ITEMS = [
    { id: 'nfe-saida', label: 'NF-e Saída', value: '7.820', valueColor: '#2563eb' },
    { id: 'nfe-entrada', label: 'NF-e Entrada', value: '3.140', valueColor: '#0891b2' },
    { id: 'nfse', label: 'NFS-e', value: '1.523', valueColor: '#16a34a' },
    { id: 'outros', label: 'Outros', value: '0', valueColor: '#2563eb' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsDistribution: container é obrigatório.');
    }

    this.title = options.title ?? 'Distribuição das operações';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(OperationsDistribution.DEFAULT_ITEMS);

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
          <li
            class="operations-distribution-item"
            style="--distribution-value-color: ${this._escapeHtml(item.valueColor ?? '#2563eb')};"
          >
            <p class="operations-distribution-item__label">${this._escapeHtml(item.label)}</p>
            <p class="operations-distribution-item__value">${this._escapeHtml(item.value)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="operations-distribution-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="operations-distribution-card__title">${this._escapeHtml(this.title)}</h2>
        <ul class="operations-distribution-card__grid">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsDistribution;
}

if (typeof window !== 'undefined') {
  window.OperationsDistribution = OperationsDistribution;
}
