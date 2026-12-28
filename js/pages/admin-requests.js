/**
 * DARA Real Estate — Admin Ownership Requests Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var requests = [];
  var STATUSES = ['New', 'Under Review', 'Approved', 'Rejected'];
  var loadErrorKey = null;
  var feedbackErrorKey = null;
  var isLoading = false;

  function isFirebaseMode() {
    return Boolean(DARA.config && DARA.config.firebase && DARA.config.firebase.enabled === true);
  }

  function mapRequestErrorKey(err, fallbackKey) {
    var code = err && err.code ? String(err.code) : '';
    if (code === 'permission-denied' || code === 'auth/unauthorized-admin') return 'req.errPermissionDenied';
    if (code === 'unavailable' || code === 'firebase-unavailable' || code === 'auth/network-request-failed') return 'req.errUnavailable';
    if (code === 'firebase-timeout') return 'req.errTimeout';
    if (code === 'not-found') return 'req.errNotFound';
    return fallbackKey;
  }

  function renderFeedback() {
    var host = document.getElementById('requests-feedback');
    if (!host) return;
    if (!feedbackErrorKey) {
      host.innerHTML = '';
      return;
    }

    var t = DARA.i18n.t.bind(DARA.i18n);
    var retryHtml = loadErrorKey
      ? '<button type="button" class="btn btn--outline btn--sm" id="requests-retry-btn">' + DARA.escapeHtml(t('req.retryBtn')) + '</button>'
      : '';

    host.innerHTML =
      '<div class="alert alert--error" role="alert">' +
        '<div style="display:flex;align-items:flex-start;gap:0.65rem;">' +
          '<i data-lucide="alert-circle" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
          '<span>' + DARA.escapeHtml(t(feedbackErrorKey)) + '</span>' +
        '</div>' +
        retryHtml +
      '</div>';

    var retryBtn = document.getElementById('requests-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', loadAndRender);
    }

    DARA.refreshIcons();
  }

  function renderTable() {
    var tbody = document.getElementById('requests-tbody');
    var countEl = document.getElementById('requests-count');
    if (!tbody) return;

    var t = DARA.i18n.t.bind(DARA.i18n);

    if (isLoading) {
      if (countEl) countEl.textContent = t('req.loading');
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('req.loading')) + '</td></tr>';
      return;
    }

    if (loadErrorKey) {
      if (countEl) countEl.textContent = t('req.loadFailedCount');
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-danger);">' + DARA.escapeHtml(t(loadErrorKey)) + '</td></tr>';
      return;
    }

    var q = (document.getElementById('requests-search').value || '').trim().toLowerCase();
    var statusFilter = document.getElementById('requests-status-filter').value;

    var filtered = requests.filter(function (req) {
      if (statusFilter && req.status !== statusFilter) return false;
      if (q) {
        var loc = DARA.i18n.localizeRequest(req);
        var hay = [
          req.customerName, req.customerEmail, req.propertyTitle, req.reference,
          loc.customerName, loc.propertyTitle
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = t('req.count', { shown: filtered.length, total: requests.length });
    }

    if (!filtered.length) {
      var emptyKey = (!requests.length && isFirebaseMode()) ? 'req.firebaseEmpty' : 'req.empty';
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t(emptyKey)) + '</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (req) {
      var locReq = DARA.i18n.localizeRequest(req);
      var optionsHtml = STATUSES.map(function (st) {
        return '<option value="' + st + '"' + (req.status === st ? ' selected' : '') + '>' + DARA.escapeHtml(DARA.i18n.translateStatus(st)) + '</option>';
      }).join('');

      return (
        '<tr>' +
          '<td><strong class="bidi-ltr">' + DARA.escapeHtml(req.reference) + '</strong></td>' +
          '<td>' +
            '<div><strong>' + DARA.escapeHtml(locReq.customerName) + '</strong></div>' +
            '<div class="bidi-ltr" style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(req.customerEmail) + '</div>' +
          '</td>' +
          '<td>' + DARA.escapeHtml(locReq.propertyTitle) + '</td>' +
          '<td><span class="bidi-ltr">' + DARA.escapeHtml(req.submittedAt) + '</span></td>' +
          '<td>' +
            '<span class="badge ' + DARA.adminShell.statusBadgeClass(req.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(req.status)) + '</span>' +
          '</td>' +
          '<td>' +
            '<div style="display:flex;align-items:center;gap:0.5rem;">' +
              '<select class="form-control" style="padding:0.4rem 0.6rem;font-size:var(--text-xs);width:auto;" aria-label="' + DARA.escapeHtml(t('req.thActions') + ' ' + req.reference) + '" data-status-select="' + DARA.escapeHtml(req.id) + '" data-prev-status="' + DARA.escapeHtml(req.status) + '">' +
                optionsHtml +
              '</select>' +
              '<button type="button" class="icon-action-btn" data-view-req="' + DARA.escapeHtml(req.id) + '" title="' + DARA.escapeHtml(t('req.inspectTitle')) + '" aria-label="' + DARA.escapeHtml(t('req.inspectTitle') + ' ' + req.reference) + '">' +
                '<i data-lucide="file-text" aria-hidden="true"></i>' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DARA.refreshIcons();
  }

  function loadAndRender() {
    isLoading = true;
    loadErrorKey = null;
    feedbackErrorKey = null;
    renderFeedback();
    renderTable();

    DARA.services.requests.list().then(function (items) {
      isLoading = false;
      requests = items || [];
      loadErrorKey = null;
      feedbackErrorKey = null;
      renderFeedback();
      renderTable();
    }).catch(function (err) {
      isLoading = false;
      requests = [];
      loadErrorKey = mapRequestErrorKey(err, 'req.errLoadGeneric');
      feedbackErrorKey = loadErrorKey;
      renderFeedback();
      renderTable();
    });
  }

  function bindHandlers() {
    document.getElementById('requests-search').addEventListener('input', renderTable);
    document.getElementById('requests-status-filter').addEventListener('change', renderTable);

    var tbody = document.getElementById('requests-tbody');
    tbody.addEventListener('change', function (e) {
      var select = e.target.closest('[data-status-select]');
      if (!select) return;

      var id = select.getAttribute('data-status-select');
      var targetReq = requests.find(function (r) { return r.id === id; });
      var prevStatus = (targetReq && targetReq.status) || select.getAttribute('data-prev-status') || 'New';
      var nextStatus = select.value;

      select.disabled = true;
      feedbackErrorKey = null;
      renderFeedback();

      DARA.services.requests.updateStatus(id, nextStatus).then(function (updated) {
        if (!updated) {
          select.value = prevStatus;
          select.disabled = false;
          return;
        }
        var ref = updated.reference || (targetReq && targetReq.reference) || id;
        DARA.ui.toast(DARA.i18n.t('req.toastStatus', {
          ref: ref,
          status: DARA.i18n.translateStatus(nextStatus)
        }), 'success');
        loadAndRender();
      }).catch(function (err) {
        select.value = prevStatus;
        select.disabled = false;
        feedbackErrorKey = mapRequestErrorKey(err, 'req.errUpdateGeneric');
        renderFeedback();
        DARA.ui.toast(DARA.i18n.t(feedbackErrorKey), 'error');
      });
    });

    tbody.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('[data-view-req]');
      if (!viewBtn) return;
      var id = viewBtn.getAttribute('data-view-req');
      var req = requests.find(function (r) { return r.id === id; });
      if (!req) return;

      var t = DARA.i18n.t.bind(DARA.i18n);
      var locReq = DARA.i18n.localizeRequest(req);

      DARA.ui.openModal({
        eyebrow: req.reference,
        title: t('req.modalTitle'),
        contentHtml:
          '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblCustomer')) + '</strong> ' + DARA.escapeHtml(locReq.customerName) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblEmail')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(req.customerEmail) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblPhone')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(req.customerPhone || t('req.notProvided')) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblProp')) + '</strong> ' + DARA.escapeHtml(locReq.propertyTitle) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblMethod')) + '</strong> ' + DARA.escapeHtml(locReq.financingType || t('modal.finStandard')) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblSubmitted')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(req.submittedAt) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblStatus')) + '</strong> <span class="badge ' + DARA.adminShell.statusBadgeClass(req.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(req.status)) + '</span></div>' +
            '<div style="padding:0.9rem;background:var(--color-ivory-light);border:var(--border-hairline);">' +
              '<div style="font-size:var(--text-xs);text-transform:uppercase;color:var(--color-charcoal-muted);margin-bottom:0.35rem;">' + DARA.escapeHtml(t('req.lblNotes')) + '</div>' +
              DARA.escapeHtml(locReq.notes || t('req.noNotes')) +
            '</div>' +
          '</div>'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(function () {
      bindHandlers();
      loadAndRender();
      global.addEventListener('dara:lang-changed', function () {
        renderFeedback();
        renderTable();
      });
    });
  });
})(window);
