/**
 * ProjectionsScenariosChart - Gráfico "Comparação de cenários" da view Projeções.
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com categories, datasets e eixo Y
 */
class ProjectionsScenariosChart {
  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ProjectionsScenariosChart: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/projections-scenarios-chart.json';
    this.chart = null;
    this._chartData = null;
    this._syncAlignment = this._syncCategoryAlignment.bind(this);
    this._registerPlugins();
    this._init();
  }

  _registerPlugins() {
    if (window.ChartDataLabels && window.Chart?.register) {
      window.Chart.register(window.ChartDataLabels);
    }
  }

  destroy() {
    window.removeEventListener('resize', this._syncAlignment);
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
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

  _formatValue(value) {
    return Number(value).toFixed(2).replace('.', ',');
  }

  _formatYTick(value) {
    if (value === 0) return '0';
    return `${Number(value).toFixed(1).replace('.', ',')} mi`;
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="projections-scenarios-chart" aria-label="Comparação de cenários">
        <header class="projections-scenarios-chart__header">
          <h2 class="projections-scenarios-chart__title">Comparação de cenários</h2>
        </header>
        <p class="projections-scenarios-chart__status">Carregando gráfico...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="projections-scenarios-chart" aria-label="Comparação de cenários">
        <header class="projections-scenarios-chart__header">
          <h2 class="projections-scenarios-chart__title">Comparação de cenários</h2>
        </header>
        <p class="projections-scenarios-chart__status projections-scenarios-chart__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _renderCategoriesHtml(categories) {
    return categories
      .map(
        (category) => `
          <div class="projections-scenarios-chart__category">
            <span class="projections-scenarios-chart__category-name">${this._escapeHtml(category.label)}</span>
            <span class="projections-scenarios-chart__category-sub">${this._escapeHtml(category.subLabel ?? '')}</span>
          </div>
        `
      )
      .join('');
  }

  _renderLegendHtml(datasets) {
    return (datasets ?? [])
      .map(
        (dataset) => `
          <span class="projections-scenarios-chart__legend-item">
            <span
              class="projections-scenarios-chart__legend-swatch"
              style="background-color: ${this._escapeHtml(dataset.color)};"
              aria-hidden="true"
            ></span>
            ${this._escapeHtml(dataset.label)}
          </span>
        `
      )
      .join('');
  }

  _syncCategoryAlignment() {
    const categoriesEl = this.container.querySelector('.projections-scenarios-chart__categories');
    if (!this.chart || !categoriesEl) return;

    const { left, right } = this.chart.chartArea;
    const canvasWidth = this.chart.canvas.clientWidth;

    categoriesEl.style.paddingLeft = `${left}px`;
    categoriesEl.style.paddingRight = `${Math.max(0, canvasWidth - right)}px`;
  }

  _buildChartConfig(data) {
    const dataLabelPlugin = window.ChartDataLabels;
    const categories = data.categories ?? [];

    return {
      type: 'bar',
      data: {
        labels: categories.map((category) => category.label),
        datasets: (data.datasets ?? []).map((dataset) => ({
          label: dataset.label,
          data: dataset.values,
          backgroundColor: dataset.color,
          borderColor: dataset.color,
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: 42,
          categoryPercentage: 0.62,
          barPercentage: 0.9,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            top: 20,
            bottom: 0,
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const label = context.dataset.label ?? '';
                return `${label}: ${this._formatValue(context.parsed.y)}`;
              },
            },
          },
          datalabels: {
            display: true,
            color: (context) => context.dataset.backgroundColor,
            anchor: 'end',
            align: 'top',
            offset: 2,
            font: {
              family: "'Inter', system-ui, -apple-system, sans-serif",
              size: 11,
              weight: '600',
            },
            formatter: (value) => this._formatValue(value),
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
            ticks: {
              display: false,
            },
          },
          y: {
            min: data.yAxis?.min ?? 0,
            max: data.yAxis?.max ?? 4,
            title: {
              display: true,
              text: data.yAxisLabel ?? 'R$ milhões',
              color: '#94a3b8',
              font: {
                family: "'Inter', system-ui, -apple-system, sans-serif",
                size: 11,
                weight: '500',
              },
              padding: {
                bottom: 8,
              },
            },
            grid: {
              color: '#e2e8f0',
              drawBorder: false,
            },
            border: {
              display: false,
            },
            ticks: {
              color: '#64748b',
              callback: (value) => this._formatYTick(value),
              font: {
                family: "'Inter', system-ui, -apple-system, sans-serif",
                size: 11,
              },
            },
            afterBuildTicks: (scale) => {
              const customTicks = data.yAxis?.ticks;
              if (!Array.isArray(customTicks)) return;
              scale.ticks = customTicks.map((tickValue) => ({ value: tickValue }));
            },
          },
        },
        animation: {
          onComplete: () => this._syncCategoryAlignment(),
        },
      },
      plugins: dataLabelPlugin ? [dataLabelPlugin] : [],
    };
  }

  _renderChart(data) {
    this._chartData = data;
    const categories = data.categories ?? [];
    const datasets = data.datasets ?? [];

    this.container.innerHTML = `
      <section class="projections-scenarios-chart" aria-label="${this._escapeHtml(data.title)}">
        <header class="projections-scenarios-chart__header">
          <h2 class="projections-scenarios-chart__title">${this._escapeHtml(data.title)}</h2>
        </header>
        <div class="projections-scenarios-chart__canvas-wrap">
          <canvas class="projections-scenarios-chart__canvas" aria-label="${this._escapeHtml(data.title)}"></canvas>
        </div>
        <div class="projections-scenarios-chart__categories" aria-hidden="true">
          ${this._renderCategoriesHtml(categories)}
        </div>
        <div class="projections-scenarios-chart__legend" aria-hidden="true">
          ${this._renderLegendHtml(datasets)}
        </div>
      </section>
    `;

    const canvas = this.container.querySelector('.projections-scenarios-chart__canvas');
    if (!canvas || typeof window.Chart === 'undefined') {
      this._renderError('Chart.js não está disponível.');
      return;
    }

    window.removeEventListener('resize', this._syncAlignment);
    this.destroy();
    this.chart = new window.Chart(canvas, this._buildChartConfig(data));
    window.addEventListener('resize', this._syncAlignment);
    this._syncCategoryAlignment();
  }

  async _init() {
    this._renderLoading();

    try {
      const response = await fetch(this.dataUrl);
      if (!response.ok) {
        throw new Error(`Falha ao carregar dados (${response.status}).`);
      }

      const data = await response.json();
      this._renderChart(data);
    } catch (error) {
      this.destroy();
      this._renderError(error.message ?? 'Não foi possível carregar o gráfico.');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProjectionsScenariosChart;
}

if (typeof window !== 'undefined') {
  window.ProjectionsScenariosChart = ProjectionsScenariosChart;
}
