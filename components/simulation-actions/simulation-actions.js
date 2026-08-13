/**
 * SimulationActions - Barra de ações da simulação.
 *
 * Parâmetros principais:
 * - actions: array de { id, label, variant, icon?, disabled? }
 *   - variant: 'outline' | 'primary'
 * - layout: 'split' (padrão) separa outline à esquerda e demais à direita
 * - colors: objeto com cores CSS customizáveis
 * - onAction: callback (actionId) => void
 */
class SimulationActions {
  static DEFAULT_COLORS = {
    border: '#e2e8f0',
    bg: '#ffffff',
    accent: '#2563eb',
    accentHover: '#1d4ed8',
    outlineHoverBg: '#eff6ff',
    text: '#2563eb',
    primaryText: '#ffffff',
    shadow: 'rgba(15, 23, 42, 0.06)',
  };

  static DEFAULT_ACTIONS = [
    {
      id: 'save-draft',
      label: 'Salvar rascunho',
      variant: 'outline',
      icon: 'fa-regular fa-floppy-disk',
      align: 'start',
    },
    {
      id: 'back',
      label: 'Voltar',
      variant: 'outline',
      align: 'end',
    },
    {
      id: 'run',
      label: 'Executar simulação',
      variant: 'primary',
      icon: 'fa-solid fa-play',
      align: 'end',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationActions: container é obrigatório.');
    }

    this.actions = Array.isArray(options.actions)
      ? structuredClone(options.actions)
      : structuredClone(SimulationActions.DEFAULT_ACTIONS);
    this.layout = options.layout ?? 'split';
    this.colors = { ...SimulationActions.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleClick = this._handleClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.actions !== undefined) {
      this.actions = structuredClone(options.actions);
    }
    if (options.layout !== undefined) this.layout = options.layout;
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.onAction !== undefined) {
      this.onAction = typeof options.onAction === 'function' ? options.onAction : null;
    }
    this.render();
  }

  setActionDisabled(actionId, disabled) {
    const action = this.actions.find((item) => item.id === actionId);
    if (!action) return;
    action.disabled = disabled;
    this.render();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _applyColors(bar) {
    const c = this.colors;
    bar.style.setProperty('--sa-color-border', c.border);
    bar.style.setProperty('--sa-color-bg', c.bg);
    bar.style.setProperty('--sa-color-accent', c.accent);
    bar.style.setProperty('--sa-color-accent-hover', c.accentHover);
    bar.style.setProperty('--sa-color-outline-hover-bg', c.outlineHoverBg);
    bar.style.setProperty('--sa-color-text', c.text);
    bar.style.setProperty('--sa-color-primary-text', c.primaryText);
    bar.style.setProperty('--sa-color-shadow', c.shadow);
  }

  _renderButton(action) {
    const variantClass =
      action.variant === 'primary'
        ? 'simulation-actions-bar__btn--primary'
        : 'simulation-actions-bar__btn--outline';
    const iconHtml = action.icon
      ? `<i class="${this._escapeHtml(action.icon)} simulation-actions-bar__btn-icon" aria-hidden="true"></i>`
      : '';

    return `
      <button
        type="button"
        class="simulation-actions-bar__btn ${variantClass}"
        data-action-id="${this._escapeHtml(action.id)}"
        ${action.disabled ? 'disabled' : ''}
      >
        ${iconHtml}
        <span>${this._escapeHtml(action.label)}</span>
      </button>
    `;
  }

  _groupActions() {
    if (this.layout !== 'split') {
      return {
        start: this.actions,
        end: [],
      };
    }

    return {
      start: this.actions.filter((action) => (action.align ?? 'end') === 'start'),
      end: this.actions.filter((action) => (action.align ?? 'end') !== 'start'),
    };
  }

  _handleClick(event) {
    const button = event.currentTarget;
    const actionId = button.dataset.actionId;
    if (!actionId || button.disabled) return;
    this.onAction?.(actionId);
  }

  render() {
    const { start, end } = this._groupActions();

    this.container.innerHTML = `
      <nav class="simulation-actions-bar" aria-label="Ações da simulação">
        ${start.length ? `<div class="simulation-actions-bar__group">${start.map((action) => this._renderButton(action)).join('')}</div>` : ''}
        ${end.length ? `<div class="simulation-actions-bar__group simulation-actions-bar__group--end">${end.map((action) => this._renderButton(action)).join('')}</div>` : ''}
      </nav>
    `;

    const bar = this.container.querySelector('.simulation-actions-bar');
    this._applyColors(bar);

    this.container.querySelectorAll('.simulation-actions-bar__btn').forEach((button) => {
      button.addEventListener('click', this._handleClick);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationActions;
}

if (typeof window !== 'undefined') {
  window.SimulationActions = SimulationActions;
}
