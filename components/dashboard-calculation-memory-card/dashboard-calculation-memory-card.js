/**
 * DashboardCalculationMemoryCard - Card "Memória de cálculo disponível" do Dashboard.
 *
 * Parâmetros principais:
 * - title, description, icon, href
 * - onClick: callback () => void
 */
class DashboardCalculationMemoryCard {
  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardCalculationMemoryCard: container é obrigatório.');
    }

    this.title = options.title ?? 'Memória de cálculo disponível';
    this.description =
      options.description ??
      'Acesse todos os cálculos, premissas e detalhamentos da sua simulação.';
    this.icon = options.icon ?? 'fa-solid fa-calculator';
    this.href = options.href ?? null;
    this.onClick = typeof options.onClick === 'function' ? options.onClick : null;

    this._handleClick = this._handleClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.description !== undefined) this.description = options.description;
    if (options.icon !== undefined) this.icon = options.icon;
    if (options.href !== undefined) this.href = options.href;
    if (options.onClick !== undefined) {
      this.onClick = typeof options.onClick === 'function' ? options.onClick : null;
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

  _renderAction() {
    const tag = this.href ? 'a' : 'button';
    const hrefAttr = this.href ? ` href="${this._escapeHtml(this.href)}"` : '';
    const typeAttr = this.href ? '' : ' type="button"';

    return `
      <${tag}
        class="dashboard-calculation-memory-card__action"
        aria-label="${this._escapeHtml(this.title)}"
        ${hrefAttr}${typeAttr}
      >
        <span class="dashboard-calculation-memory-card__icon" aria-hidden="true">
          <i class="${this._escapeHtml(this.icon)}"></i>
        </span>
        <span class="dashboard-calculation-memory-card__content">
          <span class="dashboard-calculation-memory-card__title">${this._escapeHtml(this.title)}</span>
          <span class="dashboard-calculation-memory-card__description">${this._escapeHtml(this.description)}</span>
        </span>
        <span class="dashboard-calculation-memory-card__chevron" aria-hidden="true">
          <i class="fa-solid fa-chevron-right"></i>
        </span>
      </${tag}>
    `;
  }

  _handleClick(event) {
    if (this.href) return;
    event.preventDefault();
    this.onClick?.();
  }

  render() {
    this.container.innerHTML = `
      <section class="dashboard-calculation-memory-card" aria-label="${this._escapeHtml(this.title)}">
        ${this._renderAction()}
      </section>
    `;

    const action = this.container.querySelector('.dashboard-calculation-memory-card__action');
    if (action && !this.href) {
      action.addEventListener('click', this._handleClick);
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardCalculationMemoryCard;
}

if (typeof window !== 'undefined') {
  window.DashboardCalculationMemoryCard = DashboardCalculationMemoryCard;
}
