/**
 * DARA Real Estate — Shared Admin Sidebar, Topbar, Auth Gate & Session Guard
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var LOCAL_SIGNED_OUT_KEY = 'dara_re_v1_demo_admin_signed_out';
  var escapeBound = false;
  var authObserverUnsub = null;
  var currentGateState = null; // null | { type: 'checking' | 'unavailable' | 'network-error' }
  var resolvedAuthInfo = null;
  var resolveGate;
  var authGatePromise = new Promise(function (resolve) {
    resolveGate = resolve;
  });

  function isFirebaseMode() {
    return Boolean(DARA.config && DARA.config.firebase && DARA.config.firebase.enabled === true);
  }

  function handleLocalSignOut(triggerEl) {
    if (triggerEl) {
      triggerEl.disabled = true;
      var span = triggerEl.querySelector('span');
      if (span) span.textContent = DARA.i18n.t('admin.signingOut');
    }
    document.documentElement.setAttribute('data-admin-auth', 'denied');
    resolvedAuthInfo = null;
    DARA.storage.remove(DARA.config.storageKeys.adminSessionLabel);
    DARA.storage.set(LOCAL_SIGNED_OUT_KEY, true);
    global.location.replace('index.html?reason=signed-out');
  }

  function settleGate(info) {
    if (!resolvedAuthInfo) {
      resolvedAuthInfo = info;
      resolveGate(info);
    }
  }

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

  function removeAuthGate() {
    currentGateState = null;
    var existing = document.getElementById('admin-auth-gate');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function renderAuthGate(type) {
    currentGateState = { type: type };
    var t = DARA.i18n.t.bind(DARA.i18n);
    var host = document.getElementById('admin-auth-gate');
    if (!host) {
      host = document.createElement('div');
      host.id = 'admin-auth-gate';
      host.className = 'admin-auth-gate';
      document.body.appendChild(host);
    }

    var isChecking = type === 'checking';
    var eyebrowKey = isChecking ? 'auth.checkingEyebrow' : 'auth.deniedEyebrow';
    var titleKey = isChecking
      ? 'auth.checkingTitle'
      : (type === 'network-error' ? 'auth.networkTitle' : 'auth.unavailableTitle');
    var descKey = isChecking
      ? 'auth.checkingDesc'
      : (type === 'network-error' ? 'auth.networkDesc' : 'auth.unavailableDesc');

    var actionsHtml = isChecking
      ? ''
      : (
        '<div class="admin-auth-gate__actions">' +
          '<button type="button" class="btn btn--primary btn--sm" id="gate-retry-btn">' + DARA.escapeHtml(t('auth.retryBtn')) + '</button>' +
          '<a href="index.html" class="btn btn--outline btn--sm">' + DARA.escapeHtml(t('auth.goLoginBtn')) + '</a>' +
          '<a href="../index.html" class="btn btn--outline btn--sm">' + DARA.escapeHtml(t('auth.goPublicBtn')) + '</a>' +
        '</div>'
      );

    host.innerHTML =
      '<div class="admin-auth-gate__card" role="' + (isChecking ? 'status' : 'alert') + '">' +
        '<div class="admin-auth-gate__top">' +
          '<div style="display:flex;align-items:center;gap:0.65rem;">' +
            DARA.getBrandMarkSvg() +
            '<span class="eyebrow" style="margin:0;">' + DARA.escapeHtml(t(eyebrowKey)) + '</span>' +
          '</div>' +
          DARA.i18n.renderSwitcherHtml(true) +
        '</div>' +
        '<h1 class="admin-auth-gate__title">' + DARA.escapeHtml(t(titleKey)) + '</h1>' +
        '<p class="admin-auth-gate__desc">' + DARA.escapeHtml(t(descKey)) + '</p>' +
        actionsHtml +
      '</div>';

    var retryBtn = document.getElementById('gate-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        if (DARA.firebaseAuth && DARA.firebase && DARA.firebase.isReady()) {
          verifyFirebaseSession();
        } else {
          global.location.reload();
        }
      });
    }

    DARA.refreshIcons();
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
    },

    whenAuthorized: function (callback) {
      return authGatePromise.then(function (info) {
        if (info && info.authorized && typeof callback === 'function') {
          callback(info);
        }
        return info;
      });
    },

    getSessionInfo: function () {
      return resolvedAuthInfo;
    }
  };

  function handleFirebaseSignOut(triggerEl) {
    if (triggerEl) {
      triggerEl.disabled = true;
      var span = triggerEl.querySelector('span');
      if (span) span.textContent = DARA.i18n.t('admin.signingOut');
    }

    if (typeof authObserverUnsub === 'function') {
      authObserverUnsub();
      authObserverUnsub = null;
    }

    document.documentElement.setAttribute('data-admin-auth', 'denied');

    var signOutPromise = (DARA.firebaseAuth && typeof DARA.firebaseAuth.signOut === 'function')
      ? DARA.firebaseAuth.signOut()
      : Promise.resolve();

    signOutPromise.catch(function (err) {
      console.error('[DARA Auth] Sign out error:', err);
      DARA.ui.toast(DARA.i18n.t('auth.signOutError'), 'error');
    }).finally(function () {
      global.location.replace('index.html?reason=signed-out');
    });
  }

  function renderAdminShell() {
    if (!resolvedAuthInfo || !resolvedAuthInfo.authorized) {
      return;
    }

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

    var firebaseActive = resolvedAuthInfo.mode === 'firebase';
    var opName = '';
    if (firebaseActive) {
      opName = resolvedAuthInfo.email || t('brand.officeSub');
    } else {
      var demoOperator = DARA.storage.get(DARA.config.storageKeys.adminSessionLabel, {
        operatorEmail: 'Advisor'
      });
      opName = (demoOperator.operatorEmail === 'Private Office' || demoOperator.operatorEmail === 'Advisor')
        ? t('brand.officeSub')
        : demoOperator.operatorEmail;
    }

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

    var footerExitHtml = (
      '<button type="button" class="admin-nav-link" id="admin-demo-exit">' +
        '<i data-lucide="log-out" aria-hidden="true"></i>' +
        '<span>' + DARA.escapeHtml(t(firebaseActive ? 'admin.signOut' : 'admin.returnSignIn')) + '</span>' +
      '</button>'
    );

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
        footerExitHtml +
      '</div>';

    var backdrop = document.createElement('div');
    backdrop.className = 'admin-sidebar-backdrop' + (wasOpen ? ' is-open' : '');
    backdrop.id = 'admin-sidebar-backdrop';

    var badgeText = firebaseActive
      ? opName
      : t('admin.workspaceBadge', { name: opName });
    var badgeTitle = firebaseActive
      ? t('admin.verifiedAdminBadgeTitle')
      : t('admin.workspaceBadgeTitle');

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
          '<span class="badge badge--gold admin-auth-email-badge' + (firebaseActive ? ' bidi-ltr' : '') + '" title="' + DARA.escapeHtml(badgeTitle) + '">' +
            DARA.escapeHtml(badgeText) +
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
          '<div>' + t(firebaseActive ? 'admin.firebaseBanner' : 'admin.banner') + '</div>' +
        '</div>';
    }

    shell.insertBefore(backdrop, shell.firstChild);
    shell.insertBefore(sidebar, shell.firstChild);

    var toggleBtn = document.getElementById('admin-menu-toggle');
    var closeBtn = document.getElementById('admin-sidebar-close');
    var exitBtn = document.getElementById('admin-demo-exit');

    function setSidebar(open) {
      sidebar.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (toggleBtn) toggleBtn.addEventListener('click', function () { setSidebar(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setSidebar(false); });
    backdrop.addEventListener('click', function () { setSidebar(false); });

    if (exitBtn) {
      exitBtn.addEventListener('click', function () {
        if (firebaseActive) {
          handleFirebaseSignOut(exitBtn);
        } else {
          handleLocalSignOut(exitBtn);
        }
      });
    }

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

  function verifyFirebaseSession() {
    document.documentElement.setAttribute('data-admin-auth', 'checking');
    renderAuthGate('checking');

    if (!DARA.firebase || !DARA.firebase.isReady() || !DARA.firebaseAuth) {
      document.documentElement.setAttribute('data-admin-auth', 'denied');
      renderAuthGate('unavailable');
      settleGate({ mode: 'firebase', authorized: false, reason: 'unavailable' });
      return;
    }

    DARA.firebaseAuth.requireAdmin(true).then(function (result) {
      if (result && result.ok && result.isAdmin) {
        removeAuthGate();
        document.documentElement.setAttribute('data-admin-auth', 'authorized');

        if (!authObserverUnsub) {
          authObserverUnsub = DARA.firebaseAuth.onAuthChange(function (nextUser) {
            if (!nextUser) {
              document.documentElement.setAttribute('data-admin-auth', 'denied');
              global.location.replace('index.html?reason=signed-out');
              return;
            }
            DARA.firebaseAuth.verifyAdminClaim(nextUser, false).then(function (recheck) {
              if (!recheck || !recheck.ok) {
                document.documentElement.setAttribute('data-admin-auth', 'denied');
                global.location.replace('index.html?reason=unauthorized');
              }
            });
          });
        }

        settleGate({
          mode: 'firebase',
          authorized: true,
          email: result.email || (result.user && result.user.email) || '',
          uid: result.uid,
          user: result.user,
          claims: result.claims
        });
        renderAdminShell();
        return;
      }

      document.documentElement.setAttribute('data-admin-auth', 'denied');

      if (result && result.reason === 'unauthenticated') {
        global.location.replace('index.html');
        settleGate({ mode: 'firebase', authorized: false, reason: 'unauthenticated' });
        return;
      }

      if (result && result.reason === 'not-admin') {
        global.location.replace('index.html?reason=unauthorized');
        settleGate({ mode: 'firebase', authorized: false, reason: 'not-admin' });
        return;
      }

      renderAuthGate((result && result.reason === 'network-error') ? 'network-error' : 'unavailable');
      settleGate({
        mode: 'firebase',
        authorized: false,
        reason: (result && result.reason) || 'unavailable'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!isFirebaseMode()) {
      if (DARA.storage.get(LOCAL_SIGNED_OUT_KEY, false)) {
        document.documentElement.setAttribute('data-admin-auth', 'denied');
        global.location.replace('index.html?reason=signed-out');
        settleGate({ mode: 'local', authorized: false, reason: 'signed-out' });
        return;
      }
      removeAuthGate();
      document.documentElement.setAttribute('data-admin-auth', 'authorized');
      settleGate({ mode: 'local', authorized: true, email: null });
      renderAdminShell();
      return;
    }

    verifyFirebaseSession();
  });

  // Ensure bfcache snapshots never expose previously rendered admin content on Back button
  global.addEventListener('pagehide', function () {
    if (document.getElementById('admin-app')) {
      document.documentElement.setAttribute('data-admin-auth', 'checking');
    }
  });

  global.addEventListener('pageshow', function (e) {
    if (!document.getElementById('admin-app')) return;
    if (e.persisted) {
      document.documentElement.setAttribute('data-admin-auth', 'checking');
      renderAuthGate('checking');
      global.location.reload();
      return;
    }
    if (isFirebaseMode() && resolvedAuthInfo && resolvedAuthInfo.authorized) {
      document.documentElement.setAttribute('data-admin-auth', 'authorized');
    }
  });

  global.addEventListener('dara:lang-changed', function () {
    if (resolvedAuthInfo && resolvedAuthInfo.authorized) {
      renderAdminShell();
    } else if (currentGateState) {
      renderAuthGate(currentGateState.type);
    }
  });
})(window);
