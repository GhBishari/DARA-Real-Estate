/**
 * DARA Real Estate — Shared Admin Sidebar, Topbar & Workspace Notice Component
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var escapeBound = false;

  function navItems() {
    var t = DARA.i18n.t.bind(DARA.i18n);
    return [
      { group: t('admin.groupOverview'), items: [
        { key: 'dashboard', label: t('admin.navDashboard'), icon: 'layout-dashboard', href: 'dashboard.html' }
      ]},
      { group: t('admin.groupPortfolio'), items: [
        { key: 'properties', label: t('admin.navProperties'), icon: 'building-2', href: 'properties.html' },
        { key: 'add-property', label: t('admin.navAddProperty'), icon: 'plus-square', href: 'add-property.html' },
        { key: 'edit-property', label: t('admin.navEditProperty'), icon: 'file-edit', href: 'edit-property.html' },
        { key: 'categories', label: t('admin.navCategories'), icon: 'layers', href: 'categories.html' }
      ]},
      { group: t('admin.groupClientOps'), items: [
        { key: 'requests', label: t('admin.navRequests'), icon: 'file-check-2', href: 'requests.html' },
        { key: 'customers', label: t('admin.navCustomers'), icon: 'users', href: 'customers.html' },
        { key: 'messages', label: t('admin.navMessages'), icon: 'mail', href: 'messages.html' }
      ]},
      { group: t('admin.groupWorkspace'), items: [
        { key: 'settings', label: t('admin.navSettings'), icon: 'sliders-horizontal', href: 'settings.html' }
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

    var t = DARA.i18n.t.bind(DARA.i18n);
    var activeKey = document.body.getAttribute('data-admin-page') || 'dashboard';
    var titleMap = {
      dashboard: 'admin.navDashboard',
      properties: 'admin.navProperties',
      'add-property': 'admin.navAddProperty',
      'edit-property': 'admin.navEditProperty',
      categories: 'admin.navCategories',
      requests: 'admin.navRequests',
      customers: 'admin.navCustomers',
      messages: 'admin.navMessages',
      settings: 'admin.navSettings'
    };
    var pageTitle = t(titleMap[activeKey] || 'admin.navDashboard');

    var demoOperator = DARA.storage.get(DARA.config.storageKeys.adminSessionLabel, {
      operatorEmail: 'Advisor'
    });
    var opName = (demoOperator.operatorEmail === 'Private Office' || demoOperator.operatorEmail === 'Advisor')
      ? t('brand.officeSub')
      : demoOperator.operatorEmail;

    var navHtml = navItems().map(function (section) {
      var links = section.items.map(function (item) {
        var activeCls = item.key === activeKey ? ' is-active' : '';
        var currentAttr = item.key === activeKey ? ' aria-current="page"' : '';
        return (
          '<a class="admin-nav-link' + activeCls + '" href="' + item.href + '"' + currentAttr + '>' +
            '<i data-lucide="' + item.icon + '" aria-hidden="true"></i>' +
            '<span>' + DARA.escapeHtml(item.label) + '</span>' +
          '</a>'
        );
      }).join('');
      return '<div class="admin-nav-group-label">' + DARA.escapeHtml(section.group) + '</div>' + links;
    }).join('');

    var oldSidebar = document.getElementById('admin-sidebar');
    var oldBackdrop = document.getElementById('admin-sidebar-backdrop');
    var wasOpen = oldSidebar && oldSidebar.classList.contains('is-open');
    if (oldSidebar && oldSidebar.parentNode) oldSidebar.parentNode.removeChild(oldSidebar);
    if (oldBackdrop && oldBackdrop.parentNode) oldBackdrop.parentNode.removeChild(oldBackdrop);

    var sidebar = document.createElement('aside');
    sidebar.className = 'admin-sidebar' + (wasOpen ? ' is-open' : '');
    sidebar.id = 'admin-sidebar';
    sidebar.setAttribute('aria-label', 'Admin Navigation');
    sidebar.innerHTML =
      '<div class="admin-sidebar__header">' +
        '<a href="dashboard.html" class="admin-sidebar__brand">' +
          '<span style="color:var(--color-white);">' + DARA.getBrandMarkSvg() + '</span>' +
          '<span>' +
            '<div class="admin-sidebar__brand-name">' + DARA.escapeHtml(t('brand.name')) + '</div>' +
            '<div class="admin-sidebar__brand-tag">' + DARA.escapeHtml(t('brand.officeSub')) + '</div>' +
          '</span>' +
        '</a>' +
        '<button type="button" class="admin-sidebar__close" id="admin-sidebar-close" aria-label="' + DARA.escapeHtml(t('admin.closeSidebar')) + '">' +
          '<i data-lucide="x" aria-hidden="true"></i>' +
        '</button>' +
      '</div>' +
      '<nav class="admin-sidebar__nav">' + navHtml + '</nav>' +
      '<div class="admin-sidebar__footer">' +
        '<a href="../index.html" class="admin-nav-link">' +
          '<i data-lucide="external-link" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(t('admin.viewPublicSite')) + '</span>' +
        '</a>' +
        '<a href="index.html" class="admin-nav-link" id="admin-demo-exit">' +
          '<i data-lucide="log-out" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(t('admin.returnSignIn')) + '</span>' +
        '</a>' +
      '</div>';

    var backdrop = document.createElement('div');
    backdrop.className = 'admin-sidebar-backdrop' + (wasOpen ? ' is-open' : '');
    backdrop.id = 'admin-sidebar-backdrop';

    var topbarHost = document.getElementById('admin-topbar');
    if (topbarHost) {
      topbarHost.className = 'admin-topbar';
      topbarHost.innerHTML =
        '<div class="admin-topbar__left">' +
          '<button type="button" class="admin-menu-btn" id="admin-menu-toggle" aria-label="' + DARA.escapeHtml(t('admin.openMenu')) + '" aria-expanded="' + (wasOpen ? 'true' : 'false') + '" aria-controls="admin-sidebar">' +
            '<i data-lucide="menu" aria-hidden="true"></i>' +
          '</button>' +
          '<div>' +
            '<h1 class="admin-topbar__title">' + DARA.escapeHtml(pageTitle) + '</h1>' +
          '</div>' +
        '</div>' +
        '<div class="admin-topbar__right">' +
          DARA.i18n.renderSwitcherHtml(true) +
          '<span class="badge badge--gold" title="' + DARA.escapeHtml(t('admin.workspaceBadgeTitle')) + '">' +
            DARA.escapeHtml(t('admin.workspaceBadge', { name: opName })) +
          '</span>' +
          '<a href="add-property.html" class="btn btn--primary btn--sm">' +
            '<i data-lucide="plus" aria-hidden="true"></i>' +
            '<span>' + DARA.escapeHtml(t('admin.addPropBtn')) + '</span>' +
          '</a>' +
        '</div>';
    }

    var bannerHost = document.getElementById('admin-demo-banner');
    if (bannerHost) {
      bannerHost.innerHTML =
        '<div class="demo-notice">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div>' + t('admin.banner') + '</div>' +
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

    if (!escapeBound) {
      escapeBound = true;
      document.addEventListener('keydown', function (e) {
        var sb = document.getElementById('admin-sidebar');
        var bd = document.getElementById('admin-sidebar-backdrop');
        if (e.key === 'Escape' && sb && sb.classList.contains('is-open')) {
          sb.classList.remove('is-open');
          if (bd) bd.classList.remove('is-open');
        }
      });
    }

    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', renderAdminShell);
  global.addEventListener('dara:lang-changed', renderAdminShell);
})(window);
