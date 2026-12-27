/**
 * DARA Real Estate — Admin Ownership Requests Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var requests = [];
  var STATUSES = ['New', 'Under Review', 'Approved', 'Rejected'];

  function renderTable() {
    var tbody = document.getElementById('requests-tbody');
    var countEl = document.getElementById('requests-count');
    if (!tbody) return;

    var t = DARA.i18n.t.bind(DARA.i18n);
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
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('req.empty')) + '</td></tr>';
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
              '<select class="form-control" style="padding:0.4rem 0.6rem;font-size:var(--text-xs);width:auto;" aria-label="' + DARA.escapeHtml(t('req.thActions') + ' ' + req.reference) + '" data-status-select="' + DARA.escapeHtml(req.id) + '">' +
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
    DARA.services.requests.list().then(function (items) {
      requests = items;
      renderTable();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadAndRender();

    document.getElementById('requests-search').addEventListener('input', renderTable);
    document.getElementById('requests-status-filter').addEventListener('change', renderTable);

    var tbody = document.getElementById('requests-tbody');
    tbody.addEventListener('change', function (e) {
      var select = e.target.closest('[data-status-select]');
      if (!select) return;
      var id = select.getAttribute('data-status-select');
      var nextStatus = select.value;
      DARA.services.requests.updateStatus(id, nextStatus).then(function (updated) {
        if (updated) {
          DARA.ui.toast(DARA.i18n.t('req.toastStatus', {
            ref: updated.reference,
            status: DARA.i18n.translateStatus(nextStatus)
          }), 'success');
          loadAndRender();
        }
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
  });

  global.addEventListener('dara:lang-changed', renderTable);
})(window);
