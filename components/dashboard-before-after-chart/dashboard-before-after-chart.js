/**
 * DashboardBeforeAfterChart - Gráfico "Antes x Depois" da view Dashboard.
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com bars, yAxis e legend
 */
class DashboardBeforeAfterChart {
  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardBeforeAfterChart: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/dashboard-before-after-chart.json';
    this.chart = null;
    this._registerPlugins();
    this._init();
  }

  _registerPlugins() {
    if (window.ChartDataLabels && window.Chart?.register) {
      window.Chart.register(window.ChartDataLabels);
    }
  }

  destroy() {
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
    return Number(value).toFixed(1).replace('.', ',');
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="dashboard-before-after-chart" aria-label="Antes x Depois">
        <header class="dashboard-before-after-chart__header">
          <h2 class="dashboard-before-after-chart__title">Antes x Depois</h2>
        </header>
        <p class="dashboard-before-after-chart__status">Carregando gráfico...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="dashboard-before-after-chart" aria-label="Antes x Depois">
        <header class="dashboard-before-after-chart__header">
          <h2 class="dashboard-before-after-chart__title">Antes x Depois</h2>
        </header>
        <p class="dashboard-before-after-chart__status dashboard-before-after-chart__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _renderLegendHtml(legend) {
    return (legend ?? [])
      .map(
        (item) => `
          <span class="dashboard-before-after-chart__legend-item">
            <span
              class="dashboard-before-after-chart__legend-swatch"
              style="background-color: ${this._escapeHtml(item.color)};"
              aria-hidden="true"
            ></span>
            ${this._escapeHtml(item.label)}
          </span>
        `
      )
      .join('');
  }

  _buildChartConfig(data) {
    const bars = data.bars ?? [];
    const dataLabelPlugin = window.ChartDataLabels;

    return {
      type: 'bar',
      data: {
        labels: bars.map((bar) => bar.label),
        datasets: [
          {
            label: 'Valores',
            data: bars.map((bar) => bar.value),
            backgroundColor: bars.map((bar) => bar.color),
            borderColor: bars.map((bar) => bar.color),
            borderWidth: 0,
            borderRadius: 4,
            maxBarThickness: 36,
            categoryPercentage: 0.72,
            barPercentage: 0.88,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            top: 18,
            bottom: 0,
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (context) => ` ${this._formatValue(context.parsed.y)}`,
            },
          },
          datalabels: {
            display: true,
            color: (context) => context.dataset.backgroundColor[context.dataIndex],
            anchor: 'end',
            align: 'top',
            offset: 2,
            font: {
              family: "'Inter', system-ui, -apple-system, sans-serif",
              size: 10,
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
              display: true,
              color: '#64748b',
              maxRotation: 0,
              autoSkip: false,
              font: {
                family: "'Inter', system-ui, -apple-system, sans-serif",
                size: 9,
              },
            },
          },
          y: {
            min: data.yAxis?.min ?? 0,
            max: data.yAxis?.max ?? 3,
            title: {
              display: true,
              text: data.yAxisLabel ?? 'R$ mi',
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
      },
      plugins: dataLabelPlugin ? [dataLabelPlugin] : [],
    };
  }

  _renderChart(data) {
    const legend = data.legend ?? [];

    this.container.innerHTML = `
      <section class="dashboard-before-after-chart" aria-label="${this._escapeHtml(data.title)}">
        <header class="dashboard-before-after-chart__header">
          <h2 class="dashboard-before-after-chart__title">${this._escapeHtml(data.title)}</h2>
        </header>
        <div class="dashboard-before-after-chart__canvas-wrap">
          <canvas class="dashboard-before-after-chart__canvas" aria-label="${this._escapeHtml(data.title)}"></canvas>
        </div>
        <div class="dashboard-before-after-chart__legend" aria-hidden="true">
          ${this._renderLegendHtml(legend)}
        </div>
      </section>
    `;

    const canvas = this.container.querySelector('.dashboard-before-after-chart__canvas');
    if (!canvas || typeof window.Chart === 'undefined') {
      this._renderError('Chart.js não está disponível.');
      return;
    }

    this.destroy();
    this.chart = new window.Chart(canvas, this._buildChartConfig(data));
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
  module.exports = DashboardBeforeAfterChart;
}

if (typeof window !== 'undefined') {
  window.DashboardBeforeAfterChart = DashboardBeforeAfterChart;
}
