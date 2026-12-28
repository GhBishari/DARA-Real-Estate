/**
 * DARA Real Estate — Private Office Sign-In Controller
 * Authenticates administrators via Firebase Email/Password + custom claim (`admin === true`)
 * when Firebase mode is enabled, and preserves standalone local mode only when disabled.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var LOCAL_SIGNED_OUT_KEY = 'dara_re_v1_demo_admin_signed_out';
  var bannerState = null; // { variant: 'error' | 'success', key: string }
  var userSubmitted = false;

  function isFirebaseMode() {
    return Boolean(DARA.config && DARA.config.firebase && DARA.config.firebase.enabled === true);
  }

  function isLocalSignedOut() {
    var params = new URLSearchParams(global.location.search);
    if (params.get('reason') === 'signed-out' || params.get('reason') === 'unauthorized') {
      return true;
    }
    return Boolean(DARA.storage && DARA.storage.get(LOCAL_SIGNED_OUT_KEY, false));
  }

  function clearPasswordField() {
    var passInput = document.getElementById('login-passcode');
    if (passInput) passInput.value = '';
  }

  function renderSwitcher() {
    var host = document.getElementById('login-lang-switcher');
    if (host && DARA.i18n) {
      host.innerHTML = DARA.i18n.renderSwitcherHtml(true);
    }
  }

  function renderBanner(variant, key) {
    bannerState = key ? { variant: variant || 'error', key: key } : null;
    var errorBanner = document.getElementById('login-error-banner');
    if (!errorBanner) return;

    if (!bannerState) {
      errorBanner.innerHTML = '';
      return;
    }

    var isSuccess = bannerState.variant === 'success';
    var iconName = isSuccess ? 'check-circle-2' : 'alert-circle';
    var alertCls = isSuccess ? 'alert alert--success' : 'alert alert--error';
    var roleAttr = isSuccess ? 'status' : 'alert';

    errorBanner.innerHTML =
      '<div class="' + alertCls + '" role="' + roleAttr + '" style="margin-bottom:1rem;">' +
        '<i data-lucide="' + iconName + '" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;"></i>' +
        '<div>' + DARA.escapeHtml(DARA.i18n.t(bannerState.key)) + '</div>' +
      '</div>';
    DARA.refreshIcons();
  }

  function setFieldError(form, fieldName, key) {
    var input = form.querySelector('[name="' + fieldName + '"]');
    var errEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (input) input.classList.toggle('is-invalid', Boolean(key));
    if (errEl) {
      if (key) {
        errEl.setAttribute('data-error-key', key);
        errEl.textContent = DARA.i18n.t(key);
      } else {
        errEl.removeAttribute('data-error-key');
        errEl.textContent = '';
      }
    }
  }

  function setSubmitting(form, busy) {
    var btn = document.getElementById('login-submit-btn') || form.querySelector('[type="submit"]');
    var emailInput = document.getElementById('login-email');
    var passInput = document.getElementById('login-passcode');
    if (emailInput) emailInput.disabled = busy;
    if (passInput) passInput.disabled = busy;
    if (btn) {
      btn.disabled = busy;
      var labelSpan = btn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = DARA.i18n.t(busy ? 'login.signingInBtn' : 'login.submitBtn');
      }
    }
  }

  function mapAuthErrorKey(err) {
    var code = err && err.code ? String(err.code) : '';
    if (code === 'auth/unauthorized-admin') return 'login.errUnauthorizedAdmin';
    if (code === 'auth/too-many-requests') return 'login.errTooManyAttempts';
    if (code === 'auth/network-request-failed' || code === 'unavailable') return 'login.errNetwork';
    if (code === 'firebase-unavailable' || code === 'firebase-disabled') return 'login.errServiceUnavailable';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-email' ||
      code === 'auth/user-disabled'
    ) {
      return 'login.errInvalidCreds';
    }
    return 'login.errInvalidCreds';
  }

  function configureLoginMode(firebaseEnabled) {
    var quickBtn = document.getElementById('quick-demo-login');
    var noticeEl = document.getElementById('login-access-notice');
    var passLabel = document.getElementById('login-passcode-label');
    var passInput = document.getElementById('login-passcode');

    if (firebaseEnabled) {
      document.documentElement.setAttribute('data-login-mode', 'firebase');
      if (quickBtn && quickBtn.parentNode) {
        quickBtn.parentNode.removeChild(quickBtn);
      }
      if (noticeEl) noticeEl.setAttribute('data-i18n-html', 'login.firebaseNotice');
      if (passLabel) passLabel.setAttribute('data-i18n', 'login.passwordLabel');
      if (passInput) {
        passInput.setAttribute('data-i18n-placeholder', 'login.passwordPh');
        passInput.setAttribute('autocomplete', 'current-password');
      }
    } else {
      var allowQuickDemo = !isLocalSignedOut();
      document.documentElement.setAttribute('data-login-mode', allowQuickDemo ? 'local' : 'local-locked');
      if (quickBtn) {
        if (allowQuickDemo) {
          quickBtn.removeAttribute('hidden');
        } else {
          quickBtn.setAttribute('hidden', '');
          if (quickBtn.parentNode) {
            quickBtn.parentNode.removeChild(quickBtn);
          }
        }
      }
      if (noticeEl) noticeEl.setAttribute('data-i18n-html', 'login.notice');
      if (passLabel) passLabel.setAttribute('data-i18n', 'login.passcodeLabel');
      if (passInput) {
        passInput.setAttribute('data-i18n-placeholder', 'login.passcodePh');
        passInput.setAttribute('autocomplete', 'off');
      }
    }

    if (DARA.i18n) {
      DARA.i18n.applyPageTranslations(document);
    }
  }

  function checkFirebaseAuthOnLogin() {
    if (!DARA.firebase || !DARA.firebase.isReady() || !DARA.firebaseAuth) {
      renderBanner('error', 'login.errServiceUnavailable');
      return;
    }
    DARA.firebaseAuth.requireAdmin(true).then(function (result) {
      if (userSubmitted) return;
      if (result && result.ok && result.isAdmin) {
        global.location.replace('dashboard.html');
        return;
      }
      if (result && result.reason === 'not-admin') {
        renderBanner('error', 'login.errUnauthorizedAdmin');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderSwitcher();
    var firebaseEnabled = isFirebaseMode();
    configureLoginMode(firebaseEnabled);

    var form = document.getElementById('admin-login-form');
    var quickBtn = document.getElementById('quick-demo-login');

    if (!firebaseEnabled) {
      if (new URLSearchParams(global.location.search).get('reason') === 'signed-out') {
        DARA.storage.set(LOCAL_SIGNED_OUT_KEY, true);
        DARA.storage.remove(DARA.config.storageKeys.adminSessionLabel);
        renderBanner('success', 'login.infoSignedOut');
      }

      if (quickBtn) {
        quickBtn.addEventListener('click', function () {
          if (isLocalSignedOut()) {
            configureLoginMode(false);
            return;
          }
          DARA.storage.remove(LOCAL_SIGNED_OUT_KEY);
          DARA.storage.set(DARA.config.storageKeys.adminSessionLabel, {
            operatorEmail: 'Private Office',
            enteredAt: new Date().toISOString()
          });
          global.location.replace('dashboard.html');
        });
      }

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var emailInput = document.getElementById('login-email');
          var passInput = document.getElementById('login-passcode');
          var email = (emailInput.value || '').trim();
          var passcode = (passInput.value || '').trim();

          setFieldError(form, 'email', '');
          setFieldError(form, 'passcode', '');
          renderBanner(null, null);

          var valid = true;
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setFieldError(form, 'email', 'login.errEmail');
            valid = false;
          }
          if (passcode.length < 4) {
            setFieldError(form, 'passcode', 'login.errPass');
            valid = false;
          }

          if (!valid) {
            renderBanner('error', 'login.errBanner');
            return;
          }

          DARA.storage.remove(LOCAL_SIGNED_OUT_KEY);
          DARA.storage.set(DARA.config.storageKeys.adminSessionLabel, {
            operatorEmail: email,
            enteredAt: new Date().toISOString()
          });
          global.location.replace('dashboard.html');
        });
      }

      DARA.refreshIcons();
      return;
    }

    // Firebase Authentication Mode
    var params = new URLSearchParams(global.location.search);
    var reason = params.get('reason');
    if (reason === 'unauthorized') {
      renderBanner('error', 'login.errUnauthorizedAdmin');
    } else if (reason === 'signed-out') {
      renderBanner('success', 'login.infoSignedOut');
    }

    checkFirebaseAuthOnLogin();

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput = document.getElementById('login-email');
        var passInput = document.getElementById('login-passcode');
        var email = (emailInput.value || '').trim();
        var password = String(passInput.value || '');

        setFieldError(form, 'email', '');
        setFieldError(form, 'passcode', '');
        renderBanner(null, null);

        var valid = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setFieldError(form, 'email', 'login.errEmail');
          valid = false;
        }
        if (!password.length) {
          setFieldError(form, 'passcode', 'login.errPasswordEmpty');
          valid = false;
        }

        if (!valid) {
          renderBanner('error', 'login.errBanner');
          return;
        }

        if (!DARA.firebase || !DARA.firebase.isReady() || !DARA.firebaseAuth) {
          renderBanner('error', 'login.errServiceUnavailable');
          return;
        }

        userSubmitted = true;
        setSubmitting(form, true);

        DARA.firebaseAuth.signIn(email, password).then(function () {
          global.location.replace('dashboard.html');
        }).catch(function (err) {
          setSubmitting(form, false);
          renderBanner('error', mapAuthErrorKey(err));
        });
      });
    }

    DARA.refreshIcons();
  });

  global.addEventListener('pageshow', function (e) {
    var form = document.getElementById('admin-login-form');
    if (e.persisted) {
      userSubmitted = false;
      clearPasswordField();
      if (form) setSubmitting(form, false);
      configureLoginMode(isFirebaseMode());
      if (isFirebaseMode()) {
        checkFirebaseAuthOnLogin();
      }
    }
  });

  global.addEventListener('dara:lang-changed', function () {
    renderSwitcher();
    var form = document.getElementById('admin-login-form');
    if (form) {
      form.querySelectorAll('[data-error-key]').forEach(function (el) {
        el.textContent = DARA.i18n.t(el.getAttribute('data-error-key'));
      });
      var submitBtn = document.getElementById('login-submit-btn') || form.querySelector('[type="submit"]');
      if (submitBtn) {
        var span = submitBtn.querySelector('span');
        if (span) span.textContent = DARA.i18n.t(submitBtn.disabled ? 'login.signingInBtn' : 'login.submitBtn');
      }
    }
    if (bannerState) {
      renderBanner(bannerState.variant, bannerState.key);
    }
    DARA.refreshIcons();
  });
})(window);
