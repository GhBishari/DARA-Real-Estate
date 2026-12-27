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

    var q = (document.getElementById('customers-search').value || '').trim().toLowerCase();
    var filtered = customers.filter(function (c) {
      if (!q) return true;
      var hay = [c.name, c.email, c.city, c.interest, c.status].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (countEl) countEl.textContent = filtered.length + ' of ' + customers.length + ' client profiles';

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">No client profiles match your search.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (c) {
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(c.name) + '</strong><div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(c.email) + '</div></td>' +
          '<td>' + DARA.escapeHtml(c.city) + '</td>' +
          '<td>' + DARA.escapeHtml(c.interest) + '</td>' +
          '<td>' + DARA.escapeHtml(c.requestsCount) + '</td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(c.status) + '">' + DARA.escapeHtml(c.status) + '</span></td>' +
          '<td>' +
            '<button type="button" class="icon-action-btn" data-view-customer="' + DARA.escapeHtml(c.id) + '" title="View Client Profile" aria-label="View ' + DARA.escapeHtml(c.name) + '">' +
              '<i data-lucide="user" aria-hidden="true"></i>' +
            '</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', function () {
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

      DARA.ui.openModal({
        eyebrow: 'Client Profile',
        title: client.name,
        contentHtml:
          '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
            '<div><strong>Email:</strong> ' + DARA.escapeHtml(client.email) + '</div>' +
            '<div><strong>Telephone:</strong> ' + DARA.escapeHtml(client.phone) + '</div>' +
            '<div><strong>Primary Region:</strong> ' + DARA.escapeHtml(client.city) + '</div>' +
            '<div><strong>Portfolio Interest:</strong> ' + DARA.escapeHtml(client.interest) + '</div>' +
            '<div><strong>Ownership Requests Logged:</strong> ' + DARA.escapeHtml(client.requestsCount) + '</div>' +
            '<div><strong>Member Since:</strong> ' + DARA.escapeHtml(client.joinedAt) + '</div>' +
            '<div><strong>Status:</strong> <span class="badge ' + DARA.adminShell.statusBadgeClass(client.status) + '">' + DARA.escapeHtml(client.status) + '</span></div>' +
          '</div>'
      });
    });
  });
})(window);
