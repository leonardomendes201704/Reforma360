/**
 * SimulationTypeSelector - Seletor de tipo de simulação em cards.
 *
 * Parâmetros principais:
 * - title: título do card
 * - options: array de { id, label, description, icon, iconType?, selectedColor?, iconBg?, iconColor? }
 * - selectedId: id da opção selecionada
 * - colors: objeto com cores CSS customizáveis
 * - onChange: callback (optionId) => void
 */
class SimulationTypeSelector {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    optionBorder: '#e2e8f0',
    optionBorderHover: '#cbd5e1',
    optionBg: '#ffffff',
    label: '#1e293b',
    description: '#64748b',
    radioBorder: '#cbd5e1',
    radioSelected: '#2563eb',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationTypeSelector: container é obrigatório.');
    }

    this.title = options.title ?? 'Tipo de simulação';
    this.options = Array.isArray(options.options) ? [...options.options] : [];
    this.selectedId = options.selectedId ?? (this.options[0]?.id ?? null);
    this.colors = { ...SimulationTypeSelector.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onChange = typeof options.onChange === 'function' ? options.onChange : null;

    this._handleOptionClick = this._handleOptionClick.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.options !== undefined) this.options = [...options.options];
    if (options.selectedId !== undefined) this.selectedId = options.selectedId;
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.onChange !== undefined) {
      this.onChange = typeof options.onChange === 'function' ? options.onChange : null;
    }
    this.render();
  }

  setSelected(optionId) {
    if (this.selectedId === optionId) return;
    this.selectedId = optionId;
    this.render();
    this.onChange?.(optionId);
  }

  getSelected() {
    return this.options.find((option) => option.id === this.selectedId) ?? null;
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _applyColors(card) {
    const c = this.colors;
    card.style.setProperty('--type-color-title', c.title);
    card.style.setProperty('--type-color-card-bg', c.cardBg);
    card.style.setProperty('--type-color-card-border', c.cardBorder);
    card.style.setProperty('--type-color-option-border', c.optionBorder);
    card.style.setProperty('--type-color-option-border-hover', c.optionBorderHover);
    card.style.setProperty('--type-color-option-bg', c.optionBg);
    card.style.setProperty('--type-color-label', c.label);
    card.style.setProperty('--type-color-description', c.description);
    card.style.setProperty('--type-color-radio-border', c.radioBorder);
    card.style.setProperty('--type-color-radio-selected', c.radioSelected);
  }

  _renderIcon(option) {
    const iconType = option.iconType ?? 'fontawesome';

    if (iconType === 'text') {
      return `
        <span class="simulation-type-option__icon simulation-type-option__icon--text" aria-hidden="true">
          ${this._escapeHtml(option.icon)}
        </span>
      `;
    }

    return `
      <span class="simulation-type-option__icon" aria-hidden="true">
        <i class="${this._escapeHtml(option.icon)}"></i>
      </span>
    `;
  }

  _renderOption(option) {
    const isSelected = option.id === this.selectedId;
    const selectedColor = option.selectedColor ?? this.colors.radioSelected;
    const iconBg = option.iconBg ?? '#f1f5f9';
    const iconColor = option.iconColor ?? '#64748b';

    return `
      <button
        type="button"
        class="simulation-type-option${isSelected ? ' simulation-type-option--selected' : ''}"
        data-option-id="${this._escapeHtml(option.id)}"
        aria-pressed="${isSelected}"
        style="--option-selected-border: ${selectedColor}; --option-icon-bg: ${iconBg}; --option-icon-color: ${iconColor};"
      >
        <span class="simulation-type-option__radio" aria-hidden="true">
          <span class="simulation-type-option__radio-dot"></span>
        </span>
        ${this._renderIcon(option)}
        <span class="simulation-type-option__content">
          <span class="simulation-type-option__label">${this._escapeHtml(option.label)}</span>
          <span class="simulation-type-option__description">${this._escapeHtml(option.description)}</span>
        </span>
      </button>
    `;
  }

  _handleOptionClick(event) {
    const button = event.currentTarget;
    const optionId = button.dataset.optionId;
    if (!optionId || optionId === this.selectedId) return;
    this.setSelected(optionId);
  }

  render() {
    const optionsHtml = this.options.map((option) => this._renderOption(option)).join('');

    this.container.innerHTML = `
      <section class="simulation-type-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-type-card__title">${this._escapeHtml(this.title)}</h2>
        <div class="simulation-type-card__options" role="group" aria-label="${this._escapeHtml(this.title)}">
          ${optionsHtml}
        </div>
      </section>
    `;

    const card = this.container.querySelector('.simulation-type-card');
    this._applyColors(card);

    this.container.querySelectorAll('.simulation-type-option').forEach((button) => {
      button.addEventListener('click', this._handleOptionClick);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationTypeSelector;
}

if (typeof window !== 'undefined') {
  window.SimulationTypeSelector = SimulationTypeSelector;
}
