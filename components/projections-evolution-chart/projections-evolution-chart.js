/**
 * ProjectionsEvolutionChart - Gráfico "Evolução projetada" da view Projeções.
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com labels, datasets e eixo Y
 */
class ProjectionsEvolutionChart {
  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('ProjectionsEvolutionChart: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/projections-evolution-chart.json';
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
    return Number(value).toFixed(1).replace('.', ',');
  }

  _formatYTick(value) {
    if (value === 0) return '0';
    return `${value} mi`;
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="projections-evolution-chart" aria-label="Evolução projetada">
        <header class="projections-evolution-chart__header">
          <h2 class="projections-evolution-chart__title">Evolução projetada</h2>
        </header>
        <p class="projections-evolution-chart__status">Carregando gráfico...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="projections-evolution-chart" aria-label="Evolução projetada">
        <header class="projections-evolution-chart__header">
          <h2 class="projections-evolution-chart__title">Evolução projetada</h2>
        </header>
        <p class="projections-evolution-chart__status projections-evolution-chart__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _buildChartConfig(data) {
    const dataLabelPlugin = window.ChartDataLabels;

    return {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: data.datasets.map((dataset) => ({
          label: dataset.label,
          data: dataset.values,
          borderColor: dataset.color,
          backgroundColor: dataset.color,
          borderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 5,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: dataset.color,
          pointBorderWidth: 2,
          tension: 0.15,
          fill: false,
          datalabelPosition: dataset.dataLabelPosition ?? 'top',
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            top: 24,
            bottom: 24,
          },
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'center',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 8,
              boxHeight: 8,
              padding: 18,
              color: '#475569',
              font: {
                family: "'Inter', system-ui, -apple-system, sans-serif",
                size: 12,
                weight: '500',
              },
            },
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
            color: (context) => context.dataset.borderColor,
            font: {
              family: "'Inter', system-ui, -apple-system, sans-serif",
              size: 11,
              weight: '600',
            },
            formatter: (value) => this._formatValue(value),
            anchor: (context) => {
              const position = context.dataset.datalabelPosition;
              return position === 'bottom' ? 'end' : 'start';
            },
            align: (context) => {
              const position = context.dataset.datalabelPosition;
              return position === 'bottom' ? 'bottom' : 'top';
            },
            offset: 6,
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
              color: '#64748b',
              font: {
                family: "'Inter', system-ui, -apple-system, sans-serif",
                size: 11,
              },
            },
          },
          y: {
            min: data.yAxis?.min ?? 0,
            max: data.yAxis?.max ?? 35,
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
              dash: [4, 4],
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
    this.container.innerHTML = `
      <section class="projections-evolution-chart" aria-label="${this._escapeHtml(data.title)}">
        <header class="projections-evolution-chart__header">
          <h2 class="projections-evolution-chart__title">${this._escapeHtml(data.title)}</h2>
        </header>
        <div class="projections-evolution-chart__canvas-wrap">
          <canvas class="projections-evolution-chart__canvas" aria-label="${this._escapeHtml(data.title)}"></canvas>
        </div>
      </section>
    `;

    const canvas = this.container.querySelector('.projections-evolution-chart__canvas');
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
  module.exports = ProjectionsEvolutionChart;
}

if (typeof window !== 'undefined') {
  window.ProjectionsEvolutionChart = ProjectionsEvolutionChart;
}
