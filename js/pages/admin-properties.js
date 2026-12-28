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

    var t = DARA.i18n.t.bind(DARA.i18n);
    var q = (document.getElementById('admin-prop-search').value || '').trim().toLowerCase();
    var type = document.getElementById('admin-prop-type').value;
    var status = document.getElementById('admin-prop-status').value;

    var filtered = properties.filter(function (p) {
      if (type && p.type !== type) return false;
      if (status && p.status !== status) return false;
      if (q) {
        var ar = (DARA.arData && DARA.arData.properties && DARA.arData.properties[p.id]) || {};
        var hay = [
          p.title, p.location, p.city, p.referenceNumber, p.type,
          ar.title || '', ar.location || '', ar.city || '', DARA.i18n.translateType(p.type)
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = t('admProp.count', { shown: filtered.length, total: properties.length });
    }

    if (!filtered.length) {
      tbody.innerHTML =
        '<tr>' +
          '<td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' +
            DARA.escapeHtml(t('admProp.empty')) +
          '</td>' +
        '</tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (p) {
      var locProp = DARA.i18n.localizeProperty(p);
      var isPub = p.status === 'Published';
      var typeLabel = DARA.i18n.translateType(p.type);
      var statusLabel = DARA.i18n.translateStatus(p.status);
      return (
        '<tr>' +
          '<td>' +
            '<div class="table-property-cell">' +
              '<img class="table-property-thumb" src="' + DARA.escapeHtml(p.mainImage) + '" alt="" data-fallback-type="' + DARA.escapeHtml(p.type) + '">' +
              '<div>' +
                '<div style="font-weight:600;">' + DARA.escapeHtml(locProp.title) + '</div>' +
                '<div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);"><span class="bidi-ltr">' + DARA.escapeHtml(p.referenceNumber) + '</span> &middot; ' + DARA.escapeHtml(locProp.location) + '</div>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td>' + DARA.escapeHtml(typeLabel) + '</td>' +
          '<td><strong class="bidi-ltr">' + DARA.escapeHtml(DARA.formatCurrency(p.price)) + '</strong></td>' +
          '<td>' + DARA.escapeHtml(DARA.formatArea(p.area)) + '</td>' +
          '<td>' +
            '<button type="button" class="badge ' + DARA.adminShell.statusBadgeClass(p.status) + '" data-toggle-status="' + DARA.escapeHtml(p.id) + '" title="' + DARA.escapeHtml(t('admProp.toggleStatusHint')) + '">' +
              DARA.escapeHtml(statusLabel) +
            '</button>' +
          '</td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<a class="icon-action-btn" href="../pages/property-details.html?id=' + encodeURIComponent(p.id) + '" title="' + DARA.escapeHtml(t('admProp.viewTitle')) + '" aria-label="' + DARA.escapeHtml(t('admProp.viewTitle') + ' ' + locProp.title) + '">' +
                '<i data-lucide="eye" aria-hidden="true"></i>' +
              '</a>' +
              '<a class="icon-action-btn" href="edit-property.html?id=' + encodeURIComponent(p.id) + '" title="' + DARA.escapeHtml(t('admProp.editTitle')) + '" aria-label="' + DARA.escapeHtml(t('admProp.editTitle') + ' ' + locProp.title) + '">' +
                '<i data-lucide="pencil" aria-hidden="true"></i>' +
              '</a>' +
              '<button type="button" class="icon-action-btn" data-toggle-status="' + DARA.escapeHtml(p.id) + '" title="' + DARA.escapeHtml(t(isPub ? 'admProp.unpublishTitle' : 'admProp.publishTitle')) + '" aria-label="' + DARA.escapeHtml(t('admProp.toggleStatusHint')) + '">' +
                '<i data-lucide="' + (isPub ? 'eye-off' : 'check-circle-2') + '" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn icon-action-btn--danger" data-delete-prop="' + DARA.escapeHtml(p.id) + '" title="' + DARA.escapeHtml(t('admProp.deleteTitle')) + '" aria-label="' + DARA.escapeHtml(t('admProp.deleteTitle') + ' ' + locProp.title) + '">' +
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

  function initPage() {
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
        var t = DARA.i18n.t.bind(DARA.i18n);
        var toggleBtn = e.target.closest('[data-toggle-status]');
        if (toggleBtn) {
          var id = toggleBtn.getAttribute('data-toggle-status');
          DARA.services.properties.toggleStatus(id).then(function (updated) {
            if (updated) {
              DARA.ui.toast(t('admProp.toastStatus', { status: DARA.i18n.translateStatus(updated.status) }), 'success');
              loadAndRender();
            }
          });
          return;
        }

        var delBtn = e.target.closest('[data-delete-prop]');
        if (delBtn) {
          var delId = delBtn.getAttribute('data-delete-prop');
          var target = properties.find(function (p) { return p.id === delId; });
          var locTitle = target ? DARA.i18n.localizeProperty(target).title : delId;
          DARA.ui.confirm({
            eyebrow: t('admProp.delEyebrow'),
            title: t('admProp.delTitle'),
            message: t('admProp.delMsg', { title: locTitle }),
            confirmLabel: t('admProp.delBtn'),
            danger: true
          }).then(function (confirmed) {
            if (!confirmed) return;
            DARA.services.properties.remove(delId).then(function () {
              DARA.ui.toast(t('admProp.toastDeleted'), 'info');
              loadAndRender();
            });
          });
        }
      });
    }

    global.addEventListener('dara:lang-changed', renderTable);
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(initPage);
  });
})(window);
