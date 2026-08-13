/**
 * SimulationStepper - Componente de etapas para fluxos multi-step.
 *
 * Parâmetros principais:
 * - steps: array de { id, label }
 * - currentStepId: id da etapa atual
 * - completedStepIds: ids das etapas concluídas (opcional; inferido se omitido)
 * - colors: objeto com cores CSS customizáveis
 * - visibleSteps: quantidade máxima de etapas visíveis (padrão: 4)
 * - ariaLabel: rótulo acessível do card (padrão: "Progresso das etapas")
 */
class SimulationStepper {
  static DEFAULT_COLORS = {
    completed: '#22c55e',
    active: '#2563eb',
    pending: '#d1d5db',
    pendingText: '#9ca3af',
    connectorPending: '#e5e7eb',
    title: '#1e293b',
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    nav: '#64748b',
    navHover: '#2563eb',
    navDisabled: '#cbd5e1',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationStepper: container é obrigatório.');
    }

    this.ariaLabel = options.ariaLabel ?? 'Progresso das etapas';
    this.steps = Array.isArray(options.steps) ? [...options.steps] : [];
    this.currentStepId = options.currentStepId ?? null;
    this.completedStepIds = new Set(options.completedStepIds ?? []);
    this.visibleSteps = options.visibleSteps ?? 4;
    this.viewOffset = 0;

    this.colors = { ...SimulationStepper.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this._bindMethods();
    this.render();
  }

  _bindMethods() {
    this._handlePrev = this._handlePrev.bind(this);
    this._handleNext = this._handleNext.bind(this);
  }

  /**
   * Atualiza o componente com novos dados.
   */
  update(options = {}) {
    const stepChanged =
      options.currentStepId !== undefined && options.currentStepId !== this.currentStepId;
    const stepsChanged = options.steps !== undefined;

    if (options.ariaLabel !== undefined) this.ariaLabel = options.ariaLabel;
    if (stepsChanged) this.steps = [...options.steps];
    if (options.currentStepId !== undefined) this.currentStepId = options.currentStepId;
    if (options.completedStepIds !== undefined) {
      this.completedStepIds = new Set(options.completedStepIds);
    }
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.visibleSteps !== undefined) this.visibleSteps = options.visibleSteps;

    if (stepChanged || stepsChanged) {
      this._ensureViewOffset();
    } else {
      this._clampViewOffset();
    }

    this.render();
  }

  setCurrentStep(stepId) {
    this.currentStepId = stepId;
    this._ensureViewOffset();
    this.render();
  }

  markCompleted(stepId) {
    this.completedStepIds.add(stepId);
    this.render();
  }

  _getCurrentIndex() {
    return this.steps.findIndex((step) => step.id === this.currentStepId);
  }

  _getStepState(step, index) {
    if (step.id === this.currentStepId) return 'active';

    if (this.completedStepIds.has(step.id)) return 'completed';

    const currentIndex = this._getCurrentIndex();
    if (currentIndex >= 0 && index < currentIndex) return 'completed';

    return 'pending';
  }

  _needsNavigation() {
    return this.steps.length > this.visibleSteps;
  }

  _getMaxOffset() {
    return Math.max(0, this.steps.length - this.visibleSteps);
  }

  _clampViewOffset() {
    this.viewOffset = Math.max(0, Math.min(this.viewOffset, this._getMaxOffset()));
  }

  _ensureViewOffset() {
    if (!this._needsNavigation()) {
      this.viewOffset = 0;
      return;
    }

    const currentIndex = this._getCurrentIndex();
    if (currentIndex < 0) return;

    const centerPosition = (this.visibleSteps - 1) / 2;
    const target = Math.round(currentIndex - centerPosition);

    this.viewOffset = Math.max(0, Math.min(target, this._getMaxOffset()));
  }

  _applyColors(card) {
    const c = this.colors;
    card.style.setProperty('--stepper-color-completed', c.completed);
    card.style.setProperty('--stepper-color-active', c.active);
    card.style.setProperty('--stepper-color-pending', c.pending);
    card.style.setProperty('--stepper-color-pending-text', c.pendingText);
    card.style.setProperty('--stepper-color-connector-pending', c.connectorPending);
    card.style.setProperty('--stepper-color-title', c.title);
    card.style.setProperty('--stepper-color-card-bg', c.cardBg);
    card.style.setProperty('--stepper-color-card-border', c.cardBorder);
    card.style.setProperty('--stepper-color-nav', c.nav);
    card.style.setProperty('--stepper-color-nav-hover', c.navHover);
    card.style.setProperty('--stepper-color-nav-disabled', c.navDisabled);
  }

  _renderStepIcon(state, displayNumber) {
    if (state === 'completed') {
      return '<i class="fa-solid fa-check" aria-hidden="true"></i>';
    }
    return `<span aria-hidden="true">${displayNumber}</span>`;
  }

  _renderStep(step, globalIndex, isFirstVisible, isLastVisible) {
    const state = this._getStepState(step, globalIndex);
    const displayNumber = globalIndex + 1;
    const label = `${displayNumber}. ${step.label}`;

    const hideLeft = isFirstVisible && this.viewOffset === 0;
    const hideRight = isLastVisible && this.viewOffset >= this._getMaxOffset();

    return `
      <div class="simulation-stepper__step simulation-stepper__step--${state}" data-step-id="${step.id}">
        <div class="simulation-stepper__step-inner">
          <div class="simulation-stepper__icon-row">
            ${hideLeft ? '' : '<span class="simulation-stepper__connector simulation-stepper__connector--left"></span>'}
            <span class="simulation-stepper__icon-wrap">
              ${this._renderStepIcon(state, displayNumber)}
            </span>
            ${hideRight ? '' : '<span class="simulation-stepper__connector simulation-stepper__connector--right"></span>'}
          </div>
          <p class="simulation-stepper__label" title="${this._escapeHtml(label)}">${this._escapeHtml(label)}</p>
        </div>
      </div>
    `;
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _handlePrev() {
    if (this.viewOffset > 0) {
      this.viewOffset -= 1;
      this.render();
    }
  }

  _handleNext() {
    if (this.viewOffset < this._getMaxOffset()) {
      this.viewOffset += 1;
      this.render();
    }
  }

  render() {
    const showNav = this._needsNavigation();
    const visibleCount = showNav ? this.visibleSteps : this.steps.length;
    const visibleSteps = showNav
      ? this.steps.slice(this.viewOffset, this.viewOffset + this.visibleSteps)
      : this.steps;

    const stepsHtml = visibleSteps
      .map((step, idx) => {
        const globalIndex = showNav ? this.viewOffset + idx : idx;
        const isFirstVisible = idx === 0;
        const isLastVisible = idx === visibleSteps.length - 1;
        return this._renderStep(step, globalIndex, isFirstVisible, isLastVisible);
      })
      .join('');

    const stepWidth = showNav ? `${100 / this.visibleSteps}%` : `${100 / Math.max(this.steps.length, 1)}%`;

    this.container.innerHTML = `
      <article class="simulation-stepper-card" aria-label="${this._escapeHtml(this.ariaLabel)}">
        <nav class="simulation-stepper" aria-label="Progresso das etapas">
          ${showNav ? `
            <button type="button" class="simulation-stepper__nav simulation-stepper__nav--prev"
              aria-label="Etapas anteriores" ${this.viewOffset <= 0 ? 'disabled' : ''}>
              <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
          ` : ''}

          <div class="simulation-stepper__viewport">
            <div class="simulation-stepper__track" style="width: 100%;">
              ${stepsHtml}
            </div>
          </div>

          ${showNav ? `
            <button type="button" class="simulation-stepper__nav simulation-stepper__nav--next"
              aria-label="Próximas etapas" ${this.viewOffset >= this._getMaxOffset() ? 'disabled' : ''}>
              <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          ` : ''}
        </nav>
      </article>
    `;

    const card = this.container.querySelector('.simulation-stepper-card');
    this._applyColors(card);

    this.container.querySelectorAll('.simulation-stepper__step').forEach((el) => {
      el.style.flex = `0 0 ${stepWidth}`;
      el.style.maxWidth = stepWidth;
    });

    if (showNav) {
      const prevBtn = this.container.querySelector('.simulation-stepper__nav--prev');
      const nextBtn = this.container.querySelector('.simulation-stepper__nav--next');
      prevBtn?.addEventListener('click', this._handlePrev);
      nextBtn?.addEventListener('click', this._handleNext);
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationStepper;
}

if (typeof window !== 'undefined') {
  window.SimulationStepper = SimulationStepper;
}
