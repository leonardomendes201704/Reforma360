/**
 * SimulationResultHeader - Cabeçalho da view Resultado da simulação.
 *
 * Parâmetros principais:
 * - title, subtitle
 * - actions: array de { id, label, variant, icon? }
 * - onAction: callback (actionId) => void
 */
class SimulationResultHeader {
  static DEFAULT_ACTIONS = [
    {
      id: 'export-pdf',
      label: 'Exportar PDF',
      variant: 'outline',
      icon: 'fa-regular fa-file-pdf',
    },
    {
      id: 'memoria-calculo',
      label: 'Memória de cálculo',
      variant: 'outline',
      icon: 'fa-solid fa-calculator',
    },
    {
      id: 'nova-analise',
      label: 'Nova análise',
      variant: 'primary',
      icon: 'fa-solid fa-plus',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultHeader: container é obrigatório.');
    }

    this.title = options.title ?? 'Resultado da simulação';
    this.subtitle =
      options.subtitle ??
      'Comparativo entre o cenário atual e o modelo da Reforma Tributária para a Empresa Exemplo Ltda.';
    this.actions = Array.isArray(options.actions)
      ? structuredClone(options.actions)
      : structuredClone(SimulationResultHeader.DEFAULT_ACTIONS);
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleClick = this._handleClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.subtitle !== undefined) this.subtitle = options.subtitle;
    if (options.actions !== undefined) this.actions = structuredClone(options.actions);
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

  _renderActions() {
    return this.actions
      .map((action) => {
        const icon = action.icon
          ? `<i class="${this._escapeHtml(action.icon)}" aria-hidden="true"></i>`
          : '';
        const variant = action.variant === 'primary' ? 'primary' : 'outline';

        return `
          <button
            type="button"
            class="simulation-result-header__btn simulation-result-header__btn--${variant}"
            data-action-id="${this._escapeHtml(action.id)}"
          >
            ${icon}
            <span>${this._escapeHtml(action.label)}</span>
          </button>
        `;
      })
      .join('');
  }

  _handleClick(event) {
    const actionId = event.currentTarget?.dataset?.actionId;
    if (actionId) {
      this.onAction?.(actionId);
    }
  }

  render() {
    this.container.innerHTML = `
      <header class="simulation-result-header page-section">
        <div class="simulation-result-header__content">
          <h1 class="simulation-result-header__title">${this._escapeHtml(this.title)}</h1>
          <p class="simulation-result-header__subtitle">${this._escapeHtml(this.subtitle)}</p>
        </div>
        <div class="simulation-result-header__actions">
          ${this._renderActions()}
        </div>
      </header>
    `;

    this.container.querySelectorAll('[data-action-id]').forEach((button) => {
      button.addEventListener('click', this._handleClick);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationResultHeader;
}

if (typeof window !== 'undefined') {
  window.SimulationResultHeader = SimulationResultHeader;
}
