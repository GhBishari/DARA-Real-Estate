/**
 * DARA Real Estate — Shared Public Header, Mobile Navigation, Footer & Advisory Modals
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function getNavLinks() {
    return [
      { key: 'home', label: 'Home', href: DARA.resolvePath('index.html') },
      { key: 'properties', label: 'Properties', href: DARA.resolvePath('pages/properties.html') },
      { key: 'about', label: 'About', href: DARA.resolvePath('pages/about.html') },
      { key: 'contact', label: 'Contact', href: DARA.resolvePath('pages/contact.html') }
    ];
  }

  function renderHeader() {
    var headerHost = document.getElementById('site-header');
    if (!headerHost) return;

    var activePage = document.body.getAttribute('data-page') || 'home';
    var navLinks = getNavLinks();
    var savedCount = DARA.storage.getFavorites().length;
    var savedUrl = DARA.resolvePath('pages/properties.html') + '?saved=1';
    var exploreUrl = DARA.resolvePath('pages/properties.html');

    var linksHtml = navLinks.map(function (item) {
      var activeCls = item.key === activePage ? ' is-active' : '';
      var currentAttr = item.key === activePage ? ' aria-current="page"' : '';
      return '<li><a class="primary-nav__link' + activeCls + '" href="' + item.href + '"' + currentAttr + '>' + item.label + '</a></li>';
    }).join('');

    var mobileLinksHtml = navLinks.map(function (item) {
      var activeCls = item.key === activePage ? ' is-active' : '';
      return '<a class="mobile-nav-drawer__link' + activeCls + '" href="' + item.href + '"><span>' + item.label + '</span><i data-lucide="arrow-up-right" aria-hidden="true"></i></a>';
    }).join('');

    headerHost.className = 'site-header';
    headerHost.innerHTML =
      '<div class="container site-header__inner">' +
        '<a href="' + DARA.resolvePath('index.html') + '" class="brand-logo" aria-label="DARA Real Estate Home">' +
          DARA.getBrandMarkSvg() +
          '<span class="brand-logo__text">' +
            '<span class="brand-logo__name">DARA</span>' +
            '<span class="brand-logo__sub">Real Estate</span>' +
          '</span>' +
        '</a>' +
        '<nav class="primary-nav" aria-label="Primary Navigation">' +
          '<ul class="primary-nav__list">' + linksHtml + '</ul>' +
        '</nav>' +
        '<div class="site-header__actions">' +
          '<a href="' + savedUrl + '" class="favorites-link" aria-label="View saved favorite properties">' +
            '<i data-lucide="heart" aria-hidden="true"></i>' +
            '<span>Saved</span>' +
            '<span class="favorites-count" data-favorites-badge>' + savedCount + '</span>' +
          '</a>' +
          '<a href="' + exploreUrl + '" class="btn btn--primary btn--sm">Explore</a>' +
          '<button type="button" class="mobile-menu-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
            '<i data-lucide="menu" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</div>';

    var drawerBackdrop = document.createElement('div');
    drawerBackdrop.className = 'mobile-nav-backdrop';
    drawerBackdrop.id = 'mobile-nav-backdrop';

    var drawer = document.createElement('aside');
    drawer.className = 'mobile-nav-drawer';
    drawer.id = 'mobile-nav-drawer';
    drawer.setAttribute('aria-label', 'Mobile Navigation');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div>' +
        '<div class="mobile-nav-drawer__header">' +
          '<span class="brand-logo__name">DARA</span>' +
          '<button type="button" class="dara-modal__close" data-mobile-close aria-label="Close navigation menu">' +
            '<i data-lucide="x" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        '<nav class="mobile-nav-drawer__links">' + mobileLinksHtml + '</nav>' +
      '</div>' +
      '<div style="display:flex; flex-direction:column; gap:0.75rem;">' +
        '<a href="' + savedUrl + '" class="btn btn--outline btn--block">Saved Favorites (<span data-favorites-badge>' + savedCount + '</span>)</a>' +
        '<a href="' + DARA.resolvePath('admin/index.html') + '" class="btn btn--primary btn--block">Private Office Portal</a>' +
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
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  function renderFooter() {
    var footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    var propBase = DARA.resolvePath('pages/properties.html');

    footerHost.className = 'site-footer';
    footerHost.innerHTML =
      '<div class="container">' +
        '<div class="site-footer__grid">' +
          '<div>' +
            '<div class="brand-logo" style="margin-bottom:1rem; color: var(--color-white);">' +
              DARA.getBrandMarkSvg() +
              '<span class="brand-logo__text">' +
                '<span class="brand-logo__name" style="color:var(--color-white);">DARA</span>' +
                '<span class="brand-logo__sub" style="color:var(--color-sand);">Find Your Place.</span>' +
              '</span>' +
            '</div>' +
            '<p style="font-size:var(--text-sm); color:rgba(242,237,228,0.78); max-width:34ch; line-height:1.7;">' +
              'Curating timeless residential estates, architectural apartments, development land, and commercial flagship assets with quiet precision.' +
            '</p>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">Navigation</h3>' +
            '<ul class="site-footer__links">' +
              '<li><a href="' + DARA.resolvePath('index.html') + '">Home</a></li>' +
              '<li><a href="' + propBase + '">Properties</a></li>' +
              '<li><a href="' + DARA.resolvePath('pages/about.html') + '">About DARA</a></li>' +
              '<li><a href="' + DARA.resolvePath('pages/contact.html') + '">Contact Advisory</a></li>' +
              '<li><a href="' + DARA.resolvePath('admin/index.html') + '">Private Office</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">Portfolio</h3>' +
            '<ul class="site-footer__links">' +
              '<li><a href="' + propBase + '?type=Villas">Architectural Villas</a></li>' +
              '<li><a href="' + propBase + '?type=Apartments">Urban Apartments</a></li>' +
              '<li><a href="' + propBase + '?type=Land">Prime Land Parcels</a></li>' +
              '<li><a href="' + propBase + '?type=Commercial">Commercial Assets</a></li>' +
              '<li><a href="' + propBase + '?saved=1">Saved Favorites</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="site-footer__title">Private Office</h3>' +
            '<ul class="site-footer__links">' +
              '<li>' + DARA.escapeHtml(DARA.config.contact.address) + '</li>' +
              '<li><a href="mailto:' + DARA.escapeHtml(DARA.config.contact.email) + '">' + DARA.escapeHtml(DARA.config.contact.email) + '</a></li>' +
              '<li>' + DARA.escapeHtml(DARA.config.contact.phone) + '</li>' +
              '<li>' + DARA.escapeHtml(DARA.config.contact.hours) + '</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer__bottom">' +
          '<span>&copy; 2026 DARA Real Estate. All rights reserved. Architectural Sales &amp; Advisory.</span>' +
          '<span>Client-side portfolio edition &mdash; saved listings and inquiries remain in your local browser.</span>' +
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
      var html =
        '<div class="demo-notice" style="margin-bottom:1.25rem;">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div><strong>Browser-Local Submission:</strong> Ownership requests are validated and saved in your local browser session (accessible under Private Office Requests) without transmission to a remote server.</div>' +
        '</div>' +
        '<form id="ownership-request-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-name">Full Name <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="req-name" name="customerName" type="text" required placeholder="e.g., Nadia Al-Khouri">' +
              '<span class="form-error" data-error-for="customerName"></span>' +
            '</div>' +
            '<div class="form-grid form-grid--2">' +
              '<div class="form-field">' +
                '<label class="form-label" for="req-email">Email Address <span class="required-mark">*</span></label>' +
                '<input class="form-control" id="req-email" name="customerEmail" type="email" required placeholder="name@example.com">' +
                '<span class="form-error" data-error-for="customerEmail"></span>' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="req-phone">Telephone <span class="required-mark">*</span></label>' +
                '<input class="form-control" id="req-phone" name="customerPhone" type="tel" required placeholder="+971 50 000 0000">' +
                '<span class="form-error" data-error-for="customerPhone"></span>' +
              '</div>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-financing">Acquisition Method</label>' +
              '<select class="form-control" id="req-financing" name="financingType">' +
                '<option value="Private Cash Acquisition">Private Cash Acquisition</option>' +
                '<option value="Private Banking Facility">Private Banking Facility</option>' +
                '<option value="Family Office / Investment">Family Office / Investment</option>' +
              '</select>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="req-notes">Ownership Notes / Preferred Viewing Date</label>' +
              '<textarea class="form-control" id="req-notes" name="notes" rows="3" placeholder="Share preferred timeline or documentation requests..."></textarea>' +
            '</div>' +
          '</div>' +
          '<div class="dara-modal__actions">' +
            '<button type="button" class="btn btn--outline btn--sm" data-modal-cancel>Cancel</button>' +
            '<button type="submit" class="btn btn--primary btn--sm">Submit Ownership Request</button>' +
          '</div>' +
        '</form>';

      var instance = DARA.ui.openModal({
        eyebrow: property.referenceNumber,
        title: 'Request Ownership — ' + property.title,
        contentHtml: html
      });

      var form = instance.modal.querySelector('#ownership-request-form');
      instance.modal.querySelector('[data-modal-cancel]').addEventListener('click', instance.close);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        var name = String(data.get('customerName') || '').trim();
        var email = String(data.get('customerEmail') || '').trim();
        var phone = String(data.get('customerPhone') || '').trim();
        var financing = String(data.get('financingType') || '');
        var notes = String(data.get('notes') || '').trim();

        var valid = true;
        form.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });
        form.querySelectorAll('.form-control').forEach(function (el) { el.classList.remove('is-invalid'); });

        if (name.length < 2) {
          valid = false;
          form.querySelector('[data-error-for="customerName"]').textContent = 'Please enter your full name.';
          form.querySelector('[name="customerName"]').classList.add('is-invalid');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          valid = false;
          form.querySelector('[data-error-for="customerEmail"]').textContent = 'Please provide a valid email address.';
          form.querySelector('[name="customerEmail"]').classList.add('is-invalid');
        }
        if (phone.length < 6) {
          valid = false;
          form.querySelector('[data-error-for="customerPhone"]').textContent = 'Please provide a contact telephone number.';
          form.querySelector('[name="customerPhone"]').classList.add('is-invalid');
        }

        if (!valid) return;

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
          DARA.ui.toast('Ownership request ' + record.reference + ' recorded locally.', 'success');
        });
      });
    },

    openContactAgent: function (property) {
      var advisor = property.advisor || {
        name: 'DARA Private Advisory',
        role: 'Client Advisory Desk',
        email: DARA.config.contact.email,
        phone: DARA.config.contact.phone
      };

      var html =
        '<div class="demo-notice" style="margin-bottom:1.15rem;">' +
          '<i data-lucide="info" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
          '<div><strong>Browser-Local Inquiry:</strong> Inquiries are recorded locally in your browser session (accessible under Private Office Messages) without transmission to an external mail server.</div>' +
        '</div>' +
        '<p style="font-size:var(--text-sm);color:var(--color-charcoal-muted);margin-bottom:1rem;">Advisor: <strong>' + DARA.escapeHtml(advisor.name) + '</strong> (' + DARA.escapeHtml(advisor.role) + ')</p>' +
        '<form id="agent-contact-form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-name">Your Name <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="ag-name" name="senderName" type="text" required placeholder="Enter your full name">' +
              '<span class="form-error" data-error-for="senderName"></span>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-email">Your Email <span class="required-mark">*</span></label>' +
              '<input class="form-control" id="ag-email" name="senderEmail" type="email" required placeholder="name@example.com">' +
              '<span class="form-error" data-error-for="senderEmail"></span>' +
            '</div>' +
            '<div class="form-field">' +
              '<label class="form-label" for="ag-msg">Message <span class="required-mark">*</span></label>' +
              '<textarea class="form-control" id="ag-msg" name="message" rows="3" required>I would like to arrange a private viewing and request the architectural dossier for ' + DARA.escapeHtml(property.title) + ' (' + DARA.escapeHtml(property.referenceNumber) + ').</textarea>' +
              '<span class="form-error" data-error-for="message"></span>' +
            '</div>' +
          '</div>' +
          '<div class="dara-modal__actions">' +
            '<button type="button" class="btn btn--outline btn--sm" data-modal-cancel>Cancel</button>' +
            '<button type="submit" class="btn btn--primary btn--sm">Send Message</button>' +
          '</div>' +
        '</form>';

      var instance = DARA.ui.openModal({
        eyebrow: 'Private Advisory',
        title: 'Contact Advisor — ' + advisor.name,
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
          form.querySelector('[data-error-for="senderName"]').textContent = 'Please enter your name.';
          form.querySelector('[name="senderName"]').classList.add('is-invalid');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
          valid = false;
          form.querySelector('[data-error-for="senderEmail"]').textContent = 'Please enter a valid email.';
          form.querySelector('[name="senderEmail"]').classList.add('is-invalid');
        }
        if (message.length < 10) {
          valid = false;
          form.querySelector('[data-error-for="message"]').textContent = 'Please include a brief inquiry message (at least 10 characters).';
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
          DARA.ui.toast('Advisor inquiry recorded locally in your browser.', 'success');
        });
      });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    DARA.refreshIcons();
  });

  global.addEventListener('dara:favorites-changed', syncFavoriteBadges);
})(window);
