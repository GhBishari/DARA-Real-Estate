/**
 * DARA Real Estate — Advisory Inbox Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var messages = [];

  function render() {
    var tbody = document.getElementById('messages-tbody');
    var countEl = document.getElementById('messages-count');
    if (!tbody) return;

    var statusFilter = document.getElementById('messages-status-filter').value;
    var filtered = messages.filter(function (m) {
      return !statusFilter || m.status === statusFilter;
    });

    if (countEl) {
      var unreadCount = messages.filter(function (m) { return m.status === 'Unread'; }).length;
      countEl.textContent = filtered.length + ' messages (' + unreadCount + ' unread)';
    }

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">No inquiries match this filter.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (m) {
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(m.senderName) + '</strong><div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(m.senderEmail) + '</div></td>' +
          '<td>' + DARA.escapeHtml(m.subject) + '</td>' +
          '<td>' + DARA.escapeHtml(m.propertyRef) + '</td>' +
          '<td>' + DARA.escapeHtml(m.receivedAt) + '</td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(m.status) + '">' + DARA.escapeHtml(m.status) + '</span></td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<button type="button" class="icon-action-btn" data-view-msg="' + DARA.escapeHtml(m.id) + '" title="Read Message" aria-label="Read message from ' + DARA.escapeHtml(m.senderName) + '">' +
                '<i data-lucide="mail-open" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn" data-toggle-msg="' + DARA.escapeHtml(m.id) + '" title="Toggle Read / Unread" aria-label="Toggle read status">' +
                '<i data-lucide="check" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn icon-action-btn--danger" data-delete-msg="' + DARA.escapeHtml(m.id) + '" title="Delete Message" aria-label="Delete message">' +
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
    DARA.services.messages.list().then(function (items) {
      messages = items;
      render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadAndRender();
    document.getElementById('messages-status-filter').addEventListener('change', render);

    var tbody = document.getElementById('messages-tbody');
    tbody.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('[data-view-msg]');
      if (viewBtn) {
        var msg = messages.find(function (m) { return m.id === viewBtn.getAttribute('data-view-msg'); });
        if (!msg) return;

        if (msg.status === 'Unread') {
          DARA.services.messages.toggleRead(msg.id).then(loadAndRender);
        }

        DARA.ui.openModal({
          eyebrow: msg.propertyRef + ' · ' + msg.receivedAt,
          title: msg.subject,
          contentHtml:
            '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
              '<div><strong>From:</strong> ' + DARA.escapeHtml(msg.senderName) + ' &lt;' + DARA.escapeHtml(msg.senderEmail) + '&gt;</div>' +
              '<div style="padding:1rem;background:var(--color-ivory-light);border:var(--border-hairline);line-height:1.7;">' +
                DARA.escapeHtml(msg.message) +
              '</div>' +
              '<div class="demo-notice">' +
                '<span>Outgoing email replies require a connected mail server and are unavailable in this client-side interface.</span>' +
              '</div>' +
            '</div>'
        });
        return;
      }

      var toggleBtn = e.target.closest('[data-toggle-msg]');
      if (toggleBtn) {
        DARA.services.messages.toggleRead(toggleBtn.getAttribute('data-toggle-msg')).then(function () {
          loadAndRender();
        });
        return;
      }

      var delBtn = e.target.closest('[data-delete-msg]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-delete-msg');
        DARA.ui.confirm({
          eyebrow: 'Confirm Deletion',
          title: 'Delete Inquiry Message?',
          message: 'Remove this inquiry from your local browser inbox?',
          confirmLabel: 'Delete Message',
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          DARA.services.messages.remove(id).then(function () {
            DARA.ui.toast('Message removed.', 'info');
            loadAndRender();
          });
        });
      }
    });
  });
})(window);
