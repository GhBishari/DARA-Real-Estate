/**
 * DARA Real Estate — Client Advisory Directory Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var customers = [];

  function render() {
    var tbody = document.getElementById('customers-tbody');
    var countEl = document.getElementById('customers-count');
    if (!tbody) return;

    var t = DARA.i18n.t.bind(DARA.i18n);
    var q = (document.getElementById('customers-search').value || '').trim().toLowerCase();
    var filtered = customers.filter(function (c) {
      if (!q) return true;
      var loc = DARA.i18n.localizeCustomer(c);
      var hay = [c.name, c.email, c.city, c.interest, c.status, loc.name, loc.city, loc.interest].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (countEl) countEl.textContent = t('cust.count', { shown: filtered.length, total: customers.length });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('cust.empty')) + '</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (c) {
      var loc = DARA.i18n.localizeCustomer(c);
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(loc.name) + '</strong><div class="bidi-ltr" style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(c.email) + '</div></td>' +
          '<td>' + DARA.escapeHtml(loc.city) + '</td>' +
          '<td>' + DARA.escapeHtml(loc.interest) + '</td>' +
          '<td>' + DARA.escapeHtml(c.requestsCount) + '</td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(c.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(c.status)) + '</span></td>' +
          '<td>' +
            '<button type="button" class="icon-action-btn" data-view-customer="' + DARA.escapeHtml(c.id) + '" title="' + DARA.escapeHtml(t('cust.viewTitle')) + '" aria-label="' + DARA.escapeHtml(t('cust.viewTitle') + ' ' + loc.name) + '">' +
              '<i data-lucide="user" aria-hidden="true"></i>' +
            '</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DARA.refreshIcons();
  }

  function initPage() {
    DARA.services.customers.list().then(function (items) {
      customers = items;
      render();
    });

    document.getElementById('customers-search').addEventListener('input', render);

    document.getElementById('customers-tbody').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-view-customer]');
      if (!btn) return;
      var id = btn.getAttribute('data-view-customer');
      var client = customers.find(function (c) { return c.id === id; });
      if (!client) return;

      var t = DARA.i18n.t.bind(DARA.i18n);
      var loc = DARA.i18n.localizeCustomer(client);

      DARA.ui.openModal({
        eyebrow: t('cust.modalEyebrow'),
        title: loc.name,
        contentHtml:
          '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblEmail')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(client.email) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblPhone')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(client.phone) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('cust.lblRegion')) + '</strong> ' + DARA.escapeHtml(loc.city) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('cust.lblInterest')) + '</strong> ' + DARA.escapeHtml(loc.interest) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('cust.lblReqCount')) + '</strong> ' + DARA.escapeHtml(client.requestsCount) + '</div>' +
            '<div><strong>' + DARA.escapeHtml(t('cust.lblSince')) + '</strong> <span class="bidi-ltr">' + DARA.escapeHtml(client.joinedAt) + '</span></div>' +
            '<div><strong>' + DARA.escapeHtml(t('req.lblStatus')) + '</strong> <span class="badge ' + DARA.adminShell.statusBadgeClass(client.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(client.status)) + '</span></div>' +
          '</div>'
      });
    });

    global.addEventListener('dara:lang-changed', render);
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(initPage);
  });
})(window);
