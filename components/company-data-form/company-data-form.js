/**
 * CompanyDataForm - Formulário "Dados da empresa".
 *
 * Parâmetros principais:
 * - title: título do card
 * - rows: array de { layout, fields }
 *   - layout: '30-70' | '4-equal' | 'full'
 *   - fields: array de { id, label, type, value, icon?, options? }
 * - colors: objeto com cores CSS customizáveis
 * - onChange: callback (fieldId, value) => void
 */
class CompanyDataForm {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    label: '#1e293b',
    inputText: '#64748b',
    inputBorder: '#e2e8f0',
    inputBg: '#ffffff',
    inputFocus: '#2563eb',
    icon: '#2563eb',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
  };

  static ROW_LAYOUTS = {
    '30-70': 'company-data-card__row--30-70',
    '4-equal': 'company-data-card__row--4-equal',
    full: 'company-data-card__row--full',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('CompanyDataForm: container é obrigatório.');
    }

    this.title = options.title ?? 'Dados da empresa';
    this.rows = Array.isArray(options.rows) ? structuredClone(options.rows) : [];
    this.colors = { ...CompanyDataForm.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onChange = typeof options.onChange === 'function' ? options.onChange : null;

    this._handleChange = this._handleChange.bind(this);
    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.rows !== undefined) this.rows = structuredClone(options.rows);
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.onChange !== undefined) {
      this.onChange = typeof options.onChange === 'function' ? options.onChange : null;
    }
    this.render();
  }

  getValues() {
    const values = {};
    this.rows.forEach((row) => {
      row.fields.forEach((field) => {
        values[field.id] = field.value ?? '';
      });
    });
    return values;
  }

  setFieldValue(fieldId, value) {
    let updated = false;
    this.rows.forEach((row) => {
      row.fields.forEach((field) => {
        if (field.id === fieldId) {
          field.value = value;
          updated = true;
        }
      });
    });
    if (updated) this.render();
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
    card.style.setProperty('--company-color-title', c.title);
    card.style.setProperty('--company-color-label', c.label);
    card.style.setProperty('--company-color-input-text', c.inputText);
    card.style.setProperty('--company-color-input-border', c.inputBorder);
    card.style.setProperty('--company-color-input-bg', c.inputBg);
    card.style.setProperty('--company-color-input-focus', c.inputFocus);
    card.style.setProperty('--company-color-icon', c.icon);
    card.style.setProperty('--company-color-card-bg', c.cardBg);
    card.style.setProperty('--company-color-card-border', c.cardBorder);
  }

  _renderSelectOptions(options, selectedValue) {
    return (options ?? [])
      .map((option) => {
        const value = typeof option === 'string' ? option : option.value;
        const label = typeof option === 'string' ? option : option.label;
        const selected = value === selectedValue ? ' selected' : '';
        return `<option value="${this._escapeHtml(value)}"${selected}>${this._escapeHtml(label)}</option>`;
      })
      .join('');
  }

  _renderField(field) {
    const hasIcon = Boolean(field.icon);
    const inputClass = hasIcon
      ? 'company-data-field__input company-data-field__input--with-icon'
      : 'company-data-field__input';
    const selectClass = hasIcon
      ? 'company-data-field__select company-data-field__select--with-icon'
      : 'company-data-field__select';
    const iconHtml = hasIcon
      ? `<i class="${this._escapeHtml(field.icon)} company-data-field__icon" aria-hidden="true"></i>`
      : '';

    let controlHtml = '';

    if (field.type === 'select') {
      controlHtml = `
        <div class="company-data-field__select-wrapper">
          ${iconHtml}
          <select
            id="company-field-${this._escapeHtml(field.id)}"
            class="${selectClass}"
            name="${this._escapeHtml(field.id)}"
            data-field-id="${this._escapeHtml(field.id)}"
          >
            ${this._renderSelectOptions(field.options, field.value)}
          </select>
          <i class="fa-solid fa-chevron-down company-data-field__chevron" aria-hidden="true"></i>
        </div>
      `;
    } else {
      controlHtml = `
        ${iconHtml}
        <input
          id="company-field-${this._escapeHtml(field.id)}"
          class="${inputClass}"
          type="text"
          name="${this._escapeHtml(field.id)}"
          value="${this._escapeHtml(field.value ?? '')}"
          data-field-id="${this._escapeHtml(field.id)}"
        />
      `;
    }

    return `
      <div class="company-data-field" data-field-id="${this._escapeHtml(field.id)}">
        <label class="company-data-field__label" for="company-field-${this._escapeHtml(field.id)}">
          ${this._escapeHtml(field.label)}
        </label>
        <div class="company-data-field__control">
          ${controlHtml}
        </div>
      </div>
    `;
  }

  _renderRow(row) {
    const layoutClass = CompanyDataForm.ROW_LAYOUTS[row.layout] ?? CompanyDataForm.ROW_LAYOUTS.full;
    const fieldsHtml = row.fields.map((field) => this._renderField(field)).join('');

    return `<div class="company-data-card__row ${layoutClass}">${fieldsHtml}</div>`;
  }

  _handleChange(event) {
    const fieldId = event.target.dataset.fieldId;
    if (!fieldId) return;

    const value = event.target.value;

    this.rows.forEach((row) => {
      row.fields.forEach((field) => {
        if (field.id === fieldId) {
          field.value = value;
        }
      });
    });

    this.onChange?.(fieldId, value);
  }

  render() {
    const rowsHtml = this.rows.map((row) => this._renderRow(row)).join('');

    this.container.innerHTML = `
      <section class="company-data-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="company-data-card__title">${this._escapeHtml(this.title)}</h2>
        <form class="company-data-card__form" novalidate>
          ${rowsHtml}
        </form>
      </section>
    `;

    const card = this.container.querySelector('.company-data-card');
    this._applyColors(card);

    this.container.querySelectorAll('[data-field-id]').forEach((element) => {
      if (element.matches('input, select')) {
        element.addEventListener('change', this._handleChange);
        element.addEventListener('input', this._handleChange);
      }
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CompanyDataForm;
}

if (typeof window !== 'undefined') {
  window.CompanyDataForm = CompanyDataForm;
}
