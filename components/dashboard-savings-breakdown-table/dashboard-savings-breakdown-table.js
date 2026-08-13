/**
 * DashboardSavingsBreakdownTable - Tabela "De onde vem sua economia?" do Dashboard.
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com rows e colunas
 * - onRowAction: callback (rowId) => void
 */
class DashboardSavingsBreakdownTable {
  static IMPACT_CLASS = {
    savings: 'dashboard-savings-breakdown-table__impact--savings',
    increase: 'dashboard-savings-breakdown-table__impact--increase',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardSavingsBreakdownTable: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/dashboard-savings-breakdown-table.json';
    this.title = 'De onde vem sua economia?';
    this.columns = [];
    this.rows = [];
    this.actionLabel = 'Ver análise';
    this.onRowAction = typeof options.onRowAction === 'function' ? options.onRowAction : null;

    this._handleRowAction = this._handleRowAction.bind(this);
    this._init();
  }

  destroy() {
    this.container.innerHTML = '';
  }

  async update(options = {}) {
    if (options.dataUrl !== undefined) {
      this.dataUrl = options.dataUrl;
    }
    await this._init();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _getImpactClass(row) {
    return DashboardSavingsBreakdownTable.IMPACT_CLASS[row.impactType] ?? '';
  }

  _renderRows() {
    return this.rows
      .map(
        (row) => `
          <tr data-row-id="${this._escapeHtml(row.id)}">
            <td class="dashboard-savings-breakdown-table__operation">${this._escapeHtml(row.operation)}</td>
            <td>${this._escapeHtml(row.current)}</td>
            <td>${this._escapeHtml(row.reform)}</td>
            <td>
              <span class="dashboard-savings-breakdown-table__impact ${this._getImpactClass(row)}">
                ${this._escapeHtml(row.impact)}
              </span>
            </td>
            <td>
              <button type="button" class="dashboard-savings-breakdown-table__action" data-row-id="${this._escapeHtml(row.id)}">
                ${this._escapeHtml(this.actionLabel)}
              </button>
            </td>
          </tr>
        `
      )
      .join('');
  }

  _renderTableHead() {
    return this.columns
      .map((column) => `<th scope="col">${this._escapeHtml(column.label)}</th>`)
      .join('');
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="dashboard-savings-breakdown-table-card" aria-label="De onde vem sua economia?">
        <header class="dashboard-savings-breakdown-table-card__header">
          <h2 class="dashboard-savings-breakdown-table-card__title">De onde vem sua economia?</h2>
        </header>
        <p class="dashboard-savings-breakdown-table-card__status">Carregando tabela...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="dashboard-savings-breakdown-table-card" aria-label="De onde vem sua economia?">
        <header class="dashboard-savings-breakdown-table-card__header">
          <h2 class="dashboard-savings-breakdown-table-card__title">De onde vem sua economia?</h2>
        </header>
        <p class="dashboard-savings-breakdown-table-card__status dashboard-savings-breakdown-table-card__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _renderTable() {
    this.container.innerHTML = `
      <section class="dashboard-savings-breakdown-table-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="dashboard-savings-breakdown-table-card__header">
          <h2 class="dashboard-savings-breakdown-table-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <div class="dashboard-savings-breakdown-table-card__table-wrap">
          <table class="dashboard-savings-breakdown-table">
            <thead>
              <tr>${this._renderTableHead()}</tr>
            </thead>
            <tbody>
              ${this._renderRows()}
            </tbody>
          </table>
        </div>
      </section>
    `;

    this.container.querySelectorAll('.dashboard-savings-breakdown-table__action').forEach((button) => {
      button.addEventListener('click', this._handleRowAction);
    });
  }

  _handleRowAction(event) {
    const rowId = event.currentTarget?.dataset?.rowId;
    if (rowId) {
      this.onRowAction?.(rowId);
    }
  }

  _applyData(data) {
    this.title = data.title ?? this.title;
    this.columns = Array.isArray(data.columns) ? data.columns : [];
    this.rows = Array.isArray(data.rows) ? data.rows : [];
    this.actionLabel = data.actionLabel ?? this.actionLabel;
  }

  async _init() {
    this._renderLoading();

    try {
      const response = await fetch(this.dataUrl);
      if (!response.ok) {
        throw new Error(`Falha ao carregar dados (${response.status}).`);
      }

      const data = await response.json();
      this._applyData(data);
      this._renderTable();
    } catch (error) {
      this._renderError(error.message ?? 'Não foi possível carregar a tabela.');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardSavingsBreakdownTable;
}

if (typeof window !== 'undefined') {
  window.DashboardSavingsBreakdownTable = DashboardSavingsBreakdownTable;
}
