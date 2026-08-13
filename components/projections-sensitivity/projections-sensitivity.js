/**
 * ProjectionsSensitivity - Card "Sensibilidade" da sidebar de Projeções.
 *
 * Parâmetros principais:
 * - title, headerIcon
 * - items: array de { id, cause, impact }
 */
class ProjectionsSensitivity {
  static DEFAULT_ITEMS = [
    { id: 'receita', cause: 'Receita +5%', impact: 'impacto + R$ 210 mil' },
    { id: 'creditos', cause: 'Créditos -10%', impact: 'impacto - R$ 148 mil' },
    { id: 'reclassificacao', cause: 'Reclassificação fiscal', impact: 'impacto + R$ 96 mil' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ProjectionsSensitivity: container é obrigatório.');
    }

    this.title = options.title ?? 'Sensibilidade';
    this.headerIcon = options.headerIcon ?? 'fa-solid fa-vector-square';
    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(ProjectionsSensitivity.DEFAULT_ITEMS);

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
          <li class="projections-sensitivity-card__item" data-item-id="${this._escapeHtml(item.id)}">
            <p class="projections-sensitivity-card__cause">${this._escapeHtml(item.cause)}</p>
            <span class="projections-sensitivity-card__arrow" aria-hidden="true">
              <i class="fa-solid fa-arrow-right"></i>
            </span>
            <p class="projections-sensitivity-card__impact">${this._escapeHtml(item.impact)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="projections-sensitivity-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="projections-sensitivity-card__header">
          <span class="projections-sensitivity-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="projections-sensitivity-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="projections-sensitivity-card__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProjectionsSensitivity;
}

if (typeof window !== 'undefined') {
  window.ProjectionsSensitivity = ProjectionsSensitivity;
}
