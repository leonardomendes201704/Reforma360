/**
 * ScenarioParameters - Componente "Parâmetros do cenário".
 *
 * Parâmetros principais:
 * - title: título do card
 * - years: array de anos disponíveis
 * - selectedYear: ano selecionado
 * - periods: array de { value, label } para o select
 * - selectedPeriod: valor do período selecionado
 * - periodIcon: ícone Font Awesome do select de período
 * - premises: { value, placeholder, maxLength, optionalLabel }
 * - checkbox: { id, label, checked, infoTitle? }
 * - toggle: { id, label, active, infoTitle? }
 * - colors: objeto com cores CSS customizáveis
 * - onChange: callback (fieldId, value) => void
 */
class ScenarioParameters {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    label: '#64748b',
    text: '#1e293b',
    accent: '#2563eb',
    accentLight: '#eff6ff',
    border: '#e2e8f0',
    inputBg: '#ffffff',
    inputText: '#64748b',
    icon: '#2563eb',
    cardBg: '#ffffff',
    toggleOff: '#cbd5e1',
    optional: '#94a3b8',
    counter: '#94a3b8',
    segmentInactive: '#1e293b',
    segmentBorder: '#e2e8f0',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ScenarioParameters: container é obrigatório.');
    }

    this.title = options.title ?? 'Parâmetros do cenário';
    this.years = Array.isArray(options.years) ? [...options.years] : [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];
    this.selectedYear = options.selectedYear ?? this.years[this.years.length - 1];
    this.periods = Array.isArray(options.periods)
      ? structuredClone(options.periods)
      : [
          { value: '12m', label: 'Últimos 12 meses' },
          { value: '6m', label: 'Últimos 6 meses' },
          { value: '3m', label: 'Últimos 3 meses' },
        ];
    this.selectedPeriod = options.selectedPeriod ?? this.periods[0]?.value ?? '';
    this.periodIcon = options.periodIcon ?? 'fa-regular fa-calendar';
    this.premises = {
      value: options.premises?.value ?? '',
      placeholder:
        options.premises?.placeholder ??
        'Adicione observações, hipóteses ou premissas específicas do cenário...',
      maxLength: options.premises?.maxLength ?? 500,
      optionalLabel: options.premises?.optionalLabel ?? '(opcional)',
    };
    this.checkbox = {
      id: options.checkbox?.id ?? 'creditos-aproveitaveis',
      label: options.checkbox?.label ?? 'Considerar créditos aproveitáveis',
      checked: options.checkbox?.checked !== false,
      infoTitle: options.checkbox?.infoTitle ?? '',
    };
    this.toggle = {
      id: options.toggle?.id ?? 'impacto-anual',
      label: options.toggle?.label ?? 'Projetar impacto anual',
      active: options.toggle?.active !== false,
      infoTitle: options.toggle?.infoTitle ?? '',
    };
    this.colors = { ...ScenarioParameters.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onChange = typeof options.onChange === 'function' ? options.onChange : null;

    this._handleYearClick = this._handleYearClick.bind(this);
    this._handlePeriodChange = this._handlePeriodChange.bind(this);
    this._handlePremisesInput = this._handlePremisesInput.bind(this);
    this._handleCheckboxChange = this._handleCheckboxChange.bind(this);
    this._handleToggleChange = this._handleToggleChange.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.years !== undefined) this.years = [...options.years];
    if (options.selectedYear !== undefined) this.selectedYear = options.selectedYear;
    if (options.periods !== undefined) this.periods = structuredClone(options.periods);
    if (options.selectedPeriod !== undefined) this.selectedPeriod = options.selectedPeriod;
    if (options.periodIcon !== undefined) this.periodIcon = options.periodIcon;
    if (options.premises !== undefined) {
      this.premises = { ...this.premises, ...options.premises };
    }
    if (options.checkbox !== undefined) {
      this.checkbox = { ...this.checkbox, ...options.checkbox };
    }
    if (options.toggle !== undefined) {
      this.toggle = { ...this.toggle, ...options.toggle };
    }
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.onChange !== undefined) {
      this.onChange = typeof options.onChange === 'function' ? options.onChange : null;
    }
    this.render();
  }

  getValues() {
    return {
      selectedYear: this.selectedYear,
      selectedPeriod: this.selectedPeriod,
      premises: this.premises.value,
      checkbox: this.checkbox.checked,
      toggle: this.toggle.active,
    };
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
    card.style.setProperty('--sp-color-title', c.title);
    card.style.setProperty('--sp-color-label', c.label);
    card.style.setProperty('--sp-color-text', c.text);
    card.style.setProperty('--sp-color-accent', c.accent);
    card.style.setProperty('--sp-color-accent-light', c.accentLight);
    card.style.setProperty('--sp-color-border', c.border);
    card.style.setProperty('--sp-color-input-bg', c.inputBg);
    card.style.setProperty('--sp-color-input-text', c.inputText);
    card.style.setProperty('--sp-color-icon', c.icon);
    card.style.setProperty('--sp-color-card-bg', c.cardBg);
    card.style.setProperty('--sp-color-toggle-off', c.toggleOff);
    card.style.setProperty('--sp-color-optional', c.optional);
    card.style.setProperty('--sp-color-counter', c.counter);
    card.style.setProperty('--sp-color-segment-inactive', c.segmentInactive);
    card.style.setProperty('--sp-color-segment-border', c.segmentBorder);
  }

  _renderYears() {
    return this.years
      .map((year) => {
        const isActive = year === this.selectedYear;
        return `
          <button
            type="button"
            class="scenario-parameters-segmented__btn${isActive ? ' scenario-parameters-segmented__btn--active' : ''}"
            data-year="${this._escapeHtml(year)}"
            aria-pressed="${isActive}"
          >${this._escapeHtml(year)}</button>
        `;
      })
      .join('');
  }

  _renderPeriodOptions() {
    return this.periods
      .map((period) => {
        const selected = period.value === this.selectedPeriod ? ' selected' : '';
        return `<option value="${this._escapeHtml(period.value)}"${selected}>${this._escapeHtml(period.label)}</option>`;
      })
      .join('');
  }

  _renderInfoIcon(title) {
    if (!title) {
      return '<i class="fa-regular fa-circle-info scenario-parameters-info" aria-hidden="true"></i>';
    }
    return `<i class="fa-regular fa-circle-info scenario-parameters-info" title="${this._escapeHtml(title)}" aria-label="Informação"></i>`;
  }

  _handleYearClick(event) {
    const button = event.currentTarget;
    const year = Number(button.dataset.year);
    if (!Number.isFinite(year) || year === this.selectedYear) return;

    this.selectedYear = year;
    this.onChange?.('selectedYear', year);
    this.render();
  }

  _handlePeriodChange(event) {
    this.selectedPeriod = event.target.value;
    this.onChange?.('selectedPeriod', this.selectedPeriod);
  }

  _handlePremisesInput(event) {
    const maxLength = this.premises.maxLength;
    this.premises.value = event.target.value.slice(0, maxLength);
    event.target.value = this.premises.value;

    const counter = this.container.querySelector('.scenario-parameters-textarea__counter');
    if (counter) {
      counter.textContent = `${this.premises.value.length}/${maxLength} caracteres`;
    }

    this.onChange?.('premises', this.premises.value);
  }

  _handleCheckboxChange(event) {
    this.checkbox.checked = event.target.checked;
    this.onChange?.(this.checkbox.id, this.checkbox.checked);
  }

  _handleToggleChange(event) {
    this.toggle.active = event.target.checked;
    this.onChange?.(this.toggle.id, this.toggle.active);
  }

  render() {
    const premisesLength = this.premises.value.length;
    const maxLength = this.premises.maxLength;

    this.container.innerHTML = `
      <section class="scenario-parameters-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="scenario-parameters-card__title">${this._escapeHtml(this.title)}</h2>
        <div class="scenario-parameters-card__body">
          <div class="scenario-parameters-field">
            <p class="scenario-parameters-field__label">Ano de cenário</p>
            <div class="scenario-parameters-segmented" role="group" aria-label="Ano de cenário">
              ${this._renderYears()}
            </div>
          </div>

          <div class="scenario-parameters-field">
            <p class="scenario-parameters-field__label">Período analisado</p>
            <div class="scenario-parameters-select-wrap">
              <i class="${this._escapeHtml(this.periodIcon)} scenario-parameters-select-wrap__icon" aria-hidden="true"></i>
              <select class="scenario-parameters-select" aria-label="Período analisado">
                ${this._renderPeriodOptions()}
              </select>
              <i class="fa-solid fa-chevron-down scenario-parameters-select-wrap__chevron" aria-hidden="true"></i>
            </div>
          </div>

          <div class="scenario-parameters-field scenario-parameters-field--premises">
            <p class="scenario-parameters-field__label">
              Premissas adicionais
              <span class="scenario-parameters-field__label-optional">${this._escapeHtml(this.premises.optionalLabel)}</span>
            </p>
            <div class="scenario-parameters-textarea-wrap">
              <textarea
                class="scenario-parameters-textarea"
                placeholder="${this._escapeHtml(this.premises.placeholder)}"
                maxlength="${maxLength}"
                aria-label="Premissas adicionais"
              >${this._escapeHtml(this.premises.value)}</textarea>
              <p class="scenario-parameters-textarea__counter">${premisesLength}/${maxLength} caracteres</p>
            </div>
          </div>

          <div class="scenario-parameters-field scenario-parameters-field--options">
            <label class="scenario-parameters-checkbox">
              <input
                type="checkbox"
                class="scenario-parameters-checkbox__input"
                data-field-id="${this._escapeHtml(this.checkbox.id)}"
                ${this.checkbox.checked ? 'checked' : ''}
              />
              <span class="scenario-parameters-checkbox__label">${this._escapeHtml(this.checkbox.label)}</span>
              ${this._renderInfoIcon(this.checkbox.infoTitle)}
            </label>

            <label class="scenario-parameters-toggle">
              <input
                type="checkbox"
                class="scenario-parameters-toggle__input"
                data-field-id="${this._escapeHtml(this.toggle.id)}"
                ${this.toggle.active ? 'checked' : ''}
              />
              <span class="scenario-parameters-toggle__track" aria-hidden="true"></span>
              <span class="scenario-parameters-toggle__label">${this._escapeHtml(this.toggle.label)}</span>
              ${this._renderInfoIcon(this.toggle.infoTitle)}
            </label>
          </div>
        </div>
      </section>
    `;

    const card = this.container.querySelector('.scenario-parameters-card');
    this._applyColors(card);

    this.container.querySelectorAll('.scenario-parameters-segmented__btn').forEach((button) => {
      button.addEventListener('click', this._handleYearClick);
    });

    this.container.querySelector('.scenario-parameters-select')?.addEventListener('change', this._handlePeriodChange);
    this.container.querySelector('.scenario-parameters-textarea')?.addEventListener('input', this._handlePremisesInput);
    this.container.querySelector('.scenario-parameters-checkbox__input')?.addEventListener('change', this._handleCheckboxChange);
    this.container.querySelector('.scenario-parameters-toggle__input')?.addEventListener('change', this._handleToggleChange);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScenarioParameters;
}

if (typeof window !== 'undefined') {
  window.ScenarioParameters = ScenarioParameters;
}
