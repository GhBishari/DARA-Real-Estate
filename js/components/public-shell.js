/**
 * DARA Real Estate — Shared Public Header, Mobile Navigation, Footer & Advisory Modals
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var escapeBound = false;

  function getNavLinks() {
    var t = DARA.i18n.t.bind(DARA.i18n);
    return [
      { key: 'home', label: t('nav.home'), href: DARA.resolvePath('index.html') },
      { key: 'properties', label: t('nav.properties'), href: DARA.resolvePath('pages/properties.html') },
      { key: 'about', label: t('nav.about'), href: DARA.resolvePath('pages/about.html') },
      { key: 'contact', label: t('nav.contact'), href: DARA.resolvePath('pages/contact.html') }
    ];
  }

  function renderHeader() {
    var headerHost = document.getElementById('site-header');
    if (!headerHost) return;

    var t = DARA.i18n.t.bind(DARA.i18n);
    var activePage = document.body.getAttribute('data-page') || 'home';
    var navLinks = getNavLinks();
    var savedCount = DARA.storage.getFavorites().length;
    var savedUrl = DARA.resolvePath('pages/properties.html') + '?saved=1';
    var exploreUrl = DARA.resolvePath('pages/properties.html');
    var officeUrl = DARA.resolvePath('admin/index.html');

    var linksHtml = navLinks.map(function (item) {
      var activeCls = item.key === activePage ? ' is-active' : '';
      var currentAttr = item.key === activePage ? ' aria-current="page"' : '';
      return '<li><a class="primary-nav__link' + activeCls + '" href="' + item.href + '"' + currentAttr + '>' + DARA.escapeHtml(item.label) + '</a></li>';
    }).join('');

    var mobileLinksHtml = navLinks.map(function (item) {
      var activeCls = item.key === activePage ? ' is-active' : '';
      return '<a class="mobile-nav-drawer__link' + activeCls + '" href="' + item.href + '"><span>' + DARA.escapeHtml(item.label) + '</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></a>';
    }).join('');

    headerHost.className = 'site-header';
    headerHost.innerHTML =
      '<div class="container site-header__inner">' +
        '<a href="' + DARA.resolvePath('index.html') + '" class="brand-logo" aria-label="' + DARA.escapeHtml(t('a11y.homeLink')) + '">' +
          DARA.getBrandMarkSvg() +
          '<span class="brand-logo__text">' +
            '<span class="brand-logo__name">' + DARA.escapeHtml(t('brand.name')) + '</span>' +
            '<span class="brand-logo__sub">' + DARA.escapeHtml(t('brand.sub')) + '</span>' +
          '</span>' +
        '</a>' +
        '<nav class="primary-nav" aria-label="' + DARA.escapeHtml(t('a11y.primaryNav')) + '">' +
          '<ul class="primary-nav__list">' + linksHtml + '</ul>' +
        '</nav>' +
        '<div class="site-header__actions">' +
          '<a href="' + officeUrl + '" class="office-login-link" aria-label="' + DARA.escapeHtml(t('a11y.officeLogin')) + '" title="' + DARA.escapeHtml(t('a11y.officeLogin')) + '">' +
            '<i data-lucide="briefcase" aria-hidden="true"></i>' +
            '<span class="office-login-link__text">' + DARA.escapeHtml(t('nav.officeLogin')) + '</span>' +
          '</a>' +
          DARA.i18n.renderSwitcherHtml(true) +
          '<a href="' + savedUrl + '" class="favorites-link" aria-label="' + DARA.escapeHtml(t('a11y.savedLink')) + '">' +
            '<i data-lucide="heart" aria-hidden="true"></i>' +
            '<span class="favorites-link__text">' + DARA.escapeHtml(t('nav.saved')) + '</span>' +
            '<span class="favorites-count" data-favorites-badge>' + savedCount + '</span>' +
          '</a>' +
          '<a href="' + exploreUrl + '" class="btn btn--primary btn--sm">' + DARA.escapeHtml(t('nav.explore')) + '</a>' +
          '<button type="button" class="mobile-menu-toggle" aria-label="' + DARA.escapeHtml(t('a11y.openMenu')) + '" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
            '<i data-lucide="menu" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</div>';

    var existingBackdrop = document.getElementById('mobile-nav-backdrop');
    var existingDrawer = document.getElementById('mobile-nav-drawer');
    var wasOpen = existingDrawer && existingDrawer.classList.contains('is-open');
    if (existingBackdrop && existingBackdrop.parentNode) existingBackdrop.parentNode.removeChild(existingBackdrop);
    if (existingDrawer && existingDrawer.parentNode) existingDrawer.parentNode.removeChild(existingDrawer);

    var drawerBackdrop = document.createElement('div');
    drawerBackdrop.className = 'mobile-nav-backdrop' + (wasOpen ? ' is-open' : '');
    drawerBackdrop.id = 'mobile-nav-backdrop';

    var drawer = document.createElement('aside');
    drawer.className = 'mobile-nav-drawer' + (wasOpen ? ' is-open' : '');
    drawer.id = 'mobile-nav-drawer';
    drawer.setAttribute('aria-label', t('a11y.mobileNav'));
    drawer.setAttribute('aria-hidden', wasOpen ? 'false' : 'true');
    drawer.innerHTML =
      '<div>' +
        '<div class="mobile-nav-drawer__header">' +
          '<span class="brand-logo__name">' + DARA.escapeHtml(t('brand.name')) + '</span>' +
          '<div style="display:flex;align-items:center;gap:0.5rem;">' +
            DARA.i18n.renderSwitcherHtml(true) +
            '<button type="button" class="dara-modal__close" data-mobile-close aria-label="' + DARA.escapeHtml(t('a11y.closeMenu')) + '">' +
              '<i data-lucide="x" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<nav class="mobile-nav-drawer__links">' + mobileLinksHtml + '</nav>' +
      '</div>' +
      '<div style="display:flex; flex-direction:column; gap:0.75rem;">' +
        '<a href="' + savedUrl + '" class="btn btn--outline btn--block">' + DARA.escapeHtml(t('nav.savedFavorites')) + ' (<span data-favorites-badge>' + savedCount + '</span>)</a>' +
        '<a href="' + officeUrl + '" class="btn btn--primary btn--block">' +
          '<i data-lucide="briefcase" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(t('nav.privateOfficePortal')) + '</span>' +
        '</a>' +
      '</div>';

    document.body.appendChild(drawerBackdrop);
    document.body.appendChild(drawer);

    var toggleBtn = headerHost.querySelector('.mobile-menu-toggle');
    var closeBtn = drawer.querySelector('[data-mobile-close]');

    function setDrawer(open) {
      drawer.classList.toggle('is-open', open);
      drawerBackdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) closeBtn.focus();
      else toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () { setDrawer(true); });
    closeBtn.addEventListener('click', function () { setDrawer(false); });
    drawerBackdrop.addEventListener('click', function () { setDrawer(false); });

    if (!escapeBound) {
      escapeBound = true;
      document.addEventListener('keydown', function (e) {
        var currentDrawer = document.getElementById('mobile-nav-drawer');
        var currentBackdrop = document.getElementById('mobile-nav-backdrop');
        if (e.key === 'Escape' && currentDrawer && currentDrawer.classList.contains('is-open')) {
          currentDrawer.classList.remove('is-open');
          if (currentBackdrop) currentBackdrop.classList.remove('is-open');
          currentDrawer.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      });
    }
  }

  function renderFooter() {
    var footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    var t = DARA.i18n.t.bind(DARA.i18n);
    var propBase = DARA.resolvePath('pages/properties.html');

    footerHost.className = 'site-footer';
    footerHost.innerHTML =
      '<div class="container">' +
        '<div class="site-footer__grid">' +
          '<div>' +
            '<div class="brand-logo" style="margin-bottom:1rem; color: var(--color-white);">' +
              DARA.getBrandMarkSvg() +
              '<span class="brand-logo__text">' +
                '<span class="brand-logo__name" style="color:var(--color-white);">' + DARA.escapeHtml(t('brand.name')) + '</span>' +
                '<span class="brand-logo__sub" style="color:var(--color-sand);">' + DARA.escapeHtml(t('brand.tagline')) + '</span>' +
              '</span>' +
            '</div>' +
            '<p style="font-size:var(--text-sm); color:rgba(242,237,228,0.78); max-width:34ch; line-height:1.7;">' +
              DARA.escapeHtml(t('footer.tagline')) +
            '</p>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">' + DARA.escapeHtml(t('footer.navTitle')) + '</h3>' +
            '<ul class="site-footer__links">' +
              '<li><a href="' + DARA.resolvePath('index.html') + '">' + DARA.escapeHtml(t('nav.home')) + '</a></li>' +
              '<li><a href="' + propBase + '">' + DARA.escapeHtml(t('nav.properties')) + '</a></li>' +
              '<li><a href="' + DARA.resolvePath('pages/about.html') + '">' + DARA.escapeHtml(t('footer.aboutLink')) + '</a></li>' +
              '<li><a href="' + DARA.resolvePath('pages/contact.html') + '">' + DARA.escapeHtml(t('footer.contactLink')) + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">' + DARA.escapeHtml(t('footer.portfolioTitle')) + '</h3>' +
            '<ul class="site-footer__links">' +
              '<li><a href="' + propBase + '?type=Villas">' + DARA.escapeHtml(t('footer.catVillas')) + '</a></li>' +
              '<li><a href="' + propBase + '?type=Apartments">' + DARA.escapeHtml(t('footer.catApartments')) + '</a></li>' +
              '<li><a href="' + propBase + '?type=Land">' + DARA.escapeHtml(t('footer.catLand')) + '</a></li>' +
              '<li><a href="' + propBase + '?type=Commercial">' + DARA.escapeHtml(t('footer.catCommercial')) + '</a></li>' +
              '<li><a href="' + propBase + '?saved=1">' + DARA.escapeHtml(t('footer.savedFavorites')) + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">' + DARA.escapeHtml(t('footer.officeTitle')) + '</h3>' +
            '<ul class="site-footer__links">' +
              '<li>' + DARA.escapeHtml(t('footer.address')) + '</li>' +
              '<li><a href="mailto:' + DARA.escapeHtml(DARA.config.contact.email) + '"><span class="bidi-ltr">' + DARA.escapeHtml(DARA.config.contact.email) + '</span></a></li>' +
              '<li><span class="bidi-ltr">' + DARA.escapeHtml(DARA.config.contact.phone) + '</span></li>' +
              '<li>' + DARA.escapeHtml(t('footer.hours')) + '</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer__bottom">' +
          '<span>' + DARA.escapeHtml(t('footer.copyright')) + '</span>' +
          '<span>' + DARA.escapeHtml(t('footer.localEdition')) + '</span>' +
        '</div>' +
      '</div>';
  }

  function syncFavoriteBadges() {
    var count = DARA.storage.getFavorites().length;
    var badges = document.querySelectorAll('[data-favorites-badge]');
    badges.forEach(function (badge) {
      badge.textContent = String(count);
    });
  }

  /**
   * Reusable Ownership Request & Contact Agent modals for Property Details.
   */
  DARA.publicModals = {
    openOwnershipRequest: function (property) {
      var t = DARA.i18n.t.bind(DARA.i18n);
      var locProp = DARA.i18n.localizeProperty(property);
      var firebaseMode = Boolean(DARA.config && DARA.config.firebase && DARA.config.firebase.enabled === true);
      var html =
        '<div class="demo-notice" style="margin-bottom:1.25rem;">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div>' + t(firebaseMode ? 'modal.ownershipCloudNotice' : 'modal.ownershipNotice') + '</div>' +
        '</div>' +
        '<div id="ownership-submit-error" style="margin-bottom:1rem;" aria-live="polite"></div>' +
        '<form id="ownership-request-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-name">' + DARA.escapeHtml(t('modal.fullName')) + ' <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="req-name" name="customerName" type="text" required maxlength="120" placeholder="' + DARA.escapeHtml(t('modal.fullNamePh')) + '">' +
              '<span class="form-error" data-error-for="customerName"></span>' +
            '</div>' +
            '<div class="form-grid form-grid--2">' +
              '<div class="form-field">' +
                '<label class="form-label" for="req-email">' + DARA.escapeHtml(t('modal.email')) + ' <span class="required-mark">*</span></label>' +
                '<input class="form-control" id="req-email" name="customerEmail" type="email" required maxlength="254" placeholder="' + DARA.escapeHtml(t('modal.emailPh')) + '">' +
                '<span class="form-error" data-error-for="customerEmail"></span>' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="req-phone">' + DARA.escapeHtml(t('modal.phone')) + ' <span class="required-mark">*</span></label>' +
                '<input class="form-control" id="req-phone" name="customerPhone" type="tel" required maxlength="30" placeholder="' + DARA.escapeHtml(t('modal.phonePh')) + '">' +
                '<span class="form-error" data-error-for="customerPhone"></span>' +
              '</div>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-financing">' + DARA.escapeHtml(t('modal.financing')) + '</label>' +
              '<select class="form-control" id="req-financing" name="financingType">' +
                '<option value="Private Cash Acquisition">' + DARA.escapeHtml(t('modal.finCash')) + '</option>' +
                '<option value="Private Banking Facility">' + DARA.escapeHtml(t('modal.finBank')) + '</option>' +
                '<option value="Family Office / Investment">' + DARA.escapeHtml(t('modal.finFamily')) + '</option>' +
              '</select>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-notes">' + DARA.escapeHtml(t('modal.notes')) + '</label>' +
              '<textarea class="form-control" id="req-notes" name="notes" rows="3" maxlength="2000" placeholder="' + DARA.escapeHtml(t('modal.notesPh')) + '"></textarea>' +
              '<span class="form-error" data-error-for="notes"></span>' +
            '</div>' +
          '</div>' +
          '<div class="dara-modal__actions">' +
            '<button type="button" class="btn btn--outline btn--sm" data-modal-cancel>' + DARA.escapeHtml(t('modal.cancel')) + '</button>' +
            '<button type="submit" class="btn btn--primary btn--sm" data-ownership-submit>' + DARA.escapeHtml(t('modal.submitOwnership')) + '</button>' +
          '</div>' +
        '</form>';

      var instance = DARA.ui.openModal({
        eyebrow: property.referenceNumber,
        title: t('modal.ownershipTitle', { title: locProp.title }),
        contentHtml: html
      });

      var form = instance.modal.querySelector('#ownership-request-form');
      var errorBox = instance.modal.querySelector('#ownership-submit-error');
      var submitBtn = form.querySelector('[data-ownership-submit]');
      var isSubmitting = false;

      instance.modal.querySelector('[data-modal-cancel]').addEventListener('click', instance.close);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (isSubmitting) return;

        var data = new FormData(form);
        var name = String(data.get('customerName') || '').trim();
        var email = String(data.get('customerEmail') || '').trim();
        var phone = String(data.get('customerPhone') || '').trim();
        var financing = String(data.get('financingType') || '');
        var notes = String(data.get('notes') || '').trim();

        var valid = true;
        if (errorBox) errorBox.innerHTML = '';
        form.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });
        form.querySelectorAll('.form-control').forEach(function (el) { el.classList.remove('is-invalid'); });

        if (name.length < 2) {
          valid = false;
          form.querySelector('[data-error-for="customerName"]').textContent = t('modal.errName');
          form.querySelector('[name="customerName"]').classList.add('is-invalid');
        } else if (name.length > 120) {
          valid = false;
          form.querySelector('[data-error-for="customerName"]').textContent = t('modal.errNameMax');
          form.querySelector('[name="customerName"]').classList.add('is-invalid');
        }

        if (email.length > 254 || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
          valid = false;
          form.querySelector('[data-error-for="customerEmail"]').textContent = t('modal.errEmail');
          form.querySelector('[name="customerEmail"]').classList.add('is-invalid');
        }

        if (phone.length < 6) {
          valid = false;
          form.querySelector('[data-error-for="customerPhone"]').textContent = t('modal.errPhone');
          form.querySelector('[name="customerPhone"]').classList.add('is-invalid');
        } else if (phone.length > 30) {
          valid = false;
          form.querySelector('[data-error-for="customerPhone"]').textContent = t('modal.errPhoneMax');
          form.querySelector('[name="customerPhone"]').classList.add('is-invalid');
        }

        if (notes.length > 2000) {
          valid = false;
          form.querySelector('[data-error-for="notes"]').textContent = t('modal.errNotesMax');
          form.querySelector('[name="notes"]').classList.add('is-invalid');
        }

        if (!valid) return;

        isSubmitting = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('modal.submittingOwnership');
        }

        DARA.services.requests.create({
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          propertyId: property.id,
          propertyTitle: property.title,
          financingType: financing,
          notes: notes
        }).then(function (record) {
          instance.close();
          var toastKey = (record && record.persistence === 'firestore')
            ? 'modal.toastOwnershipCloudOk'
            : 'modal.toastOwnershipOk';
          DARA.ui.toast(t(toastKey, { ref: record.reference }), 'success');
        }).catch(function (err) {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t('modal.submitOwnership');
          }

          var errCode = (err && err.code) ? String(err.code) : '';
          var errMsg;
          if (errCode === 'firebase-unavailable') {
            errMsg = t('modal.errSubmitUnavailable');
          } else if (errCode === 'firebase-timeout') {
            errMsg = t('modal.errSubmitTimeout');
          } else if (errCode) {
            errMsg = t('modal.errSubmitRejected', { code: errCode });
          } else {
            errMsg = t('modal.errSubmitCloud');
          }

          if (errorBox) {
            errorBox.innerHTML =
              '<div class="alert alert--error" role="alert">' +
                '<i data-lucide="alert-circle" aria-hidden="true" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;"></i>' +
                '<div>' + DARA.escapeHtml(errMsg) + '</div>' +
              '</div>';
            DARA.refreshIcons();
          }
          DARA.ui.toast(errMsg, 'error');
        });
      });
    },

    openContactAgent: function (property) {
      var t = DARA.i18n.t.bind(DARA.i18n);
      var locProp = DARA.i18n.localizeProperty(property);
      var advisor = locProp.advisor || {
        name: 'DARA Private Advisory',
        role: 'Client Advisory Desk',
        email: DARA.config.contact.email,
        phone: DARA.config.contact.phone
      };

      var defaultMsg = t('modal.agentDefaultMsg', {
        title: locProp.title,
        ref: property.referenceNumber
      });

      var html =
        '<div class="demo-notice" style="margin-bottom:1.15rem;">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div>' + t('modal.agentNotice') + '</div>' +
        '</div>' +
        '<p style="font-size:var(--text-sm);color:var(--color-charcoal-muted);margin-bottom:1rem;">' + DARA.escapeHtml(t('modal.advisorLabel')) + ' <strong>' + DARA.escapeHtml(advisor.name) + '</strong> (' + DARA.escapeHtml(advisor.role) + ')</p>' +
        '<form id="agent-contact-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-name">' + DARA.escapeHtml(t('modal.yourName')) + ' <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="ag-name" name="senderName" type="text" required placeholder="' + DARA.escapeHtml(t('modal.yourNamePh')) + '">' +
              '<span class="form-error" data-error-for="senderName"></span>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-email">' + DARA.escapeHtml(t('modal.yourEmail')) + ' <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="ag-email" name="senderEmail" type="email" required placeholder="' + DARA.escapeHtml(t('modal.emailPh')) + '">' +
              '<span class="form-error" data-error-for="senderEmail"></span>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-msg">' + DARA.escapeHtml(t('modal.message')) + ' <span class="required-mark">*</span></label>' +
              '<textarea class="form-control" id="ag-msg" name="message" rows="3" required>' + DARA.escapeHtml(defaultMsg) + '</textarea>' +
              '<span class="form-error" data-error-for="message"></span>' +
            '</div>' +
          '</div>' +
          '<div class="dara-modal__actions">' +
            '<button type="button" class="btn btn--outline btn--sm" data-modal-cancel>' + DARA.escapeHtml(t('modal.cancel')) + '</button>' +
            '<button type="submit" class="btn btn--primary btn--sm">' + DARA.escapeHtml(t('modal.sendMessage')) + '</button>' +
          '</div>' +
        '</form>';

      var instance = DARA.ui.openModal({
        eyebrow: t('modal.agentEyebrow'),
        title: t('modal.agentTitle', { name: advisor.name }),
        contentHtml: html
      });

      var form = instance.modal.querySelector('#agent-contact-form');
      instance.modal.querySelector('[data-modal-cancel]').addEventListener('click', instance.close);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        var senderName = String(data.get('senderName') || '').trim();
        var senderEmail = String(data.get('senderEmail') || '').trim();
        var message = String(data.get('message') || '').trim();

        var valid = true;
        form.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });
        form.querySelectorAll('.form-control').forEach(function (el) { el.classList.remove('is-invalid'); });

        if (senderName.length < 2) {
          valid = false;
          form.querySelector('[data-error-for="senderName"]').textContent = t('modal.errSenderName');
          form.querySelector('[name="senderName"]').classList.add('is-invalid');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
          valid = false;
          form.querySelector('[data-error-for="senderEmail"]').textContent = t('modal.errSenderEmail');
          form.querySelector('[name="senderEmail"]').classList.add('is-invalid');
        }
        if (message.length < 10) {
          valid = false;
          form.querySelector('[data-error-for="message"]').textContent = t('modal.errMessageShort');
          form.querySelector('[name="message"]').classList.add('is-invalid');
        }
        if (!valid) return;

        DARA.services.messages.create({
          senderName: senderName,
          senderEmail: senderEmail,
          subject: 'Advisor Inquiry — ' + property.title,
          propertyRef: property.referenceNumber,
          message: message
        }).then(function () {
          instance.close();
          DARA.ui.toast(t('modal.toastAgentOk'), 'success');
        });
      });
    }
  };

  function bootShell() {
    renderHeader();
    renderFooter();
    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', bootShell);
  global.addEventListener('dara:lang-changed', bootShell);
  global.addEventListener('dara:favorites-changed', syncFavoriteBadges);
})(window);
