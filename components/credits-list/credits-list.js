/**
 * CreditsList - Tabela "Lista de créditos".
 *
 * Parâmetros principais:
 * - title, infoTitle
 * - viewMode: 'table' | 'cards'
 * - rows: array de créditos
 * - pagination: { page, totalPages, pageSize, totalItems }
 * - onViewModeChange, onPageChange, onRowAction, onSelectionChange
 */
class CreditsList {
  static STATUS_CLASS = {
    validado: 'operations-list-status--validado',
    oportunidade: 'operations-list-status--oportunidade',
    'em-analise': 'operations-list-status--atencao',
    atencao: 'operations-list-status--atencao',
    risco: 'operations-list-status--risco',
  };

  static DEFAULT_ROWS = [
    {
      id: '1',
      document: 'NF-e 0004521',
      origin: 'Entrada',
      date: '12/08/2033',
      supplier: 'Fornecedor Alpha',
      base: 'R$ 36.800',
      potentialCredit: 'R$ 4.416',
      type: 'Insumo / crédito',
      status: 'validado',
      statusLabel: 'Validado',
    },
    {
      id: '2',
      document: 'NF-e 0004518',
      origin: 'Entrada',
      date: '11/08/2033',
      supplier: 'Logística Expresso',
      base: 'R$ 28.400',
      potentialCredit: 'R$ 3.408',
      type: 'Insumo / crédito',
      status: 'oportunidade',
      statusLabel: 'Oportunidade',
    },
    {
      id: '3',
      document: 'NFS-e 000892',
      origin: 'Serviço',
      date: '10/08/2033',
      supplier: 'Tech Consultoria ME',
      base: 'R$ 18.750',
      potentialCredit: 'R$ 2.250',
      type: 'Serviço',
      status: 'em-analise',
      statusLabel: 'Em análise',
    },
    {
      id: '4',
      document: 'NF-e 0004510',
      origin: 'Entrada',
      date: '09/08/2033',
      supplier: 'Distribuidora Minas SA',
      base: 'R$ 42.180',
      potentialCredit: 'R$ 5.062',
      type: 'Uso e consumo',
      status: 'atencao',
      statusLabel: 'Atenção',
    },
    {
      id: '5',
      document: 'NF-e 0004502',
      origin: 'Entrada',
      date: '08/08/2033',
      supplier: 'Indústria Sul Ltda',
      base: 'R$ 91.560',
      potentialCredit: 'R$ 10.987',
      type: 'Ativo imobilizado',
      status: 'risco',
      statusLabel: 'Risco',
    },
    {
      id: '6',
      document: 'NF-e 0004498',
      origin: 'Entrada',
      date: '07/08/2033',
      supplier: 'Comercial Norte SA',
      base: 'R$ 15.430',
      potentialCredit: 'R$ 1.852',
      type: 'Insumo / crédito',
      status: 'validado',
      statusLabel: 'Validado',
    },
    {
      id: '7',
      document: 'NFS-e 000885',
      origin: 'Serviço',
      date: '06/08/2033',
      supplier: 'Serviços Integrados Ltda',
      base: 'R$ 6.280',
      potentialCredit: 'R$ 754',
      type: 'Serviço',
      status: 'oportunidade',
      statusLabel: 'Oportunidade',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('CreditsList: container é obrigatório.');
    }

    this.title = options.title ?? 'Lista de créditos';
    this.infoTitle = options.infoTitle ?? 'Créditos tributários identificados na base importada';
    this.viewMode = options.viewMode === 'cards' ? 'cards' : 'table';
    this.rows = Array.isArray(options.rows) ? structuredClone(options.rows) : structuredClone(CreditsList.DEFAULT_ROWS);
    this.selectedIds = new Set(options.selectedIds ?? []);
    this.pagination = {
      page: options.pagination?.page ?? 1,
      totalPages: options.pagination?.totalPages ?? 24,
      pageSize: options.pagination?.pageSize ?? 7,
      totalItems: options.pagination?.totalItems ?? 3842,
    };
    this.onViewModeChange = typeof options.onViewModeChange === 'function' ? options.onViewModeChange : null;
    this.onPageChange = typeof options.onPageChange === 'function' ? options.onPageChange : null;
    this.onRowAction = typeof options.onRowAction === 'function' ? options.onRowAction : null;
    this.onSelectionChange = typeof options.onSelectionChange === 'function' ? options.onSelectionChange : null;

    this._handleViewToggle = this._handleViewToggle.bind(this);
    this._handleSelectAll = this._handleSelectAll.bind(this);
    this._handleRowSelect = this._handleRowSelect.bind(this);
    this._handleRowAction = this._handleRowAction.bind(this);
    this._handlePageClick = this._handlePageClick.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.infoTitle !== undefined) this.infoTitle = options.infoTitle;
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
    const end = Math.min(page * pageSize, totalItems);
    return `Mostrando ${start}–${end} de ${totalItems.toLocaleString('pt-BR')} créditos`;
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
    const statusClass = CreditsList.STATUS_CLASS[row.status] ?? CreditsList.STATUS_CLASS.validado;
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
                aria-label="Selecionar ${this._escapeHtml(row.document)}"
                ${checked}
              />
            </td>
            <td class="operations-list-table__document">${this._escapeHtml(row.document)}</td>
            <td>${this._escapeHtml(row.origin)}</td>
            <td>${this._escapeHtml(row.date)}</td>
            <td>${this._escapeHtml(row.supplier)}</td>
            <td>${this._escapeHtml(row.base)}</td>
            <td>${this._escapeHtml(row.potentialCredit)}</td>
            <td class="operations-list-table__classification" title="${this._escapeHtml(row.type)}">
              ${this._escapeHtml(row.type)}
            </td>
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

  render() {
    const allSelected = this.rows.length > 0 && this.rows.every((row) => this.selectedIds.has(row.id));
    const cardsViewClass = this.viewMode === 'cards' ? ' operations-list-card--cards-view' : '';

    this.container.innerHTML = `
      <section class="operations-list-card${cardsViewClass}" aria-label="${this._escapeHtml(this.title)}">
        <div class="operations-list-card__header">
          <div class="operations-list-card__title-wrap">
            <h2 class="operations-list-card__title">${this._escapeHtml(this.title)}</h2>
            <i
              class="fa-regular fa-circle-info operations-list-card__info"
              title="${this._escapeHtml(this.infoTitle)}"
              aria-label="Informação"
            ></i>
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
          <table class="operations-list-table credits-list-table">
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
                <th scope="col">Documento</th>
                <th scope="col">Origem</th>
                <th scope="col">Data</th>
                <th scope="col">Fornecedor</th>
                <th scope="col">Base</th>
                <th scope="col">Crédito potencial</th>
                <th scope="col">Tipo</th>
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
          <nav class="operations-list-pagination" aria-label="Paginação da lista">
            ${this._renderPagination()}
          </nav>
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
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CreditsList;
}

if (typeof window !== 'undefined') {
  window.CreditsList = CreditsList;
}
