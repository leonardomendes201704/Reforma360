/**
 * SimulationResultRisks - Card "Riscos e pontos de atenção".
 */
class SimulationResultRisks {
  static DEFAULT_ITEMS = [
    {
      id: 'classificacao',
      label: 'Classificação fiscal pendente',
      text: 'Produto B pode migrar para alíquota cheia se a NCM for reclassificada.',
      icon: 'fa-solid fa-triangle-exclamation',
      iconBg: '#fef9c3',
      iconColor: '#ca8a04',
    },
    {
      id: 'credito',
      label: 'Crédito parcialmente aproveitável',
      text: '12% dos insumos ainda não elegíveis para crédito pleno de CBS.',
      icon: 'fa-solid fa-circle-exclamation',
      iconBg: '#fee2e2',
      iconColor: '#dc2626',
    },
    {
      id: 'transicao',
      label: 'Período de transição',
      text: 'Impacto pode variar entre 2027 e 2032 conforme cronograma setorial.',
      icon: 'fa-solid fa-clock',
      iconBg: '#fef9c3',
      iconColor: '#ca8a04',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultRisks: container é obrigatório.');
    }

    this.title = options.title ?? 'Riscos e pontos de atenção';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(SimulationResultRisks.DEFAULT_ITEMS);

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
          <li class="simulation-result-risks__item" data-item-id="${this._escapeHtml(item.id)}">
            <span
              class="simulation-result-risks__icon"
              style="--srr-icon-bg: ${this._escapeHtml(item.iconBg)}; --srr-icon-color: ${this._escapeHtml(item.iconColor)};"
              aria-hidden="true"
            >
              <i class="${this._escapeHtml(item.icon)}"></i>
            </span>
            <div class="simulation-result-risks__content">
              <p class="simulation-result-risks__label">${this._escapeHtml(item.label)}</p>
              <p class="simulation-result-risks__text">${this._escapeHtml(item.text)}</p>
            </div>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="simulation-result-risks" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-result-risks__title">${this._escapeHtml(this.title)}</h2>
        <ul class="simulation-result-risks__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationResultRisks;
}

if (typeof window !== 'undefined') {
  window.SimulationResultRisks = SimulationResultRisks;
}
