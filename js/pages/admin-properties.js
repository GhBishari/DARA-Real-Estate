/**
 * DARA Real Estate — Admin Properties Management Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var properties = [];

  function renderTable() {
    var tbody = document.getElementById('admin-properties-tbody');
    var countEl = document.getElementById('admin-properties-count');
    if (!tbody) return;

    var q = (document.getElementById('admin-prop-search').value || '').trim().toLowerCase();
    var type = document.getElementById('admin-prop-type').value;
    var status = document.getElementById('admin-prop-status').value;

    var filtered = properties.filter(function (p) {
      if (type && p.type !== type) return false;
      if (status && p.status !== status) return false;
      if (q) {
        var hay = [p.title, p.location, p.city, p.referenceNumber, p.type].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = filtered.length + ' of ' + properties.length + ' listings';
    }

    if (!filtered.length) {
      tbody.innerHTML =
        '<tr>' +
          '<td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' +
            'No listings match the current filter criteria.' +
          '</td>' +
        '</tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (p) {
      var isPub = p.status === 'Published';
      return (
        '<tr>' +
          '<td>' +
            '<div class="table-property-cell">' +
              '<img class="table-property-thumb" src="' + DARA.escapeHtml(p.mainImage) + '" alt="" data-fallback-type="' + DARA.escapeHtml(p.type) + '">' +
              '<div>' +
                '<div style="font-weight:600;">' + DARA.escapeHtml(p.title) + '</div>' +
                '<div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(p.referenceNumber) + ' &middot; ' + DARA.escapeHtml(p.location) + '</div>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td>' + DARA.escapeHtml(p.type) + '</td>' +
          '<td><strong>' + DARA.escapeHtml(DARA.formatCurrency(p.price)) + '</strong></td>' +
          '<td>' + DARA.escapeHtml(DARA.formatArea(p.area)) + '</td>' +
          '<td>' +
            '<button type="button" class="badge ' + DARA.adminShell.statusBadgeClass(p.status) + '" data-toggle-status="' + DARA.escapeHtml(p.id) + '" title="Toggle Published / Draft status">' +
              DARA.escapeHtml(p.status) +
            '</button>' +
          '</td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<a class="icon-action-btn" href="../pages/property-details.html?id=' + encodeURIComponent(p.id) + '" title="View Public Details" aria-label="View ' + DARA.escapeHtml(p.title) + '">' +
                '<i data-lucide="eye" aria-hidden="true"></i>' +
              '</a>' +
              '<a class="icon-action-btn" href="edit-property.html?id=' + encodeURIComponent(p.id) + '" title="Edit Property" aria-label="Edit ' + DARA.escapeHtml(p.title) + '">' +
                '<i data-lucide="pencil" aria-hidden="true"></i>' +
              '</a>' +
              '<button type="button" class="icon-action-btn" data-toggle-status="' + DARA.escapeHtml(p.id) + '" title="' + (isPub ? 'Unpublish (Draft)' : 'Publish Listing') + '" aria-label="Toggle publish status for ' + DARA.escapeHtml(p.title) + '">' +
                '<i data-lucide="' + (isPub ? 'eye-off' : 'check-circle-2') + '" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn icon-action-btn--danger" data-delete-prop="' + DARA.escapeHtml(p.id) + '" title="Delete Listing" aria-label="Delete ' + DARA.escapeHtml(p.title) + '">' +
                '<i data-lucide="trash-2" aria-hidden="true"></i>' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DARA.refreshIcons();
  }

  function loadAndRender() {
    DARA.services.properties.listAll().then(function (items) {
      properties = items;
      renderTable();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadAndRender();

    ['admin-prop-search', 'admin-prop-type', 'admin-prop-status'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', renderTable);
      }
    });

    var tbody = document.getElementById('admin-properties-tbody');
    if (tbody) {
      tbody.addEventListener('click', function (e) {
        var toggleBtn = e.target.closest('[data-toggle-status]');
        if (toggleBtn) {
          var id = toggleBtn.getAttribute('data-toggle-status');
          DARA.services.properties.toggleStatus(id).then(function (updated) {
            if (updated) {
              DARA.ui.toast('Listing status updated to ' + updated.status + '.', 'success');
              loadAndRender();
            }
          });
          return;
        }

        var delBtn = e.target.closest('[data-delete-prop]');
        if (delBtn) {
          var delId = delBtn.getAttribute('data-delete-prop');
          var target = properties.find(function (p) { return p.id === delId; });
          DARA.ui.confirm({
            eyebrow: 'Confirm Deletion',
            title: 'Remove Property Listing?',
            message: 'Remove "' + (target ? target.title : delId) + '" from your local browser portfolio? You can restore default catalog records anytime in Settings.',
            confirmLabel: 'Delete Listing',
            danger: true
          }).then(function (confirmed) {
            if (!confirmed) return;
            DARA.services.properties.remove(delId).then(function () {
              DARA.ui.toast('Property removed from local portfolio.', 'info');
              loadAndRender();
            });
          });
        }
      });
    }
  });
})(window);
