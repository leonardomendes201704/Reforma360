/**
 * SimulationResultExecutiveSummary - Card "Resumo executivo" do resultado.
 */
class SimulationResultExecutiveSummary {
  static DEFAULT_ITEMS = [
    'A carga tributária projetada fica 8,7% abaixo do cenário atual.',
    'Créditos de CBS e IBS ampliam o aproveitamento em R$ 184 mil/ano.',
    'Operações de comércio concentram 62% da economia estimada.',
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultExecutiveSummary: container é obrigatório.');
    }

    this.title = options.title ?? 'Resumo executivo';
    this.verdict = options.verdict ?? 'Impacto positivo';
    this.icon = options.icon ?? 'fa-solid fa-check';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(SimulationResultExecutiveSummary.DEFAULT_ITEMS);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.verdict !== undefined) this.verdict = options.verdict;
    if (options.icon !== undefined) this.icon = options.icon;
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
        (text) => `
          <li class="simulation-result-executive-summary__item">
            <span class="simulation-result-executive-summary__bullet" aria-hidden="true"></span>
            <p class="simulation-result-executive-summary__text">${this._escapeHtml(text)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="simulation-result-executive-summary" aria-label="${this._escapeHtml(this.title)}">
        <header class="simulation-result-executive-summary__header">
          <span class="simulation-result-executive-summary__icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.icon)}"></i>
          </span>
          <h2 class="simulation-result-executive-summary__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <p class="simulation-result-executive-summary__verdict">${this._escapeHtml(this.verdict)}</p>
        <ul class="simulation-result-executive-summary__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationResultExecutiveSummary;
}

if (typeof window !== 'undefined') {
  window.SimulationResultExecutiveSummary = SimulationResultExecutiveSummary;
}
