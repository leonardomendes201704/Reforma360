/**
 * ReportsSchedules - Card "Agendamentos" da sidebar de Relatórios.
 */
class ReportsSchedules {
  static DEFAULT_ITEMS = [
    { id: 'resumo-executivo', label: 'Resumo executivo', frequency: 'semanal' },
    { id: 'projecoes', label: 'Projeções', frequency: 'mensal' },
    { id: 'creditos-pendencias', label: 'Créditos e pendências', frequency: 'quinzenal' },
    { id: 'relatorio-operacional', label: 'Relatório operacional', frequency: 'sob demanda' },
  ];

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ReportsSchedules: container é obrigatório.');
    }

    this.title = options.title ?? 'Agendamentos';
    this.headerIcon = options.headerIcon ?? 'fa-regular fa-calendar-check';
    this.items = Array.isArray(options.items) ? structuredClone(options.items) : structuredClone(ReportsSchedules.DEFAULT_ITEMS);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.items !== undefined) this.items = structuredClone(options.items);
    this.render();
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _renderItems() {
    return this.items
      .map(
        (item) => `
          <li class="reports-schedules-card__item" data-item-id="${this._escapeHtml(item.id)}">
            <span class="reports-schedules-card__check" aria-hidden="true">
              <i class="fa-solid fa-check"></i>
            </span>
            <p class="reports-schedules-card__label">${this._escapeHtml(item.label)}</p>
            <p class="reports-schedules-card__frequency">${this._escapeHtml(item.frequency)}</p>
          </li>
        `
      )
      .join('');
  }

  render() {
    this.container.innerHTML = `
      <section class="reports-schedules-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="reports-schedules-card__header">
          <span class="reports-schedules-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="reports-schedules-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="reports-schedules-card__list">
          ${this._renderItems()}
        </ul>
      </section>
    `;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReportsSchedules;
}

if (typeof window !== 'undefined') {
  window.ReportsSchedules = ReportsSchedules;
}
