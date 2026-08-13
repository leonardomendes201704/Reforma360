/**
 * SimulationPreview - Card "Prévia do resultado esperado".
 *
 * Parâmetros principais:
 * - title: título do card
 * - headerIcon: classe Font Awesome do ícone do cabeçalho
 * - metrics: array de { id, label, value, valueColor? }
 * - colors: objeto com cores CSS customizáveis
 * - metricMinWidth: largura mínima de cada métrica
 */
class SimulationPreview {
  static DEFAULT_COLORS = {
    title: '#16a34a',
    headerIcon: '#16a34a',
    cardBg: '#f0fdf4',
    cardBorder: '#bbf7d0',
    metricBg: '#ffffff',
    metricBorder: '#e2e8f0',
    label: '#475569',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationPreview: container é obrigatório.');
    }

    this.title = options.title ?? 'Prévia do resultado esperado';
    this.headerIcon = options.headerIcon ?? 'fa-solid fa-wand-magic-sparkles';
    this.metrics = Array.isArray(options.metrics) ? [...options.metrics] : [];
    this.metricMinWidth = options.metricMinWidth ?? '11rem';
    this.colors = { ...SimulationPreview.DEFAULT_COLORS, ...(options.colors ?? {}) };

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.headerIcon !== undefined) this.headerIcon = options.headerIcon;
    if (options.metrics !== undefined) this.metrics = [...options.metrics];
    if (options.metricMinWidth !== undefined) this.metricMinWidth = options.metricMinWidth;
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    this.render();
  }

  setMetricValue(metricId, value) {
    const metric = this.metrics.find((entry) => entry.id === metricId);
    if (!metric) return;
    metric.value = value;
    this.render();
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
    card.style.setProperty('--preview-color-title', c.title);
    card.style.setProperty('--preview-color-header-icon', c.headerIcon);
    card.style.setProperty('--preview-color-card-bg', c.cardBg);
    card.style.setProperty('--preview-color-card-border', c.cardBorder);
    card.style.setProperty('--preview-color-metric-bg', c.metricBg);
    card.style.setProperty('--preview-color-metric-border', c.metricBorder);
    card.style.setProperty('--preview-color-label', c.label);
    card.style.setProperty('--preview-metric-min-width', this.metricMinWidth);
  }

  _renderMetric(metric) {
    const valueColor = metric.valueColor ?? this.colors.title;

    return `
      <li class="simulation-preview-metric" data-metric-id="${this._escapeHtml(metric.id)}">
        <p class="simulation-preview-metric__label">${this._escapeHtml(metric.label)}</p>
        <p class="simulation-preview-metric__value" style="--metric-value-color: ${valueColor};">
          ${this._escapeHtml(metric.value)}
        </p>
      </li>
    `;
  }

  render() {
    const metricsHtml = this.metrics.map((metric) => this._renderMetric(metric)).join('');

    this.container.innerHTML = `
      <section class="simulation-preview-card" aria-label="${this._escapeHtml(this.title)}">
        <header class="simulation-preview-card__header">
          <span class="simulation-preview-card__header-icon" aria-hidden="true">
            <i class="${this._escapeHtml(this.headerIcon)}"></i>
          </span>
          <h2 class="simulation-preview-card__title">${this._escapeHtml(this.title)}</h2>
        </header>
        <ul class="simulation-preview-card__metrics">
          ${metricsHtml}
        </ul>
      </section>
    `;

    const card = this.container.querySelector('.simulation-preview-card');
    this._applyColors(card);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationPreview;
}

if (typeof window !== 'undefined') {
  window.SimulationPreview = SimulationPreview;
}
