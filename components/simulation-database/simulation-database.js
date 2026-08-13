/**
 * SimulationDatabase - Componente "Base de dados da simulação".
 *
 * Parâmetros principais:
 * - title: título do card
 * - dropzoneText, dropzoneHint: textos da área de upload
 * - acceptedExtensions, maxFileSizeLabel: info de suporte
 * - files: array de { id, name, size }
 * - toggles: array de { id, label, active }
 * - colors: objeto com cores CSS customizáveis
 * - onFilesChange, onToggleChange: callbacks
 */
class SimulationDatabase {
  static DEFAULT_COLORS = {
    title: '#1e293b',
    text: '#64748b',
    accent: '#2563eb',
    accentLight: '#eff6ff',
    border: '#e2e8f0',
    dropBorder: '#93c5fd',
    cardBg: '#ffffff',
    toggleBg: '#2563eb',
    toggleOff: '#cbd5e1',
    fileName: '#1e293b',
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('SimulationDatabase: container é obrigatório.');
    }

    this.title = options.title ?? 'Base de dados da simulação';
    this.dropzoneText = options.dropzoneText ?? 'Arraste arquivos <strong>XML</strong> aqui ou <span class="simulation-database-dropzone__highlight">clique para importar</span>';
    this.dropzoneHint = options.dropzoneHint ?? 'Suporte a .xml e .zip até 500MB por arquivo';
    this.accept = options.accept ?? '.xml,.zip';
    this.files = Array.isArray(options.files) ? [...options.files] : [];
    this.toggles = Array.isArray(options.toggles) ? structuredClone(options.toggles) : [];
    this.colors = { ...SimulationDatabase.DEFAULT_COLORS, ...(options.colors ?? {}) };
    this.onFilesChange = typeof options.onFilesChange === 'function' ? options.onFilesChange : null;
    this.onToggleChange = typeof options.onToggleChange === 'function' ? options.onToggleChange : null;

    this._handleDropzoneClick = this._handleDropzoneClick.bind(this);
    this._handleFileInput = this._handleFileInput.bind(this);
    this._handleDragOver = this._handleDragOver.bind(this);
    this._handleDragLeave = this._handleDragLeave.bind(this);
    this._handleDrop = this._handleDrop.bind(this);
    this._handleRemoveFile = this._handleRemoveFile.bind(this);
    this._handleToggleChange = this._handleToggleChange.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.title !== undefined) this.title = options.title;
    if (options.dropzoneText !== undefined) this.dropzoneText = options.dropzoneText;
    if (options.dropzoneHint !== undefined) this.dropzoneHint = options.dropzoneHint;
    if (options.accept !== undefined) this.accept = options.accept;
    if (options.files !== undefined) this.files = [...options.files];
    if (options.toggles !== undefined) this.toggles = structuredClone(options.toggles);
    if (options.colors !== undefined) {
      this.colors = { ...this.colors, ...options.colors };
    }
    if (options.onFilesChange !== undefined) {
      this.onFilesChange = typeof options.onFilesChange === 'function' ? options.onFilesChange : null;
    }
    if (options.onToggleChange !== undefined) {
      this.onToggleChange = typeof options.onToggleChange === 'function' ? options.onToggleChange : null;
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

  _applyColors(card) {
    const c = this.colors;
    card.style.setProperty('--db-color-title', c.title);
    card.style.setProperty('--db-color-text', c.text);
    card.style.setProperty('--db-color-accent', c.accent);
    card.style.setProperty('--db-color-accent-light', c.accentLight);
    card.style.setProperty('--db-color-border', c.border);
    card.style.setProperty('--db-color-drop-border', c.dropBorder);
    card.style.setProperty('--db-color-card-bg', c.cardBg);
    card.style.setProperty('--db-color-toggle-bg', c.toggleBg);
    card.style.setProperty('--db-color-toggle-off', c.toggleOff);
    card.style.setProperty('--db-color-file-name', c.fileName);
  }

  _formatFileSize(bytes) {
    if (typeof bytes === 'string') return bytes;
    if (!Number.isFinite(bytes)) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
  }

  _renderFiles() {
    if (!this.files.length) return '';

    return this.files
      .map(
        (file) => `
          <li class="simulation-database-file" data-file-id="${this._escapeHtml(file.id)}">
            <i class="fa-regular fa-file-lines simulation-database-file__icon" aria-hidden="true"></i>
            <div class="simulation-database-file__info">
              <p class="simulation-database-file__name" title="${this._escapeHtml(file.name)}">${this._escapeHtml(file.name)}</p>
              <p class="simulation-database-file__size">${this._escapeHtml(this._formatFileSize(file.size))}</p>
            </div>
            <button type="button" class="simulation-database-file__remove" aria-label="Remover ${this._escapeHtml(file.name)}" data-file-id="${this._escapeHtml(file.id)}">
              <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </li>
        `
      )
      .join('');
  }

  _renderToggles() {
    return this.toggles
      .map(
        (toggle) => `
          <label class="simulation-database-toggle">
            <input
              type="checkbox"
              class="simulation-database-toggle__input"
              data-toggle-id="${this._escapeHtml(toggle.id)}"
              ${toggle.active !== false ? 'checked' : ''}
            />
            <span class="simulation-database-toggle__track" aria-hidden="true"></span>
            <span class="simulation-database-toggle__label">${this._escapeHtml(toggle.label)}</span>
          </label>
        `
      )
      .join('');
  }

  _handleDropzoneClick() {
    this.container.querySelector('.simulation-database-dropzone__input')?.click();
  }

  _handleFileInput(event) {
    const selected = Array.from(event.target.files ?? []);
    if (!selected.length) return;

    const newFiles = selected.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
    }));

    this.files = [...this.files, ...newFiles];
    this.onFilesChange?.(this.files);
    this.render();
  }

  _handleDragOver(event) {
    event.preventDefault();
    this.container.querySelector('.simulation-database-dropzone')?.classList.add('simulation-database-dropzone--dragover');
  }

  _handleDragLeave() {
    this.container.querySelector('.simulation-database-dropzone')?.classList.remove('simulation-database-dropzone--dragover');
  }

  _handleDrop(event) {
    event.preventDefault();
    this._handleDragLeave();

    const dropped = Array.from(event.dataTransfer?.files ?? []);
    if (!dropped.length) return;

    const newFiles = dropped.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
    }));

    this.files = [...this.files, ...newFiles];
    this.onFilesChange?.(this.files);
    this.render();
  }

  _handleRemoveFile(event) {
    const button = event.currentTarget;
    const fileId = button.dataset.fileId;
    if (!fileId) return;

    this.files = this.files.filter((file) => file.id !== fileId);
    this.onFilesChange?.(this.files);
    this.render();
  }

  _handleToggleChange(event) {
    const toggleId = event.target.dataset.toggleId;
    if (!toggleId) return;

    const toggle = this.toggles.find((item) => item.id === toggleId);
    if (!toggle) return;

    toggle.active = event.target.checked;
    this.onToggleChange?.(toggleId, toggle.active);
  }

  render() {
    const filesHtml = this._renderFiles();
    const togglesHtml = this._renderToggles();

    this.container.innerHTML = `
      <section class="simulation-database-card" aria-label="${this._escapeHtml(this.title)}">
        <h2 class="simulation-database-card__title">${this._escapeHtml(this.title)}</h2>
        <div class="simulation-database-card__body">
          <div class="simulation-database-card__upload-area">
            <div class="simulation-database-dropzone" role="button" tabindex="0" aria-label="Importar arquivos XML ou ZIP">
              <i class="fa-solid fa-cloud-arrow-up simulation-database-dropzone__icon" aria-hidden="true"></i>
              <p class="simulation-database-dropzone__text">${this.dropzoneText}</p>
              <p class="simulation-database-dropzone__hint">${this._escapeHtml(this.dropzoneHint)}</p>
              <input
                type="file"
                class="simulation-database-dropzone__input"
                accept="${this._escapeHtml(this.accept)}"
                multiple
              />
            </div>
            ${filesHtml ? `<ul class="simulation-database-files">${filesHtml}</ul>` : ''}
          </div>
          <div class="simulation-database-card__options">
            ${togglesHtml}
          </div>
        </div>
      </section>
    `;

    const card = this.container.querySelector('.simulation-database-card');
    this._applyColors(card);

    const dropzone = this.container.querySelector('.simulation-database-dropzone');
    const fileInput = this.container.querySelector('.simulation-database-dropzone__input');

    dropzone?.addEventListener('click', this._handleDropzoneClick);
    dropzone?.addEventListener('dragover', this._handleDragOver);
    dropzone?.addEventListener('dragleave', this._handleDragLeave);
    dropzone?.addEventListener('drop', this._handleDrop);
    dropzone?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this._handleDropzoneClick();
      }
    });

    fileInput?.addEventListener('change', this._handleFileInput);

    this.container.querySelectorAll('.simulation-database-file__remove').forEach((button) => {
      button.addEventListener('click', this._handleRemoveFile);
    });

    this.container.querySelectorAll('.simulation-database-toggle__input').forEach((input) => {
      input.addEventListener('change', this._handleToggleChange);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimulationDatabase;
}

if (typeof window !== 'undefined') {
  window.SimulationDatabase = SimulationDatabase;
}
