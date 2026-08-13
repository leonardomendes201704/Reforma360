/**
 * OperationsToolbar - Barra de busca, filtros e ações da view Operações.
 *
 * Parâmetros principais:
 * - searchPlaceholder, searchValue
 * - filters: array de { id, label, value, options }
 * - actions: array de { id, label, variant, icon?, disabled? }
 * - colors: objeto com cores CSS customizáveis
 * - onSearchChange: callback (value) => void
 * - onFilterChange: callback (filterId, value) => void
 * - onAction: callback (actionId) => void
 */
class OperationsToolbar {
  static DEFAULT_COLORS = {
    border: '#e2e8f0',
    bg: '#ffffff',
    label: '#1e293b',
    text: '#64748b',
    inputBorder: '#e2e8f0',
    inputBg: '#ffffff',
    inputFocus: '#2563eb',
    icon: '#94a3b8',
    accent: '#2563eb',
    accentHover: '#1d4ed8',
    outlineHoverBg: '#eff6ff',
    primaryText: '#ffffff',
    shadow: 'rgba(15, 23, 42, 0.06)',
  };

  static DEFAULT_FILTERS = [
    {
      id: 'tipo',
      label: 'Tipo',
      value: 'todos',
      options: [
        { value: 'todos', label: 'Todos' },
        { value: 'nfe-entrada', label: 'NF-e entrada' },
        { value: 'nfe-saida', label: 'NF-e saída' },
        { value: 'nfse', label: 'NFS-e' },
      ],
    },
    {
      id: 'periodo',
      label: 'Período',
      value: '12m',
      options: [
        { value: '12m', label: 'Últimos 12 meses' },
        { value: '6m', label: 'Últimos 6 meses' },
        { value: '3m', label: 'Últimos 3 meses' },
      ],
    },
    {
      id: 'uf',
      label: 'UF',
      value: 'todas',
      options: [
        { value: 'todas', label: 'Todas' },
        { value: 'SP', label: 'SP' },
        { value: 'RJ', label: 'RJ' },
        { value: 'MG', label: 'MG' },
      ],
    },
    {
      id: 'status',
      label: 'Status',
      value: 'todos',
      options: [
        { value: 'todos', label: 'Todos' },
        { value: 'pendente', label: 'Pendente' },
        { value: 'validado', label: 'Validado' },
        { value: 'erro', label: 'Com erro' },
      ],
    },
  ];

  static DEFAULT_ACTIONS = [
    {
      id: 'import-xml',
      label: 'Importar XML',
      variant: 'outline',
      icon: 'fa-solid fa-file-arrow-up',
    },
    {
      id: 'validate',
      label: 'Validar operações',
      variant: 'primary',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OperationsToolbar: container é obrigatório.');
    }

    this.searchPlaceholder =
      options.searchPlaceholder ?? 'Buscar por NF-e, cliente, produto ou CFOP';
    this.searchValue = options.searchValue ?? '';
    this.showSearch = options.showSearch !== false;
    this.ariaLabel = options.ariaLabel ?? 'Filtros e ações de operações';
    this.filters = Array.isArray(options.filters)
      ? structuredClone(options.filters)
      : structuredClone(OperationsToolbar.DEFAULT_FILTERS);
    this.actions = Array.isArray(options.actions)
      ? structuredClone(options.actions)
      : structuredClone(OperationsToolbar.DEFAULT_ACTIONS);
    this.colors = { ...OperationsToolbar.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onSearchChange = typeof options.onSearchChange === 'function' ? options.onSearchChange : null;
    this.onFilterChange = typeof options.onFilterChange === 'function' ? options.onFilterChange : null;
    this.onAction = typeof options.onAction === 'function' ? options.onAction : null;

    this._handleSearchInput = this._handleSearchInput.bind(this);
    this._handleFilterChange = this._handleFilterChange.bind(this);
    this._handleActionClick = this._handleActionClick.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.searchPlaceholder !== undefined) this.searchPlaceholder = options.searchPlaceholder;
    if (options.searchValue !== undefined) this.searchValue = options.searchValue;
    if (options.showSearch !== undefined) this.showSearch = options.showSearch !== false;
    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
    if (options.filters !== undefined) this.filters = structuredClone(options.filters);
    if (options.actions !== undefined) this.actions = structuredClone(options.actions);
    if (options.colors !== undefined) this.colors = { ...this.colors, ...options.colors };
    if (options.onSearchChange !== undefined) {
      this.onSearchChange = typeof options.onSearchChange === 'function' ? options.onSearchChange : null;
    }
    if (options.onFilterChange !== undefined) {
      this.onFilterChange = typeof options.onFilterChange === 'function' ? options.onFilterChange : null;
    }
    if (options.onAction !== undefined) {
      this.onAction = typeof options.onAction === 'function' ? options.onAction : null;
    }
    this.render();
  }

  getValues() {
    const filterValues = {};
    this.filters.forEach((filter) => {
      filterValues[filter.id] = filter.value;
    });
    return {
      search: this.searchValue,
      filters: filterValues,
    };
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _applyColors(toolbar) {
    const c = this.colors;
    toolbar.style.setProperty('--ot-color-border', c.border);
    toolbar.style.setProperty('--ot-color-bg', c.bg);
    toolbar.style.setProperty('--ot-color-label', c.label);
    toolbar.style.setProperty('--ot-color-text', c.text);
    toolbar.style.setProperty('--ot-color-input-border', c.inputBorder);
    toolbar.style.setProperty('--ot-color-input-bg', c.inputBg);
    toolbar.style.setProperty('--ot-color-input-focus', c.inputFocus);
    toolbar.style.setProperty('--ot-color-icon', c.icon);
    toolbar.style.setProperty('--ot-color-accent', c.accent);
    toolbar.style.setProperty('--ot-color-accent-hover', c.accentHover);
    toolbar.style.setProperty('--ot-color-outline-hover-bg', c.outlineHoverBg);
    toolbar.style.setProperty('--ot-color-primary-text', c.primaryText);
    toolbar.style.setProperty('--ot-color-shadow', c.shadow);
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

  _renderFilters() {
    return this.filters
      .map(
        (filter) => `
          ${filter.dividerBefore ? '<span class="operations-toolbar__divider" aria-hidden="true"></span>' : ''}
          <div class="operations-toolbar__field operations-toolbar__field--filter">
            <label class="operations-toolbar__label" for="operations-filter-${this._escapeHtml(filter.id)}">
              ${this._escapeHtml(filter.label)}
            </label>
            <div class="operations-toolbar__control">
              <select
                id="operations-filter-${this._escapeHtml(filter.id)}"
                class="operations-toolbar__select"
                data-filter-id="${this._escapeHtml(filter.id)}"
              >
                ${this._renderSelectOptions(filter.options, filter.value)}
              </select>
              <i class="fa-solid fa-chevron-down operations-toolbar__chevron" aria-hidden="true"></i>
            </div>
          </div>
        `
      )
      .join('');
  }

  _renderActions() {
    return this.actions
      .map((action) => {
        const variantClass =
          action.variant === 'primary'
            ? 'operations-toolbar__btn--primary'
            : 'operations-toolbar__btn--outline';
        const iconHtml = action.icon
          ? `<i class="${this._escapeHtml(action.icon)} operations-toolbar__btn-icon" aria-hidden="true"></i>`
          : '';

        return `
          <button
            type="button"
            class="operations-toolbar__btn ${variantClass}"
            data-action-id="${this._escapeHtml(action.id)}"
            ${action.disabled ? 'disabled' : ''}
          >
            ${iconHtml}
            <span>${this._escapeHtml(action.label)}</span>
          </button>
        `;
      })
      .join('');
  }

  _handleSearchInput(event) {
    this.searchValue = event.target.value;
    this.onSearchChange?.(this.searchValue);
  }

  _handleFilterChange(event) {
    const filterId = event.target.dataset.filterId;
    if (!filterId) return;

    const filter = this.filters.find((item) => item.id === filterId);
    if (!filter) return;

    filter.value = event.target.value;
    this.onFilterChange?.(filterId, filter.value);
  }

  _handleActionClick(event) {
    const actionId = event.currentTarget.dataset.actionId;
    if (!actionId || event.currentTarget.disabled) return;
    this.onAction?.(actionId);
  }

  render() {
    const noSearchClass = this.showSearch ? '' : ' operations-toolbar--no-search';

    this.container.innerHTML = `
      <section class="operations-toolbar${noSearchClass}" aria-label="${this._escapeHtml(this.ariaLabel)}">
        ${
          this.showSearch
            ? `
        <div class="operations-toolbar__field operations-toolbar__field--search">
          <label class="operations-toolbar__label operations-toolbar__label--sr-only" for="operations-search">Buscar</label>
          <div class="operations-toolbar__control">
            <i class="fa-solid fa-magnifying-glass operations-toolbar__search-icon" aria-hidden="true"></i>
            <input
              id="operations-search"
              type="search"
              class="operations-toolbar__input"
              placeholder="${this._escapeHtml(this.searchPlaceholder)}"
              value="${this._escapeHtml(this.searchValue)}"
              autocomplete="off"
            />
          </div>
        </div>
        `
            : ''
        }

        <div class="operations-toolbar__filters">
          ${this._renderFilters()}
        </div>

        <div class="operations-toolbar__actions">
          ${this._renderActions()}
        </div>
      </section>
    `;

    const toolbar = this.container.querySelector('.operations-toolbar');
    this._applyColors(toolbar);

    this.container.querySelector('.operations-toolbar__input')?.addEventListener('input', this._handleSearchInput);
    this.container.querySelectorAll('.operations-toolbar__select').forEach((select) => {
      select.addEventListener('change', this._handleFilterChange);
    });
    this.container.querySelectorAll('.operations-toolbar__btn').forEach((button) => {
      button.addEventListener('click', this._handleActionClick);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OperationsToolbar;
}

if (typeof window !== 'undefined') {
  window.OperationsToolbar = OperationsToolbar;
}
