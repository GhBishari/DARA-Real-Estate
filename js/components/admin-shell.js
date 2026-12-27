/**
 * DARA Real Estate — Shared Admin Sidebar, Topbar & Workspace Notice Component
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function navItems() {
    return [
      { group: 'Overview', items: [
        { key: 'dashboard', label: 'Dashboard Overview', icon: 'layout-dashboard', href: 'dashboard.html' }
      ]},
      { group: 'Portfolio', items: [
        { key: 'properties', label: 'Properties Management', icon: 'building-2', href: 'properties.html' },
        { key: 'add-property', label: 'Add Property', icon: 'plus-square', href: 'add-property.html' },
        { key: 'edit-property', label: 'Edit Property', icon: 'file-edit', href: 'edit-property.html' },
        { key: 'categories', label: 'Categories', icon: 'layers', href: 'categories.html' }
      ]},
      { group: 'Client Operations', items: [
        { key: 'requests', label: 'Ownership Requests', icon: 'file-check-2', href: 'requests.html' },
        { key: 'customers', label: 'Customers', icon: 'users', href: 'customers.html' },
        { key: 'messages', label: 'Messages', icon: 'mail', href: 'messages.html' }
      ]},
      { group: 'Workspace', items: [
        { key: 'settings', label: 'Settings', icon: 'sliders-horizontal', href: 'settings.html' }
      ]}
    ];
  }

  DARA.adminShell = {
    statusBadgeClass: function (status) {
      var map = {
        Published: 'badge--success',
        Active: 'badge--success',
        Approved: 'badge--success',
        Read: 'badge--ivory',
        Draft: 'badge--warning',
        Hidden: 'badge--warning',
        'Under Review': 'badge--warning',
        New: 'badge--info',
        Unread: 'badge--info',
        'VIP Client': 'badge--gold',
        'VIP Preview': 'badge--gold',
        Registered: 'badge--ivory',
        Rejected: 'badge--danger'
      };
      return map[status] || 'badge--ivory';
    }
  };

  function renderAdminShell() {
    var shell = document.getElementById('admin-app');
    if (!shell) return;

    var activeKey = document.body.getAttribute('data-admin-page') || 'dashboard';
    var pageTitle = document.body.getAttribute('data-admin-title') || 'Dashboard Overview';
    var demoOperator = DARA.storage.get(DARA.config.storageKeys.adminSessionLabel, {
      operatorEmail: 'Advisor'
    });

    var navHtml = navItems().map(function (section) {
      var links = section.items.map(function (item) {
        var activeCls = item.key === activeKey ? ' is-active' : '';
        var currentAttr = item.key === activeKey ? ' aria-current="page"' : '';
        return (
          '<a class="admin-nav-link' + activeCls + '" href="' + item.href + '"' + currentAttr + '>' +
            '<i data-lucide="' + item.icon + '" aria-hidden="true"></i>' +
            '<span>' + item.label + '</span>' +
          '</a>'
        );
      }).join('');
      return '<div class="admin-nav-group-label">' + section.group + '</div>' + links;
    }).join('');

    var sidebar = document.createElement('aside');
    sidebar.className = 'admin-sidebar';
    sidebar.id = 'admin-sidebar';
    sidebar.setAttribute('aria-label', 'Admin Navigation');
    sidebar.innerHTML =
      '<div class="admin-sidebar__header">' +
        '<a href="dashboard.html" class="admin-sidebar__brand">' +
          '<span style="color:var(--color-white);">' + DARA.getBrandMarkSvg() + '</span>' +
          '<span>' +
            '<div class="admin-sidebar__brand-name">DARA</div>' +
            '<div class="admin-sidebar__brand-tag">Private Office</div>' +
          '</span>' +
        '</a>' +
        '<button type="button" class="admin-sidebar__close" id="admin-sidebar-close" aria-label="Close sidebar">' +
          '<i data-lucide="x" aria-hidden="true"></i>' +
        '</button>' +
      '</div>' +
      '<nav class="admin-sidebar__nav">' + navHtml + '</nav>' +
      '<div class="admin-sidebar__footer">' +
        '<a href="../index.html" class="admin-nav-link">' +
          '<i data-lucide="external-link" aria-hidden="true"></i>' +
          '<span>View Public Website</span>' +
        '</a>' +
        '<a href="index.html" class="admin-nav-link" id="admin-demo-exit">' +
          '<i data-lucide="log-out" aria-hidden="true"></i>' +
          '<span>Return to Sign In</span>' +
        '</a>' +
      '</div>';

    var backdrop = document.createElement('div');
    backdrop.className = 'admin-sidebar-backdrop';
    backdrop.id = 'admin-sidebar-backdrop';

    var topbarHost = document.getElementById('admin-topbar');
    if (topbarHost) {
      topbarHost.className = 'admin-topbar';
      topbarHost.innerHTML =
        '<div class="admin-topbar__left">' +
          '<button type="button" class="admin-menu-btn" id="admin-menu-toggle" aria-label="Open admin menu" aria-expanded="false" aria-controls="admin-sidebar">' +
            '<i data-lucide="menu" aria-hidden="true"></i>' +
          '</button>' +
          '<div>' +
            '<h1 class="admin-topbar__title">' + DARA.escapeHtml(pageTitle) + '</h1>' +
          '</div>' +
        '</div>' +
        '<div class="admin-topbar__right">' +
          '<span class="badge badge--gold" title="Local browser workspace session">' +
            'Workspace · ' + DARA.escapeHtml(demoOperator.operatorEmail || 'Advisor') +
          '</span>' +
          '<a href="add-property.html" class="btn btn--primary btn--sm">' +
            '<i data-lucide="plus" aria-hidden="true"></i>' +
            '<span>Add Property</span>' +
          '</a>' +
        '</div>';
    }

    var bannerHost = document.getElementById('admin-demo-banner');
    if (bannerHost) {
      bannerHost.innerHTML =
        '<div class="demo-notice">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div>' +
            '<strong>Local Browser Workspace:</strong> Portfolio listings, ownership requests, and preferences are managed in your browser&#39;s local storage. ' +
            'Remote server authentication and external database synchronization are not connected in this standalone edition.' +
          '</div>' +
        '</div>';
    }

    shell.insertBefore(backdrop, shell.firstChild);
    shell.insertBefore(sidebar, shell.firstChild);

    var toggleBtn = document.getElementById('admin-menu-toggle');
    var closeBtn = document.getElementById('admin-sidebar-close');

    function setSidebar(open) {
      sidebar.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (toggleBtn) toggleBtn.addEventListener('click', function () { setSidebar(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setSidebar(false); });
    backdrop.addEventListener('click', function () { setSidebar(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        setSidebar(false);
      }
    });

    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', renderAdminShell);
})(window);
