/**
 * SimulationResultRecommendedSteps - Card "Próximos passos recomendados".
 */
class SimulationResultRecommendedSteps {
  static DEFAULT_ITEMS = [
    'Validar classificação fiscal dos produtos com maior impacto negativo.',
    'Revisar cadastro de fornecedores para ampliar créditos de CBS e IBS.',
    'Simular cenários alternativos de precificação para 2027–2032.',
    'Exportar memória de cálculo e compartilhar com contabilidade.',
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultRecommendedSteps: container é obrigatório.');
    }

    this.title = options.title ?? 'Próximos passos recomendados';
    this.items = Array.isArray(options.items)
      ? structuredClone(options.items)
      : structuredClone(SimulationResultRecommendedSteps.DEFAULT_ITEMS);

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
        (text, index) => `
          <li class="simulation-result-recommended-steps__item" data-step="${index + 1}">
            <span class="simulation-result-recommended-steps__number" aria-hidden="true"></span>
            <p class="simulation-result-recommended-steps__text">${this._escapeHtml(text)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="simulation-result-recommended-steps" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-result-recommended-steps__title">${this._escapeHtml(this.title)}</h2>
        <ol class="simulation-result-recommended-steps__list">
          ${this._renderItems()}
        </ol>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationResultRecommendedSteps;
}

if (typeof window !== 'undefined') {
  window.SimulationResultRecommendedSteps = SimulationResultRecommendedSteps;
}
