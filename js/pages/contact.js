/**
 * DARA Real Estate — Contact Page Controller
 * Client-side validation with local browser session recording notice.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function setError(form, fieldName, message) {
    var input = form.querySelector('[name="' + fieldName + '"]');
    var errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('contact-feedback');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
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
        setError(form, 'name', 'Please provide your full name (at least 2 characters).');
        errors.push('Full Name');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(form, 'email', 'Please provide a valid email address.');
        errors.push('Email Address');
      }
      if (phone && phone.length < 6) {
        setError(form, 'phone', 'Telephone number appears incomplete.');
        errors.push('Telephone');
      }
      if (subject.length < 3) {
        setError(form, 'subject', 'Please choose or enter an inquiry subject.');
        errors.push('Subject');
      }
      if (message.length < 15) {
        setError(form, 'message', 'Please enter a message of at least 15 characters.');
        errors.push('Message');
      }

      if (errors.length) {
        feedback.innerHTML =
          '<div class="alert alert--error" role="alert">' +
            '<i data-lucide="alert-circle" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
            '<div><strong>Validation Required:</strong> Please review the highlighted fields (' + DARA.escapeHtml(errors.join(', ')) + ').</div>' +
          '</div>';
        DARA.refreshIcons();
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
        feedback.innerHTML =
          '<div class="alert alert--success" role="status">' +
            '<i data-lucide="check-circle-2" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
            '<div><strong>Inquiry Recorded:</strong> Thank you, ' + DARA.escapeHtml(name) + '. Your message passed validation and has been saved locally in your browser session (accessible under Private Office Messages). No remote mail server or external database is connected.</div>' +
          '</div>';
        DARA.ui.toast('Inquiry recorded in your local browser session.', 'success');
        DARA.refreshIcons();
      });
    });
  });
})(window);
