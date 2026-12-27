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
          DARA.ui.toast(DARA.i18n.t('set.toastSaved'), 'success');
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        var t = DARA.i18n.t.bind(DARA.i18n);
        DARA.ui.confirm({
          eyebrow: t('set.confirmEyebrow'),
          title: t('set.confirmTitle'),
          message: t('set.confirmMsg'),
          confirmLabel: t('set.confirmBtn'),
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          DARA.storage.resetAllDemoData();
          DARA.ui.toast(t('set.toastReset'), 'success');
          setTimeout(function () {
            global.location.reload();
          }, 550);
        });
      });
    }
  });
})(window);
