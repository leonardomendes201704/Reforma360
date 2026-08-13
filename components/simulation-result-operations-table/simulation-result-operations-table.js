/**
 * SimulationResultOperationsTable - Tabela "Detalhamento por operação".
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com rows e colunas
 * - onRowAction: callback (rowId) => void
 */
class SimulationResultOperationsTable {
  static IMPACT_CLASS = {
    savings: 'simulation-result-operations-table__impact--savings',
    increase: 'simulation-result-operations-table__impact--increase',
  };

  static STATUS_CLASS = {
    oportunidade: 'simulation-result-operations-table__status--oportunidade',
    atencao: 'simulation-result-operations-table__status--atencao',
    risco: 'simulation-result-operations-table__status--risco',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationResultOperationsTable: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/simulation-result-operations-table.json';
    this.title = 'Detalhamento por operação';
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
    return SimulationResultOperationsTable.IMPACT_CLASS[row.impactType] ?? '';
  }

  _getStatusClass(row) {
    return SimulationResultOperationsTable.STATUS_CLASS[row.statusType] ?? '';
  }

  _renderCell(row, column) {
    switch (column.key) {
      case 'operation':
        return `<td class="simulation-result-operations-table__operation">${this._escapeHtml(row.operation)}</td>`;
      case 'impact':
        return `
          <td>
            <span class="simulation-result-operations-table__impact ${this._getImpactClass(row)}">
              ${this._escapeHtml(row.impact)}
            </span>
          </td>
        `;
      case 'status':
        return `
          <td>
            <span class="simulation-result-operations-table__status ${this._getStatusClass(row)}">
              ${this._escapeHtml(row.status)}
            </span>
          </td>
        `;
      case 'detail':
        return `
          <td>
            <button type="button" class="simulation-result-operations-table__action" data-row-id="${this._escapeHtml(row.id)}">
              ${this._escapeHtml(this.actionLabel)}
            </button>
          </td>
        `;
      default:
        return `<td>${this._escapeHtml(row[column.key] ?? '')}</td>`;
    }
  }

  _renderRows() {
    return this.rows
      .map(
        (row) => `
          <tr data-row-id="${this._escapeHtml(row.id)}">
            ${this.columns.map((column) => this._renderCell(row, column)).join('')}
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
      <section class="simulation-result-operations-table-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-result-operations-table-card__title">${this._escapeHtml(this.title)}</h2>
        <p class="simulation-result-operations-table-card__status">Carregando tabela...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="simulation-result-operations-table-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-result-operations-table-card__title">${this._escapeHtml(this.title)}</h2>
        <p class="simulation-result-operations-table-card__status simulation-result-operations-table-card__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _renderTable() {
    this.container.innerHTML = `
      <section class="simulation-result-operations-table-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-result-operations-table-card__title">${this._escapeHtml(this.title)}</h2>
        <div class="simulation-result-operations-table-card__table-wrap">
          <table class="simulation-result-operations-table">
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

    this.container.querySelectorAll('.simulation-result-operations-table__action').forEach((button) => {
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
  module.exports = SimulationResultOperationsTable;
}

if (typeof window !== 'undefined') {
  window.SimulationResultOperationsTable = SimulationResultOperationsTable;
}
