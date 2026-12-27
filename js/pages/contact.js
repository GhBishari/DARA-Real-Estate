/**
 * DARA Real Estate — Contact Page Controller
 * Client-side validation with local browser session recording notice.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function setError(form, fieldName, key) {
    var input = form.querySelector('[name="' + fieldName + '"]');
    var errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (input) input.classList.toggle('is-invalid', Boolean(key));
    if (errorEl) {
      if (key) {
        errorEl.setAttribute('data-error-key', key);
        errorEl.textContent = DARA.i18n.t(key);
      } else {
        errorEl.removeAttribute('data-error-key');
        errorEl.textContent = '';
      }
    }
  }

  var lastFeedbackState = null;

  function renderFeedback(feedback) {
    if (!feedback || !lastFeedbackState) return;
    var t = DARA.i18n.t.bind(DARA.i18n);
    if (lastFeedbackState.type === 'error') {
      var sep = DARA.i18n.isRTL() ? '، ' : ', ';
      var names = lastFeedbackState.fieldKeys.map(function (k) { return t(k); });
      feedback.innerHTML =
        '<div class="alert alert--error" role="alert">' +
          '<i data-lucide="alert-circle" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
          '<div>' + t('contact.valSummary', { fields: DARA.escapeHtml(names.join(sep)) }) + '</div>' +
        '</div>';
    } else if (lastFeedbackState.type === 'success') {
      feedback.innerHTML =
        '<div class="alert alert--success" role="status">' +
          '<i data-lucide="check-circle-2" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
          '<div>' + t('contact.successHtml', { name: DARA.escapeHtml(lastFeedbackState.name) }) + '</div>' +
        '</div>';
    }
    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('contact-feedback');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = DARA.i18n.t.bind(DARA.i18n);
      var data = new FormData(form);
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim();
      var phone = String(data.get('phone') || '').trim();
      var subject = String(data.get('subject') || '').trim();
      var message = String(data.get('message') || '').trim();

      var errors = [];
      setError(form, 'name', '');
      setError(form, 'email', '');
      setError(form, 'phone', '');
      setError(form, 'subject', '');
      setError(form, 'message', '');

      if (name.length < 2) {
        setError(form, 'name', 'contact.errName');
        errors.push('contact.fieldName');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(form, 'email', 'contact.errEmail');
        errors.push('contact.fieldEmail');
      }
      if (phone && phone.length < 6) {
        setError(form, 'phone', 'contact.errPhone');
        errors.push('contact.fieldPhone');
      }
      if (subject.length < 3) {
        setError(form, 'subject', 'contact.errSubject');
        errors.push('contact.fieldSubject');
      }
      if (message.length < 15) {
        setError(form, 'message', 'contact.errMsg');
        errors.push('contact.fieldMessage');
      }

      if (errors.length) {
        lastFeedbackState = { type: 'error', fieldKeys: errors };
        renderFeedback(feedback);
        return;
      }

      DARA.services.messages.create({
        senderName: name,
        senderEmail: email,
        subject: subject,
        propertyRef: 'Contact Form',
        message: message + (phone ? ' (Tel: ' + phone + ')' : '')
      }).then(function () {
        form.reset();
        lastFeedbackState = { type: 'success', name: name };
        renderFeedback(feedback);
        DARA.ui.toast(t('contact.toastOk'), 'success');
      });
    });

    global.addEventListener('dara:lang-changed', function () {
      form.querySelectorAll('[data-error-key]').forEach(function (el) {
        el.textContent = DARA.i18n.t(el.getAttribute('data-error-key'));
      });
      renderFeedback(feedback);
    });
  });
})(window);
