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

    var t = DARA.i18n.t.bind(DARA.i18n);
    var statusFilter = document.getElementById('messages-status-filter').value;
    var filtered = messages.filter(function (m) {
      return !statusFilter || m.status === statusFilter;
    });

    if (countEl) {
      var unreadCount = messages.filter(function (m) { return m.status === 'Unread'; }).length;
      countEl.textContent = t('msg.count', { shown: filtered.length, unread: unreadCount });
    }

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('msg.empty')) + '</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (m) {
      var loc = DARA.i18n.localizeMessage(m);
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(loc.senderName) + '</strong><div class="bidi-ltr" style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(m.senderEmail) + '</div></td>' +
          '<td>' + DARA.escapeHtml(loc.subject) + '</td>' +
          '<td><span class="bidi-ltr">' + DARA.escapeHtml(loc.propertyRef || m.propertyRef) + '</span></td>' +
          '<td><span class="bidi-ltr">' + DARA.escapeHtml(m.receivedAt) + '</span></td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(m.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(m.status)) + '</span></td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<button type="button" class="icon-action-btn" data-view-msg="' + DARA.escapeHtml(m.id) + '" title="' + DARA.escapeHtml(t('msg.readTitle')) + '" aria-label="' + DARA.escapeHtml(t('msg.readTitle') + ' ' + loc.senderName) + '">' +
                '<i data-lucide="mail-open" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn" data-toggle-msg="' + DARA.escapeHtml(m.id) + '" title="' + DARA.escapeHtml(t('msg.toggleTitle')) + '" aria-label="' + DARA.escapeHtml(t('msg.toggleTitle')) + '">' +
                '<i data-lucide="check" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn icon-action-btn--danger" data-delete-msg="' + DARA.escapeHtml(m.id) + '" title="' + DARA.escapeHtml(t('msg.deleteTitle')) + '" aria-label="' + DARA.escapeHtml(t('msg.deleteTitle')) + '">' +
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

  function initPage() {
    loadAndRender();
    document.getElementById('messages-status-filter').addEventListener('change', render);

    var tbody = document.getElementById('messages-tbody');
    tbody.addEventListener('click', function (e) {
      var t = DARA.i18n.t.bind(DARA.i18n);
      var viewBtn = e.target.closest('[data-view-msg]');
      if (viewBtn) {
        var msg = messages.find(function (m) { return m.id === viewBtn.getAttribute('data-view-msg'); });
        if (!msg) return;

        if (msg.status === 'Unread') {
          DARA.services.messages.toggleRead(msg.id).then(loadAndRender);
        }

        var loc = DARA.i18n.localizeMessage(msg);
        DARA.ui.openModal({
          eyebrow: msg.propertyRef + ' · ' + msg.receivedAt,
          title: loc.subject,
          contentHtml:
            '<div style="display:grid;gap:0.85rem;font-size:var(--text-sm);">' +
              '<div><strong>' + DARA.escapeHtml(t('msg.lblFrom')) + '</strong> ' + DARA.escapeHtml(loc.senderName) + ' &lt;<span class="bidi-ltr">' + DARA.escapeHtml(msg.senderEmail) + '</span>&gt;</div>' +
              '<div style="padding:1rem;background:var(--color-ivory-light);border:var(--border-hairline);line-height:1.7;">' +
                DARA.escapeHtml(loc.message) +
              '</div>' +
              '<div class="demo-notice">' +
                '<span>' + DARA.escapeHtml(t('msg.replyNotice')) + '</span>' +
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
          eyebrow: t('msg.delEyebrow'),
          title: t('msg.delTitle'),
          message: t('msg.delMsg'),
          confirmLabel: t('msg.delBtn'),
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          DARA.services.messages.remove(id).then(function () {
            DARA.ui.toast(t('msg.toastDeleted'), 'info');
            loadAndRender();
          });
        });
      }
    });

    global.addEventListener('dara:lang-changed', render);
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(initPage);
  });
})(window);
