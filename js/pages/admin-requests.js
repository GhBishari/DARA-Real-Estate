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

    var q = (document.getElementById('requests-search').value || '').trim().toLowerCase();
    var statusFilter = document.getElementById('requests-status-filter').value;

    var filtered = requests.filter(function (req) {
      if (statusFilter && req.status !== statusFilter) return false;
      if (q) {
        var hay = [req.customerName, req.customerEmail, req.propertyTitle, req.reference].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = filtered.length + ' of ' + requests.length + ' requests';
    }

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">No ownership requests match the selected filters.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (req) {
      var optionsHtml = STATUSES.map(function (st) {
        return '<option value="' + st + '"' + (req.status === st ? ' selected' : '') + '>' + st + '</option>';
      }).join('');

      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(req.reference) + '</strong></td>' +
          '<td>' +
            '<div><strong>' + DARA.escapeHtml(req.customerName) + '</strong></div>' +
            '<div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(req.customerEmail) + '</div>' +
          '</td>' +
          '<td>' + DARA.escapeHtml(req.propertyTitle) + '</td>' +
          '<td>' + DARA.escapeHtml(req.submittedAt) + '</td>' +
          '<td>' +
            '<span class="badge ' + DARA.adminShell.statusBadgeClass(req.status) + '">' + DARA.escapeHtml(req.status) + '</span>' +
          '</td>' +
          '<td>' +
            '<div style="display:flex;align-items:center;gap:0.5rem;">' +
              '<select class="form-control" style="padding:0.4rem 0.6rem;font-size:var(--text-xs);width:auto;" aria-label="Update status for ' + DARA.escapeHtml(req.reference) + '" data-status-select="' + DARA.escapeHtml(req.id) + '">' +
                optionsHtml +
              '</select>' +
              '<button type="button" class="icon-action-btn" data-view-req="' + DARA.escapeHtml(req.id) + '" title="Inspect Request Details" aria-label="Inspect ' + DARA.escapeHtml(req.reference) + '">' +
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
          DARA.ui.toast('Ownership request ' + updated.reference + ' status set to ' + nextStatus + '.', 'success');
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

      DARA.ui.openModal({
        eyebrow: req.reference,
        title: 'Ownership Request Dossier',
        contentHtml:
          '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
            '<div><strong>Customer:</strong> ' + DARA.escapeHtml(req.customerName) + '</div>' +
            '<div><strong>Email:</strong> ' + DARA.escapeHtml(req.customerEmail) + '</div>' +
            '<div><strong>Telephone:</strong> ' + DARA.escapeHtml(req.customerPhone || 'Not provided') + '</div>' +
            '<div><strong>Property:</strong> ' + DARA.escapeHtml(req.propertyTitle) + '</div>' +
            '<div><strong>Acquisition Method:</strong> ' + DARA.escapeHtml(req.financingType || 'Standard') + '</div>' +
            '<div><strong>Submitted:</strong> ' + DARA.escapeHtml(req.submittedAt) + '</div>' +
            '<div><strong>Current Status:</strong> <span class="badge ' + DARA.adminShell.statusBadgeClass(req.status) + '">' + DARA.escapeHtml(req.status) + '</span></div>' +
            '<div style="padding:0.9rem;background:var(--color-ivory-light);border:var(--border-hairline);">' +
              '<div style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:0.1em;color:var(--color-charcoal-muted);margin-bottom:0.35rem;">Client Notes</div>' +
              DARA.escapeHtml(req.notes || 'No additional notes provided.') +
            '</div>' +
          '</div>'
      });
    });
  });
})(window);
