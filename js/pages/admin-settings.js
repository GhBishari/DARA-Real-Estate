/**
 * DARA Real Estate — Workspace Settings & Portfolio Reset Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('admin-settings-form');
    var resetBtn = document.getElementById('btn-reset-demo-data');

    DARA.services.settings.get().then(function (settings) {
      if (!form) return;
      form.agencyName.value = settings.agencyName || '';
      form.tagline.value = settings.tagline || '';
      form.advisoryEmail.value = settings.advisoryEmail || '';
      form.advisoryPhone.value = settings.advisoryPhone || '';
      form.officeLocation.value = settings.officeLocation || '';
      form.defaultCurrency.value = settings.defaultCurrency || 'USD';
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        DARA.services.settings.save({
          agencyName: form.agencyName.value.trim(),
          tagline: form.tagline.value.trim(),
          advisoryEmail: form.advisoryEmail.value.trim(),
          advisoryPhone: form.advisoryPhone.value.trim(),
          officeLocation: form.officeLocation.value.trim(),
          defaultCurrency: form.defaultCurrency.value
        }).then(function () {
          DARA.ui.toast('Preferences saved locally in browser storage.', 'success');
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        DARA.ui.confirm({
          eyebrow: 'Catalog Reset',
          title: 'Restore Default Portfolio Data?',
          message: 'This clears any local browser edits made to properties, ownership requests, categories, messages, and settings, restoring the original portfolio dataset.',
          confirmLabel: 'Restore Defaults',
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          DARA.storage.resetAllDemoData();
          DARA.ui.toast('Default portfolio dataset restored.', 'success');
          setTimeout(function () {
            global.location.reload();
          }, 550);
        });
      });
    }
  });
})(window);
