/**
 * OpportunitiesList - Tabela "Lista de oportunidades".
 *
 * Parâmetros principais:
 * - title, infoTitle
 * - viewMode: 'table' | 'kanban'
 * - rows, pagination
 * - onViewModeChange, onPageChange, onRowAction, onSelectionChange
 */
class OpportunitiesList {
  static PRIORITY_CLASS = {
    alta: 'opportunities-list-priority--alta',
    media: 'opportunities-list-priority--media',
    baixa: 'opportunities-list-priority--baixa',
  };

  static STATUS_CLASS = {
    pronta: 'opportunities-list-status--pronta',
    'em-analise': 'opportunities-list-status--em-analise',
    atencao: 'opportunities-list-status--atencao',
    'em-validacao': 'opportunities-list-status--em-validacao',
    risco: 'opportunities-list-status--risco',
  };

  static DEFAULT_ROWS = [
    {
      id: '1',
      opportunity: 'Revisar créditos de insumos não aproveitados',
      origin: 'NF-e Entrada',
      category: 'Créditos',
      estimatedImpact: 'R$ 84.200/ano',
      priority: 'alta',
      priorityLabel: 'Alta',
      status: 'pronta',
      statusLabel: 'Pronta para ação',
    },
    {
      id: '2',
      opportunity: 'Renegociar mix de fornecedores estratégicos',
      origin: 'Compras',
      category: 'Fornecedores',
      estimatedImpact: 'R$ 62.400/ano',
      priority: 'alta',
      priorityLabel: 'Alta',
      status: 'em-analise',
      statusLabel: 'Em análise',
    },
    {
      id: '3',
      opportunity: 'Reclassificar itens de uso e consumo',
      origin: 'Operações',
      category: 'Classificação fiscal',
      estimatedImpact: 'R$ 41.800/ano',
      priority: 'media',
      priorityLabel: 'Média',
      status: 'atencao',
      statusLabel: 'Atenção',
    },
    {
      id: '4',
      opportunity: 'Validar premissas de serviços terceirizados',
      origin: 'NFS-e',
      category: 'Créditos',
      estimatedImpact: 'R$ 28.600/ano',
      priority: 'media',
      priorityLabel: 'Média',
      status: 'em-validacao',
      statusLabel: 'Em validação',
    },
    {
      id: '5',
      opportunity: 'Ajustar repasse de CBS em contratos B2B',
      origin: 'Comercial',
      category: 'Precificação / repasse',
      estimatedImpact: 'R$ 18.700/ano',
      priority: 'baixa',
      priorityLabel: 'Baixa',
      status: 'pronta',
      statusLabel: 'Pronta para ação',
    },
    {
      id: '6',
      opportunity: 'Revisar ativo imobilizado com crédito pendente',
      origin: 'NF-e Entrada',
      category: 'Créditos',
      estimatedImpact: 'R$ 36.200/ano',
      priority: 'alta',
      priorityLabel: 'Alta',
      status: 'risco',
      statusLabel: 'Risco',
    },
    {
      id: '7',
      opportunity: 'Priorizar fornecedores com maior potencial de crédito',
      origin: 'Compras',
      category: 'Fornecedores',
      estimatedImpact: 'R$ 52.100/ano',
      priority: 'media',
      priorityLabel: 'Média',
      status: 'em-analise',
      statusLabel: 'Em análise',
    },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('OpportunitiesList: container é obrigatório.');
    }

    this.title = options.title ?? 'Lista de oportunidades';
    this.infoTitle = options.infoTitle ?? 'Oportunidades identificadas a partir da base e da simulação';
    this.viewMode = options.viewMode === 'kanban' ? 'kanban' : 'table';
    this.rows = Array.isArray(options.rows) ? structuredClone(options.rows) : structuredClone(OpportunitiesList.DEFAULT_ROWS);
    this.selectedIds = new Set(options.selectedIds ?? []);
    this.pagination = {
      page: options.pagination?.page ?? 1,
      totalPages: options.pagination?.totalPages ?? 5,
      pageSize: options.pagination?.pageSize ?? 7,
      totalItems: options.pagination?.totalItems ?? 37,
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
    if (options.viewMode !== undefined) this.viewMode = options.viewMode === 'kanban' ? 'kanban' : 'table';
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
    return `Mostrando ${start}–${end} de ${totalItems} oportunidades`;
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

  _renderPriorityBadge(row) {
    const priorityClass = OpportunitiesList.PRIORITY_CLASS[row.priority] ?? OpportunitiesList.PRIORITY_CLASS.media;
    return `<span class="opportunities-list-priority ${priorityClass}">${this._escapeHtml(row.priorityLabel ?? row.priority)}</span>`;
  }

  _renderStatusBadge(row) {
    const statusClass = OpportunitiesList.STATUS_CLASS[row.status] ?? OpportunitiesList.STATUS_CLASS['em-analise'];
    return `<span class="opportunities-list-status ${statusClass}">${this._escapeHtml(row.statusLabel ?? row.status)}</span>`;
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
                aria-label="Selecionar ${this._escapeHtml(row.opportunity)}"
                ${checked}
              />
            </td>
            <td class="operations-list-table__document" title="${this._escapeHtml(row.opportunity)}">
              ${this._escapeHtml(row.opportunity)}
            </td>
            <td>${this._escapeHtml(row.origin)}</td>
            <td>${this._escapeHtml(row.category)}</td>
            <td>${this._escapeHtml(row.estimatedImpact)}</td>
            <td>${this._renderPriorityBadge(row)}</td>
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
    const altViewClass = this.viewMode === 'kanban' ? ' operations-list-card--kanban-view' : '';

    this.container.innerHTML = `
      <section class="operations-list-card${altViewClass}" aria-label="${this._escapeHtml(this.title)}">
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
              class="operations-list-card__view-btn${this.viewMode === 'kanban' ? ' operations-list-card__view-btn--active' : ''}"
              data-view-mode="kanban"
              aria-pressed="${this.viewMode === 'kanban'}"
            >
              <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
              Kanban
            </button>
          </div>
        </div>

        <div class="operations-list-card__table-wrap">
          <table class="operations-list-table opportunities-list-table">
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
                <th scope="col">Oportunidade</th>
                <th scope="col">Origem</th>
                <th scope="col">Categoria</th>
                <th scope="col">Impacto estimado</th>
                <th scope="col">Prioridade</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              ${this._renderRows()}
            </tbody>
          </table>
        </div>

        <div class="operations-list-card__kanban-view">
          Visualização em kanban em breve.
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
  module.exports = OpportunitiesList;
}

if (typeof window !== 'undefined') {
  window.OpportunitiesList = OpportunitiesList;
}
