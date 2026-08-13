/**
 * AppTopbar - Barra superior com empresa, usuário e notificações.
 *
 * Parâmetros principais:
 * - company: { name, label? }
 * - user: { name, role?, initials? }
 * - notifications: { count, hasUnread? }
 * - onNotificationsClick, onUserClick, onCompanyClick
 */
class AppTopbar {
  static DEFAULT_COMPANY = {
    name: 'Empresa Exemplo Ltda',
    label: 'Empresa',
  };

  static DEFAULT_USER = {
    name: 'Leonardo Mendes',
    role: 'Administrador',
    initials: 'LM',
  };

  static DEFAULT_NOTIFICATIONS = {
    count: 3,
    hasUnread: true,
  };

  constructor(options = {}) {
    this.container = options.container;
    if (!this.container) {
      throw new Error('AppTopbar: container é obrigatório.');
    }

    this.company = { ...AppTopbar.DEFAULT_COMPANY, ...(options.company ?? {}) };
    this.user = {
      ...AppTopbar.DEFAULT_USER,
      ...(options.user ?? {}),
      initials: options.user?.initials ?? this._buildInitials(options.user?.name ?? AppTopbar.DEFAULT_USER.name),
    };
    this.notifications = { ...AppTopbar.DEFAULT_NOTIFICATIONS, ...(options.notifications ?? {}) };

    this.onNotificationsClick =
      typeof options.onNotificationsClick === 'function' ? options.onNotificationsClick : null;
    this.onUserClick = typeof options.onUserClick === 'function' ? options.onUserClick : null;
    this.onCompanyClick = typeof options.onCompanyClick === 'function' ? options.onCompanyClick : null;
    this.onMenuClick = typeof options.onMenuClick === 'function' ? options.onMenuClick : null;

    this._handleNotificationsClick = this._handleNotificationsClick.bind(this);
    this._handleUserClick = this._handleUserClick.bind(this);
    this._handleCompanyClick = this._handleCompanyClick.bind(this);
    this._handleMenuClick = this._handleMenuClick.bind(this);

    this.render();
  }

  update(options = {}) {
    if (options.company !== undefined) {
      this.company = { ...this.company, ...options.company };
    }
    if (options.user !== undefined) {
      this.user = {
        ...this.user,
        ...options.user,
        initials: options.user.initials ?? this._buildInitials(options.user.name ?? this.user.name),
      };
    }
    if (options.notifications !== undefined) {
      this.notifications = { ...this.notifications, ...options.notifications };
    }
    if (options.onNotificationsClick !== undefined) {
      this.onNotificationsClick =
        typeof options.onNotificationsClick === 'function' ? options.onNotificationsClick : null;
    }
    if (options.onUserClick !== undefined) {
      this.onUserClick = typeof options.onUserClick === 'function' ? options.onUserClick : null;
    }
    if (options.onCompanyClick !== undefined) {
      this.onCompanyClick = typeof options.onCompanyClick === 'function' ? options.onCompanyClick : null;
    }
    if (options.onMenuClick !== undefined) {
      this.onMenuClick = typeof options.onMenuClick === 'function' ? options.onMenuClick : null;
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

  _buildInitials(name) {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
  }

  _renderNotificationsBadge() {
    const count = Number(this.notifications.count ?? 0);
    if (!count) return '';

    const displayCount = count > 99 ? '99+' : String(count);
    return `<span class="app-topbar__notification-badge">${this._escapeHtml(displayCount)}</span>`;
  }

  _handleNotificationsClick() {
    this.onNotificationsClick?.();
  }

  _handleUserClick() {
    this.onUserClick?.();
  }

  _handleCompanyClick() {
    this.onCompanyClick?.();
  }

  _handleMenuClick() {
    this.onMenuClick?.();
  }

  render() {
    const notificationLabel =
      Number(this.notifications.count ?? 0) > 0
        ? `${this.notifications.count} notificações não lidas`
        : 'Notificações';

    this.container.innerHTML = `
      <header class="app-topbar" aria-label="Barra superior">
        <div class="app-topbar__start">
          <button type="button" class="app-topbar__menu" data-action="menu" aria-label="Abrir menu">
            <i class="fa-solid fa-bars" aria-hidden="true"></i>
          </button>
          <button type="button" class="app-topbar__company" data-action="company">
          <span class="app-topbar__company-icon" aria-hidden="true">
            <i class="fa-regular fa-building"></i>
          </span>
          <span class="app-topbar__company-text">
            <span class="app-topbar__company-label">${this._escapeHtml(this.company.label ?? 'Empresa')}</span>
            <span class="app-topbar__company-name">${this._escapeHtml(this.company.name)}</span>
          </span>
        </button>
        </div>

        <div class="app-topbar__actions">
          <button
            type="button"
            class="app-topbar__notifications${this.notifications.hasUnread ? ' app-topbar__notifications--unread' : ''}"
            data-action="notifications"
            aria-label="${this._escapeHtml(notificationLabel)}"
          >
            <i class="fa-regular fa-bell" aria-hidden="true"></i>
            ${this._renderNotificationsBadge()}
          </button>

          <button type="button" class="app-topbar__user" data-action="user" aria-label="Conta do usuário">
            <span class="app-topbar__avatar" aria-hidden="true">${this._escapeHtml(this.user.initials)}</span>
            <span class="app-topbar__user-text">
              <span class="app-topbar__user-name">${this._escapeHtml(this.user.name)}</span>
              <span class="app-topbar__user-role">${this._escapeHtml(this.user.role ?? '')}</span>
            </span>
            <i class="fa-solid fa-chevron-down app-topbar__user-chevron" aria-hidden="true"></i>
          </button>
        </div>
      </header>
    `;

    this.container.querySelector('[data-action="menu"]')?.addEventListener('click', this._handleMenuClick);
    this.container.querySelector('[data-action="company"]')?.addEventListener('click', this._handleCompanyClick);
    this.container
      .querySelector('[data-action="notifications"]')
      ?.addEventListener('click', this._handleNotificationsClick);
    this.container.querySelector('[data-action="user"]')?.addEventListener('click', this._handleUserClick);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AppTopbar;
}

if (typeof window !== 'undefined') {
  window.AppTopbar = AppTopbar;
}
