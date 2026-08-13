/**
 * DashboardImpactCompositionChart - Waterfall "Composição do impacto".
 *
 * Parâmetros principais:
 * - dataUrl: caminho do JSON com steps e eixo Y
 */
class DashboardImpactCompositionChart {
  static WATERFALL_CONNECTORS_ID = 'dashboardWaterfallConnectors';

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('DashboardImpactCompositionChart: container é obrigatório.');
    }

    this.dataUrl = options.dataUrl ?? '../data/dashboard-impact-composition-chart.json';
    this.chart = null;
    this._bars = [];
    this._registerPlugins();
    this._init();
  }

  _registerPlugins() {
    if (window.ChartDataLabels && window.Chart?.register) {
      window.Chart.register(window.ChartDataLabels);
    }

    if (window.Chart?.register && !DashboardImpactCompositionChart._connectorsRegistered) {
      window.Chart.register({
        id: DashboardImpactCompositionChart.WATERFALL_CONNECTORS_ID,
        afterDatasetsDraw: (chart) => {
          const bars = chart.config.options?.plugins?.dashboardWaterfallConnectors?.bars ?? [];
          const meta = chart.getDatasetMeta(0);
          if (!meta?.data?.length || bars.length < 2) return;

          const { ctx, scales } = chart;
          ctx.save();
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);

          for (let index = 0; index < bars.length - 1; index += 1) {
            const nextBar = bars[index + 1];
            if (nextBar?.type === 'total' && index === bars.length - 2) {
              continue;
            }

            const currentElement = meta.data[index];
            const nextElement = meta.data[index + 1];
            if (!currentElement || !nextElement) continue;

            const connectorValue = bars[index].connectorY;
            const y = scales.y.getPixelForValue(connectorValue);
            const xStart = currentElement.x + currentElement.width / 2;
            const xEnd = nextElement.x - nextElement.width / 2;

            ctx.beginPath();
            ctx.moveTo(xStart, y);
            ctx.lineTo(xEnd, y);
            ctx.stroke();
          }

          ctx.restore();
        },
      });

      DashboardImpactCompositionChart._connectorsRegistered = true;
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

  _formatSignedValue(value) {
    const absolute = this._formatValue(Math.abs(value));
    if (value > 0) return `+${absolute}`;
    if (value < 0) return `-${absolute}`;
    return absolute;
  }

  _formatYTick(value) {
    return Number(value).toFixed(0);
  }

  _computeBars(steps) {
    let running = 0;
    const bars = [];

    (steps ?? []).forEach((step) => {
      if (step.type === 'total') {
        bars.push({
          label: step.label,
          type: 'total',
          range: [0, step.value],
          display: this._formatValue(step.value),
          color: step.color,
          connectorY: step.value,
        });
        running = step.value;
        return;
      }

      if (step.type === 'increase') {
        const base = running;
        running += step.value;
        bars.push({
          label: step.label,
          type: 'increase',
          range: [base, running],
          display: this._formatSignedValue(step.value),
          color: step.color,
          connectorY: running,
        });
        return;
      }

      const top = running;
      running += step.value;
      bars.push({
        label: step.label,
        type: 'decrease',
        range: [running, top],
        display: this._formatSignedValue(step.value),
        color: step.color,
        connectorY: running,
      });
    });

    return bars;
  }

  _renderLoading() {
    this.container.innerHTML = `
      <section class="dashboard-impact-composition-chart" aria-label="Composição do impacto">
        <header class="dashboard-impact-composition-chart__header">
          <h2 class="dashboard-impact-composition-chart__title">Composição do impacto</h2>
        </header>
        <p class="dashboard-impact-composition-chart__status">Carregando gráfico...</p>
      </section>
    `;
  }

  _renderError(message) {
    this.container.innerHTML = `
      <section class="dashboard-impact-composition-chart" aria-label="Composição do impacto">
        <header class="dashboard-impact-composition-chart__header">
          <h2 class="dashboard-impact-composition-chart__title">Composição do impacto</h2>
        </header>
        <p class="dashboard-impact-composition-chart__status dashboard-impact-composition-chart__status--error">${this._escapeHtml(message)}</p>
      </section>
    `;
  }

  _buildChartConfig(data, bars) {
    const dataLabelPlugin = window.ChartDataLabels;

    return {
      type: 'bar',
      data: {
        labels: bars.map((bar) => bar.label),
        datasets: [
          {
            label: 'Composição',
            data: bars.map((bar) => bar.range),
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
            top: 22,
            bottom: 0,
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          dashboardWaterfallConnectors: {
            bars,
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const bar = bars[context.dataIndex];
                return ` ${bar?.display ?? ''}`;
              },
            },
          },
          datalabels: {
            display: true,
            color: '#1e293b',
            anchor: (context) => {
              const bar = bars[context.dataIndex];
              return bar?.type === 'decrease' ? 'start' : 'end';
            },
            align: (context) => {
              const bar = bars[context.dataIndex];
              return bar?.type === 'decrease' ? 'bottom' : 'top';
            },
            offset: 2,
            font: {
              family: "'Inter', system-ui, -apple-system, sans-serif",
              size: 10,
              weight: '700',
            },
            formatter: (_value, context) => bars[context.dataIndex]?.display ?? '',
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
                size: 8,
              },
            },
          },
          y: {
            min: data.yAxis?.min ?? 0,
            max: data.yAxis?.max ?? 6,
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
    this._bars = this._computeBars(data.steps ?? []);

    this.container.innerHTML = `
      <section class="dashboard-impact-composition-chart" aria-label="${this._escapeHtml(data.title)}">
        <header class="dashboard-impact-composition-chart__header">
          <h2 class="dashboard-impact-composition-chart__title">${this._escapeHtml(data.title)}</h2>
        </header>
        <div class="dashboard-impact-composition-chart__canvas-wrap">
          <canvas class="dashboard-impact-composition-chart__canvas" aria-label="${this._escapeHtml(data.title)}"></canvas>
        </div>
      </section>
    `;

    const canvas = this.container.querySelector('.dashboard-impact-composition-chart__canvas');
    if (!canvas || typeof window.Chart === 'undefined') {
      this._renderError('Chart.js não está disponível.');
      return;
    }

    this.destroy();
    this.chart = new window.Chart(canvas, this._buildChartConfig(data, this._bars));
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

DashboardImpactCompositionChart._connectorsRegistered = false;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardImpactCompositionChart;
}

if (typeof window !== 'undefined') {
  window.DashboardImpactCompositionChart = DashboardImpactCompositionChart;
}
