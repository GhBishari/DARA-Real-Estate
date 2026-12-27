/**
 * DARA Real Estate — Reusable UI Feedback (Toasts, Confirm Dialogs & Modals)
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var toastContainer = null;
  var activeBackdrop = null;
  var previousFocus = null;

  function ensureToastContainer() {
    if (toastContainer && document.body.contains(toastContainer)) {
      return toastContainer;
    }
    toastContainer = document.createElement('div');
    toastContainer.className = 'dara-toast-region';
    toastContainer.setAttribute('aria-live', 'polite');
    toastContainer.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastContainer);
    return toastContainer;
  }

  function closeModal() {
    if (!activeBackdrop) return;
    var el = activeBackdrop;
    activeBackdrop = null;
    el.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
      previousFocus = null;
    }, 180);
  }

  function handleEscape(e) {
    if (e.key === 'Escape' && activeBackdrop) {
      closeModal();
    }
  }

  document.addEventListener('keydown', handleEscape);

  DARA.ui = {
    toast: function (message, variant) {
      var region = ensureToastContainer();
      var item = document.createElement('div');
      var typeClass = variant === 'success' ? 'dara-toast--success' : (variant === 'error' ? 'dara-toast--error' : '');
      item.className = 'dara-toast ' + typeClass;
      item.setAttribute('role', 'status');
      item.innerHTML = '<span>' + DARA.escapeHtml(message) + '</span>';
      region.appendChild(item);

      setTimeout(function () {
        if (item.parentNode) {
          item.style.opacity = '0';
          item.style.transition = 'opacity 200ms ease';
          setTimeout(function () {
            if (item.parentNode) item.parentNode.removeChild(item);
          }, 220);
        }
      }, 3600);
    },

    openModal: function (options) {
      closeModal();
      previousFocus = document.activeElement;

      var backdrop = document.createElement('div');
      backdrop.className = 'dara-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'dara-modal-title');

      var modal = document.createElement('div');
      modal.className = 'dara-modal';
      if (options.maxWidth) {
        modal.style.maxWidth = options.maxWidth;
      }

      modal.innerHTML =
        '<div class="dara-modal__header">' +
          '<div>' +
            (options.eyebrow ? '<span class="eyebrow">' + DARA.escapeHtml(options.eyebrow) + '</span>' : '') +
            '<h2 class="dara-modal__title" id="dara-modal-title">' + DARA.escapeHtml(options.title || '') + '</h2>' +
          '</div>' +
          '<button type="button" class="dara-modal__close" aria-label="' + DARA.escapeHtml(DARA.i18n ? DARA.i18n.t('a11y.closeDialog') : 'Close dialog') + '">' +
            '<i data-lucide="x"></i>' +
          '</button>' +
        '</div>' +
        '<div class="dara-modal__body"></div>';

      var bodyEl = modal.querySelector('.dara-modal__body');
      if (typeof options.contentHtml === 'string') {
        bodyEl.innerHTML = options.contentHtml;
      } else if (options.contentEl) {
        bodyEl.appendChild(options.contentEl);
      }

      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';
      activeBackdrop = backdrop;

      backdrop.querySelector('.dara-modal__close').addEventListener('click', function () {
        closeModal();
        if (typeof options.onClose === 'function') options.onClose();
      });

      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          closeModal();
          if (typeof options.onClose === 'function') options.onClose();
        }
      });

      DARA.refreshIcons();
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
        var focusTarget = modal.querySelector('input, select, textarea, button.btn');
        if (focusTarget) focusTarget.focus();
      });

      return {
        modal: modal,
        close: closeModal
      };
    },

    closeModal: closeModal,

    confirm: function (options) {
      return new Promise(function (resolve) {
        var settled = false;
        function finish(result) {
          if (settled) return;
          settled = true;
          closeModal();
          resolve(result);
        }

        var t = DARA.i18n ? DARA.i18n.t.bind(DARA.i18n) : function (k) { return k; };
        var btnClass = options.danger ? 'btn--danger' : 'btn--primary';
        var html =
          '<p style="color: var(--color-charcoal-muted); line-height: 1.65;">' +
            DARA.escapeHtml(options.message || '') +
          '</p>' +
          '<div class="dara-modal__actions">' +
            '<button type="button" class="btn btn--outline btn--sm" data-confirm-cancel>' +
              DARA.escapeHtml(options.cancelLabel || t('modal.cancel')) +
            '</button>' +
            '<button type="button" class="btn ' + btnClass + ' btn--sm" data-confirm-ok>' +
              DARA.escapeHtml(options.confirmLabel || t('modal.confirmBtn')) +
            '</button>' +
          '</div>';

        var instance = DARA.ui.openModal({
          eyebrow: options.eyebrow || t('modal.confirmEyebrow'),
          title: options.title || t('modal.confirmTitle'),
          contentHtml: html,
          maxWidth: '460px',
          onClose: function () {
            if (!settled) {
              settled = true;
              resolve(false);
            }
          }
        });

        instance.modal.querySelector('[data-confirm-cancel]').addEventListener('click', function () {
          finish(false);
        });
        instance.modal.querySelector('[data-confirm-ok]').addEventListener('click', function () {
          finish(true);
        });
      });
    }
  };
})(window);
