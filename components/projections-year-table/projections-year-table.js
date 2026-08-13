/**
 * ProjectionsYearTable - Tabela "Projeção por ano" da view Projeções.
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com rows, pagination e metadados
 * - onPageChange, onPageSizeChange, onRowAction
 */
class ProjectionsYearTable {
  static STATUS_CLASS = {
    transicao: 'projections-year-table__status--transicao',
    estavel: 'projections-year-table__status--estavel',
    oportunidade: 'projections-year-table__status--oportunidade',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ProjectionsYearTable: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/projections-year-table.json';
    this.title = 'Projeção por ano';
    this.infoTitle = '';
    this.summaryTemplate = 'Exibindo {total} anos de projeção';
    this.rows = [];
    this.pagination = {
      page: 1,
      totalPages: 1,
      pageSize: 10,
      totalItems: 0,
      pageSizeOptions: [10, 20, 50],
    };
    this.onPageChange = typeof options.onPageChange === 'function' ? options.onPageChange : null;
    this.onPageSizeChange = typeof options.onPageSizeChange === 'function' ? options.onPageSizeChange : null;
    this.onRowAction = typeof options.onRowAction === 'function' ? options.onRowAction : null;

    this._handlePageClick = this._handlePageClick.bind(this);
    this._handlePageSizeChange = this._handlePageSizeChange.bind(this);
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

  _getSummaryText() {
    return this.summaryTemplate.replace('{total}', String(this.pagination.totalItems));
  }

  _renderStatusBadge(row) {
    const statusClass = ProjectionsYearTable.STATUS_CLASS[row.status] ?? ProjectionsYearTable.STATUS_CLASS.estavel;
    return `<span class="projections-year-table__status ${statusClass}">${this._escapeHtml(row.statusLabel ?? row.status)}</span>`;
  }

  _renderRows() {
    return this.rows
      .map(
        (row) => `
          <tr data-row-id="${this._escapeHtml(row.id)}">
            <td class="projections-year-table__year">${this._escapeHtml(row.year)}</td>
            <td>${this._escapeHtml(row.currentLoad)}</td>
            <td>${this._escapeHtml(row.reformLoad)}</td>
            <td>${this._escapeHtml(row.annualSavings)}</td>
            <td>${this._escapeHtml(row.accumulated)}</td>
            <td>${this._renderStatusBadge(row)}</td>
            <td>
              <button type="button" class="projections-year-table__action" data-row-id="${this._escapeHtml(row.id)}">
                Ver análise
              </button>
            </td>
          </tr>
        `
      )
      .join('');
  }

  _renderPagination() {
    const { page, totalPages } = this.pagination;

    return `
      <button
        type="button"
        class="projections-year-table-pagination__btn"
        data-page="prev"
        aria-label="Página anterior"
        ${page <= 1 ? 'disabled' : ''}
      >
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>
      <button
        type="button"
        class="projections-year-table-pagination__btn projections-year-table-pagination__btn--active"
        data-page="${page}"
        aria-current="page"
        aria-label="Página ${page}"
      >${page}</button>
      <button
        type="button"
        class="projections-year-table-pagination__btn"
        data-page="next"
        aria-label="Próxima página"
        ${page >= totalPages ? 'disabled' : ''}
      >
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
    `;
  }

  _renderPageSizeSelect() {
    const options = this.pagination.pageSizeOptions ?? [10, 20, 50];
    const optionsHtml = options
      .map((size) => {
        const selected = size === this.pagination.pageSize ? ' selected' : '';
        return `<option value="${size}"${selected}>${size} por página</option>`;
      })
      .join('');

    return `
      <label class="projections-year-table-page-size">
        <span class="projections-year-table-page-size__sr-only">Itens por página</span>
        <select class="projections-year-table-page-size__select" aria-label="Itens por página">
          ${optionsHtml}
        </select>
        <i class="fa-solid fa-chevron-down projections-year-table-page-size__chevron" aria-hidden="true"></i>
      </label>
    `;
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="projections-year-table-card" aria-label="Projeção por ano">
        <header class="projections-year-table-card__header">
          <h2 class="projections-year-table-card__title">Projeção por ano</h2>
        </header>
        <p class="projections-year-table-card__status">Carregando tabela...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="projections-year-table-card" aria-label="Projeção por ano">
        <header class="projections-year-table-card__header">
          <h2 class="projections-year-table-card__title">Projeção por ano</h2>
        </header>
        <p class="projections-year-table-card__status projections-year-table-card__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _applyData(data) {
    this.title = data.title ?? 'Projeção por ano';
    this.infoTitle = data.infoTitle ?? '';
    this.summaryTemplate = data.summaryTemplate ?? 'Exibindo {total} anos de projeção';
    this.rows = Array.isArray(data.rows) ? structuredClone(data.rows) : [];
    this.pagination = {
      page: data.pagination?.page ?? 1,
      totalPages: data.pagination?.totalPages ?? 1,
      pageSize: data.pagination?.pageSize ?? 10,
      totalItems: data.pagination?.totalItems ?? this.rows.length,
      pageSizeOptions: data.pagination?.pageSizeOptions ?? [10, 20, 50],
    };
  }

  _bindEvents() {
    this.container.querySelectorAll('.projections-year-table-pagination__btn').forEach((button) => {
      button.addEventListener('click', this._handlePageClick);
    });
    this.container.querySelector('.projections-year-table-page-size__select')?.addEventListener('change', this._handlePageSizeChange);
    this.container.querySelectorAll('.projections-year-table__action').forEach((button) => {
      button.addEventListener('click', this._handleRowAction);
    });
  }

  _handlePageClick(event) {
    const button = event.currentTarget;
    const pageValue = button.dataset.page;
    if (!pageValue || button.disabled) return;

    let nextPage = this.pagination.page;
    if (pageValue === 'prev') {
      nextPage -= 1;
    } else if (pageValue === 'next') {
      nextPage += 1;
    } else {
      nextPage = Number(pageValue);
    }

    if (!Number.isFinite(nextPage) || nextPage < 1 || nextPage > this.pagination.totalPages) return;
    if (nextPage === this.pagination.page) return;

    this.pagination.page = nextPage;
    this.onPageChange?.(nextPage);
    this.render();
  }

  _handlePageSizeChange(event) {
    const pageSize = Number(event.target.value);
    if (!Number.isFinite(pageSize)) return;
    this.pagination.pageSize = pageSize;
    this.onPageSizeChange?.(pageSize);
    this.render();
  }

  _handleRowAction(event) {
    const rowId = event.currentTarget.dataset.rowId;
    if (!rowId) return;
    this.onRowAction?.(rowId);
  }

  render() {
    this.container.innerHTML = `
      <section class="projections-year-table-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="projections-year-table-card__header">
          <h2 class="projections-year-table-card__title">${this._escapeHtml(this.title)}</h2>
          <i
            class="fa-regular fa-circle-info projections-year-table-card__info"
            title="${this._escapeHtml(this.infoTitle)}"
            aria-label="Informação"
          ></i>
        </header>

        <div class="projections-year-table-card__table-wrap">
          <table class="projections-year-table">
            <thead>
              <tr>
                <th scope="col">Ano</th>
                <th scope="col">Carga atual</th>
                <th scope="col">Carga reforma</th>
                <th scope="col">Economia anual</th>
                <th scope="col">Acumulado</th>
                <th scope="col">Status</th>
                <th scope="col">Detalhe</th>
              </tr>
            </thead>
            <tbody>
              ${this._renderRows()}
            </tbody>
          </table>
        </div>

        <div class="projections-year-table-card__footer">
          <p class="projections-year-table-card__summary">${this._escapeHtml(this._getSummaryText())}</p>
          <div class="projections-year-table-card__footer-controls">
            <nav class="projections-year-table-pagination" aria-label="Paginação da tabela">
              ${this._renderPagination()}
            </nav>
            ${this._renderPageSizeSelect()}
          </div>
        </div>
      </section>
    `;

    this._bindEvents();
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
      this.render();
    } catch (error) {
      this._renderError(error.message ?? 'Não foi possível carregar a tabela.');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProjectionsYearTable;
}

if (typeof window !== 'undefined') {
  window.ProjectionsYearTable = ProjectionsYearTable;
}
