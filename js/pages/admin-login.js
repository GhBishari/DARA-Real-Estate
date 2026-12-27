/**
 * DARA Real Estate — Private Office Sign-In Controller (Client-Side Validation)
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('admin-login-form');
    var quickBtn = document.getElementById('quick-demo-login');
    var errorBanner = document.getElementById('login-error-banner');

    if (quickBtn) {
      quickBtn.addEventListener('click', function () {
        DARA.storage.set(DARA.config.storageKeys.adminSessionLabel, {
          operatorEmail: 'Private Office',
          enteredAt: new Date().toISOString()
        });
        global.location.href = 'dashboard.html';
      });
    }

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = document.getElementById('login-email');
      var passInput = document.getElementById('login-passcode');
      var email = (emailInput.value || '').trim();
      var passcode = (passInput.value || '').trim();

      var emailErr = form.querySelector('[data-error-for="email"]');
      var passErr = form.querySelector('[data-error-for="passcode"]');
      emailErr.textContent = '';
      passErr.textContent = '';
      emailInput.classList.remove('is-invalid');
      passInput.classList.remove('is-invalid');
      errorBanner.innerHTML = '';

      var valid = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailErr.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('is-invalid');
        valid = false;
      }
      if (passcode.length < 4) {
        passErr.textContent = 'Please enter at least 4 characters.';
        passInput.classList.add('is-invalid');
        valid = false;
      }

      if (!valid) {
        errorBanner.innerHTML =
          '<div class="alert alert--error" role="alert" style="margin-bottom:1rem;">' +
            '<i data-lucide="alert-circle" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;"></i>' +
            '<div>Please complete the highlighted sign-in fields.</div>' +
          '</div>';
        DARA.refreshIcons();
        return;
      }

      DARA.storage.set(DARA.config.storageKeys.adminSessionLabel, {
        operatorEmail: email,
        enteredAt: new Date().toISOString()
      });
      global.location.href = 'dashboard.html';
    });

    DARA.refreshIcons();
  });
})(window);
