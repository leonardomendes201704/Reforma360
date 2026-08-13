/**
 * ReportsLibraryList - Tabela "Biblioteca de relatórios".
 *
 * Parâmetros principais:
 * - title, viewMode: 'table' | 'cards'
 * - rows: array de relatórios
 * - pagination: { page, totalPages, pageSize, totalItems, pageSizeOptions? }
 * - onViewModeChange, onPageChange, onPageSizeChange, onRowAction, onSelectionChange
 */
class ReportsLibraryList {
  static STATUS_CLASS = {
    atualizado: 'operations-list-status--atualizado',
    'em-revisao': 'operations-list-status--em-revisao',
    compartilhado: 'operations-list-status--compartilhado',
    atencao: 'operations-list-status--atencao-relatorio',
    protegido: 'operations-list-status--protegido',
  };

  static DEFAULT_ROWS = [
    {
      id: '1',
      report: 'Resumo executivo da simulação',
      type: 'Executivo',
      period: '2033',
      category: 'Diretoria',
      lastGenerated: '13/08/2033 09:42',
      status: 'atualizado',
      statusLabel: 'Atualizado',
    },
    {
      id: '2',
      report: 'Análise de créditos tributários',
      type: 'Analítico',
      period: 'Últimos 12 meses',
      category: 'Créditos',
      lastGenerated: '13/08/2033 08:15',
      status: 'atualizado',
      statusLabel: 'Atualizado',
    },
    {
      id: '3',
      report: 'Mapa de oportunidades fiscais',
      type: 'Analítico',
      period: 'Últimos 12 meses',
      category: 'Operações',
      lastGenerated: '12/08/2033 17:30',
      status: 'compartilhado',
      statusLabel: 'Compartilhado',
    },
    {
      id: '4',
      report: 'Projeção de carga tributária',
      type: 'Executivo',
      period: '2033',
      category: 'Diretoria',
      lastGenerated: '12/08/2033 14:08',
      status: 'atualizado',
      statusLabel: 'Atualizado',
    },
    {
      id: '5',
      report: 'Detalhamento operacional NF-e',
      type: 'Operacional',
      period: 'Últimos 12 meses',
      category: 'Operações',
      lastGenerated: '12/08/2033 11:22',
      status: 'em-revisao',
      statusLabel: 'Em revisão',
    },
    {
      id: '6',
      report: 'Memória de cálculo fiscal',
      type: 'Técnico',
      period: '2033',
      category: 'Fiscal',
      lastGenerated: '11/08/2033 16:45',
      status: 'compartilhado',
      statusLabel: 'Compartilhado',
    },
    {
      id: '7',
      report: 'Relatório consolidado de riscos',
      type: 'Executivo',
      period: 'Últimos 12 meses',
      category: 'Diretoria',
      lastGenerated: '11/08/2033 10:03',
      status: 'atencao',
      statusLabel: 'Atenção',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ReportsLibraryList: container é obrigatório.');
    }

    this.title = options.title ?? 'Biblioteca de relatórios';
    this.viewMode = options.viewMode === 'cards' ? 'cards' : 'table';
    this.rows = Array.isArray(options.rows) ? structuredClone(options.rows) : structuredClone(ReportsLibraryList.DEFAULT_ROWS);
    this.selectedIds = new Set(options.selectedIds ?? []);
    this.pagination = {
      page: options.pagination?.page ?? 1,
      totalPages: options.pagination?.totalPages ?? 36,
      pageSize: options.pagination?.pageSize ?? 10,
      totalItems: options.pagination?.totalItems ?? 248,
      pageSizeOptions: options.pagination?.pageSizeOptions ?? [10, 20, 50],
    };
    this.onViewModeChange = typeof options.onViewModeChange === 'function' ? options.onViewModeChange : null;
    this.onPageChange = typeof options.onPageChange === 'function' ? options.onPageChange : null;
    this.onPageSizeChange = typeof options.onPageSizeChange === 'function' ? options.onPageSizeChange : null;
    this.onRowAction = typeof options.onRowAction === 'function' ? options.onRowAction : null;
    this.onSelectionChange = typeof options.onSelectionChange === 'function' ? options.onSelectionChange : null;

    this._handleViewToggle = this._handleViewToggle.bind(this);
    this._handleSelectAll = this._handleSelectAll.bind(this);
    this._handleRowSelect = this._handleRowSelect.bind(this);
    this._handleRowAction = this._handleRowAction.bind(this);
    this._handlePageClick = this._handlePageClick.bind(this);
    this._handlePageSizeChange = this._handlePageSizeChange.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.viewMode !== undefined) this.viewMode = options.viewMode === 'cards' ? 'cards' : 'table';
    if (options.rows !== undefined) this.rows = structuredClone(options.rows);
    if (options.selectedIds !== undefined) this.selectedIds = new Set(options.selectedIds);
    if (options.pagination !== undefined) this.pagination = { ...this.pagination, ...options.pagination };
    if (options.onViewModeChange !== undefined) {
      this.onViewModeChange = typeof options.onViewModeChange === 'function' ? options.onViewModeChange : null;
    }
    if (options.onPageChange !== undefined) {
      this.onPageChange = typeof options.onPageChange === 'function' ? options.onPageChange : null;
    }
    if (options.onPageSizeChange !== undefined) {
      this.onPageSizeChange = typeof options.onPageSizeChange === 'function' ? options.onPageSizeChange : null;
    }
    if (options.onRowAction !== undefined) {
      this.onRowAction = typeof options.onRowAction === 'function' ? options.onRowAction : null;
    }
    if (options.onSelectionChange !== undefined) {
      this.onSelectionChange = typeof options.onSelectionChange === 'function' ? options.onSelectionChange : null;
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

  _getSummaryText() {
    const { page, pageSize, totalItems } = this.pagination;
    const start = (page - 1) * pageSize + 1;
    const end = Math.min(start + this.rows.length - 1, totalItems);
    return `Mostrando ${start}–${end} de ${totalItems.toLocaleString('pt-BR')} relatórios`;
  }

  _getPaginationItems() {
    const { page, totalPages } = this.pagination;
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (page <= 3) {
      return [1, 2, 3, 'ellipsis', totalPages];
    }

    if (page >= totalPages - 2) {
      return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, 'ellipsis', page, 'ellipsis', totalPages];
  }

  _renderStatusBadge(row) {
    const statusClass = ReportsLibraryList.STATUS_CLASS[row.status] ?? ReportsLibraryList.STATUS_CLASS.atualizado;
    return `<span class="operations-list-status ${statusClass}">${this._escapeHtml(row.statusLabel ?? row.status)}</span>`;
  }

  _renderRows() {
    return this.rows
      .map((row) => {
        const checked = this.selectedIds.has(row.id) ? ' checked' : '';
        return `
          <tr data-row-id="${this._escapeHtml(row.id)}">
            <td>
              <input
                type="checkbox"
                class="operations-list-table__checkbox"
                data-row-id="${this._escapeHtml(row.id)}"
                aria-label="Selecionar ${this._escapeHtml(row.report)}"
                ${checked}
              />
            </td>
            <td class="operations-list-table__document" title="${this._escapeHtml(row.report)}">${this._escapeHtml(row.report)}</td>
            <td>${this._escapeHtml(row.type)}</td>
            <td>${this._escapeHtml(row.period)}</td>
            <td>${this._escapeHtml(row.category)}</td>
            <td>${this._escapeHtml(row.lastGenerated)}</td>
            <td>${this._renderStatusBadge(row)}</td>
            <td>
              <button type="button" class="operations-list-table__action" data-row-id="${this._escapeHtml(row.id)}">
                Ver detalhes
              </button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  _renderPagination() {
    const { page, totalPages } = this.pagination;
    const items = this._getPaginationItems();

    const pagesHtml = items
      .map((item) => {
        if (item === 'ellipsis') {
          return '<span class="operations-list-pagination__ellipsis">...</span>';
        }
        const isActive = item === page ? ' operations-list-pagination__btn--active' : '';
        return `
          <button
            type="button"
            class="operations-list-pagination__btn${isActive}"
            data-page="${item}"
            aria-label="Página ${item}"
            ${item === page ? 'aria-current="page"' : ''}
          >${item}</button>
        `;
      })
      .join('');

    return `
      <button
        type="button"
        class="operations-list-pagination__btn"
        data-page="prev"
        aria-label="Página anterior"
        ${page <= 1 ? 'disabled' : ''}
      >
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>
      ${pagesHtml}
      <button
        type="button"
        class="operations-list-pagination__btn"
        data-page="next"
        aria-label="Próxima página"
        ${page >= totalPages ? 'disabled' : ''}
      >
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
    `;
  }

  _renderPageSizeSelect() {
    const optionsHtml = (this.pagination.pageSizeOptions ?? [10, 20, 50])
      .map((size) => {
        const selected = size === this.pagination.pageSize ? ' selected' : '';
        return `<option value="${size}"${selected}>${size} por página</option>`;
      })
      .join('');

    return `
      <label class="reports-library-list-page-size">
        <span class="reports-library-list-page-size__sr-only">Itens por página</span>
        <select class="reports-library-list-page-size__select" aria-label="Itens por página">
          ${optionsHtml}
        </select>
        <i class="fa-solid fa-chevron-down reports-library-list-page-size__chevron" aria-hidden="true"></i>
      </label>
    `;
  }

  _handleViewToggle(event) {
    const button = event.currentTarget;
    const mode = button.dataset.viewMode;
    if (!mode || mode === this.viewMode) return;

    this.viewMode = mode;
    this.onViewModeChange?.(mode);
    this.render();
  }

  _handleSelectAll(event) {
    if (event.target.checked) {
      this.rows.forEach((row) => this.selectedIds.add(row.id));
    } else {
      this.rows.forEach((row) => this.selectedIds.delete(row.id));
    }
    this.onSelectionChange?.([...this.selectedIds]);
    this.render();
  }

  _handleRowSelect(event) {
    const rowId = event.target.dataset.rowId;
    if (!rowId) return;

    if (event.target.checked) {
      this.selectedIds.add(rowId);
    } else {
      this.selectedIds.delete(rowId);
    }
    this.onSelectionChange?.([...this.selectedIds]);
  }

  _handleRowAction(event) {
    const rowId = event.currentTarget.dataset.rowId;
    if (!rowId) return;
    this.onRowAction?.(rowId);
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

  render() {
    const allSelected = this.rows.length > 0 && this.rows.every((row) => this.selectedIds.has(row.id));
    const cardsViewClass = this.viewMode === 'cards' ? ' operations-list-card--cards-view' : '';

    this.container.innerHTML = `
      <section class="operations-list-card reports-library-list-card${cardsViewClass}" aria-label="${this._escapeHtml(this.title)}">
        <div class="operations-list-card__header">
          <div class="operations-list-card__title-wrap">
            <h2 class="operations-list-card__title">${this._escapeHtml(this.title)}</h2>
          </div>

          <div class="operations-list-card__view-toggle" role="group" aria-label="Modo de visualização">
            <button
              type="button"
              class="operations-list-card__view-btn${this.viewMode === 'table' ? ' operations-list-card__view-btn--active' : ''}"
              data-view-mode="table"
              aria-pressed="${this.viewMode === 'table'}"
            >
              <i class="fa-solid fa-list" aria-hidden="true"></i>
              Tabela
            </button>
            <button
              type="button"
              class="operations-list-card__view-btn${this.viewMode === 'cards' ? ' operations-list-card__view-btn--active' : ''}"
              data-view-mode="cards"
              aria-pressed="${this.viewMode === 'cards'}"
            >
              <i class="fa-solid fa-table-cells" aria-hidden="true"></i>
              Cards
            </button>
          </div>
        </div>

        <div class="operations-list-card__table-wrap">
          <table class="operations-list-table reports-library-list-table">
            <thead>
              <tr>
                <th scope="col">
                  <input
                    type="checkbox"
                    class="operations-list-table__checkbox"
                    data-select-all="true"
                    aria-label="Selecionar todos"
                    ${allSelected ? 'checked' : ''}
                  />
                </th>
                <th scope="col">Relatório</th>
                <th scope="col">Tipo</th>
                <th scope="col">Período</th>
                <th scope="col">Categoria</th>
                <th scope="col">Última geração</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              ${this._renderRows()}
            </tbody>
          </table>
        </div>

        <div class="operations-list-card__cards-view">
          Visualização em cards em breve.
        </div>

        <div class="operations-list-card__footer">
          <p class="operations-list-card__summary">${this._escapeHtml(this._getSummaryText())}</p>
          <div class="reports-library-list-card__footer-controls">
            <nav class="operations-list-pagination" aria-label="Paginação da biblioteca">
              ${this._renderPagination()}
            </nav>
            ${this._renderPageSizeSelect()}
          </div>
        </div>
      </section>
    `;

    this.container.querySelectorAll('.operations-list-card__view-btn').forEach((button) => {
      button.addEventListener('click', this._handleViewToggle);
    });

    this.container.querySelector('[data-select-all="true"]')?.addEventListener('change', this._handleSelectAll);
    this.container.querySelectorAll('.operations-list-table__checkbox:not([data-select-all])').forEach((checkbox) => {
      checkbox.addEventListener('change', this._handleRowSelect);
    });
    this.container.querySelectorAll('.operations-list-table__action').forEach((button) => {
      button.addEventListener('click', this._handleRowAction);
    });
    this.container.querySelectorAll('.operations-list-pagination__btn').forEach((button) => {
      button.addEventListener('click', this._handlePageClick);
    });
    this.container.querySelector('.reports-library-list-page-size__select')?.addEventListener('change', this._handlePageSizeChange);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReportsLibraryList;
}

if (typeof window !== 'undefined') {
  window.ReportsLibraryList = ReportsLibraryList;
}
