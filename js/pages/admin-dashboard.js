/**
 * DARA Real Estate — Admin Dashboard Overview Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function loadAndRender() {
    Promise.all([
      DARA.services.properties.listAll(),
      DARA.services.requests.list(),
      DARA.services.customers.list(),
      DARA.services.activities.list()
    ]).then(function (results) {
      var properties = results[0];
      var requests = results[1];
      var customers = results[2];
      var activities = results[3];
      var t = DARA.i18n.t.bind(DARA.i18n);

      var publishedCount = properties.filter(function (p) { return p.status === 'Published'; }).length;
      var pendingRequests = requests.filter(function (r) {
        return r.status === 'New' || r.status === 'Under Review';
      }).length;

      document.getElementById('kpi-total-properties').textContent = String(properties.length);
      document.getElementById('kpi-published-properties').textContent = String(publishedCount);
      document.getElementById('kpi-pending-requests').textContent = String(pendingRequests);
      document.getElementById('kpi-total-customers').textContent = String(customers.length);

      var reqBody = document.getElementById('recent-requests-tbody');
      if (reqBody) {
        var recentReqs = requests.slice(0, 5);
        reqBody.innerHTML = recentReqs.length
          ? recentReqs.map(function (req) {
              var locReq = DARA.i18n.localizeRequest(req);
              return (
                '<tr>' +
                  '<td><strong>' + DARA.escapeHtml(locReq.customerName) + '</strong><div class="bidi-ltr" style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(req.reference) + '</div></td>' +
                  '<td>' + DARA.escapeHtml(locReq.propertyTitle) + '</td>' +
                  '<td><span class="bidi-ltr">' + DARA.escapeHtml(req.submittedAt) + '</span></td>' +
                  '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(req.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(req.status)) + '</span></td>' +
                '</tr>'
              );
            }).join('')
          : '<tr><td colspan="4" style="text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('dash.noRequests')) + '</td></tr>';
      }

      var activityHost = document.getElementById('recent-activity-list');
      if (activityHost) {
        var recentActs = activities.slice(0, 6);
        activityHost.innerHTML = recentActs.length
          ? recentActs.map(function (act) {
              var locAct = DARA.i18n.localizeActivity(act);
              return (
                '<div class="activity-item">' +
                  '<span class="activity-item__dot" aria-hidden="true"></span>' +
                  '<div>' +
                    '<div class="activity-item__text">' + DARA.escapeHtml(locAct.title) + '</div>' +
                    '<div class="activity-item__time">' + DARA.escapeHtml(DARA.i18n.translateActivityCategory(act.category)) + ' &middot; <span class="bidi-ltr">' + DARA.escapeHtml(act.timestamp) + '</span></div>' +
                  '</div>' +
                '</div>'
              );
            }).join('')
          : '<div style="padding:1.5rem;text-align:center;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(t('dash.noActivity')) + '</div>';
      }

      DARA.refreshIcons();
    });
  }

  document.addEventListener('DOMContentLoaded', loadAndRender);
  global.addEventListener('dara:lang-changed', loadAndRender);
})(window);
