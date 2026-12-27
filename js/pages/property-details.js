/**
 * DARA Real Estate — Property Details Page Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  var currentProperty = null;
  var publishedList = [];
  var galleryImages = [];
  var activeIndex = 0;
  var keyBound = false;

  function updateGalleryFrame(index) {
    if (!galleryImages.length) return;
    activeIndex = (index + galleryImages.length) % galleryImages.length;

    var locProp = DARA.i18n.localizeProperty(currentProperty);
    var mainImg = document.getElementById('gallery-main-img');
    var counter = document.getElementById('gallery-counter');
    if (mainImg) {
      mainImg.dataset.fallbackApplied = '';
      mainImg.src = galleryImages[activeIndex];
      mainImg.alt = DARA.i18n.t('details.photoAlt', { title: locProp.title, num: activeIndex + 1 });
    }
    if (counter) {
      counter.textContent = (activeIndex + 1) + ' / ' + galleryImages.length;
    }

    document.querySelectorAll('.details-gallery__thumb').forEach(function (thumb, idx) {
      thumb.classList.toggle('is-active', idx === activeIndex);
      thumb.setAttribute('aria-current', idx === activeIndex ? 'true' : 'false');
    });
  }

  function renderSpecifications(property, locProp) {
    var t = DARA.i18n.t.bind(DARA.i18n);
    var specs = [];
    specs.push({ label: t('spec.category'), value: DARA.i18n.translateType(property.type) });
    specs.push({ label: t('spec.area'), value: DARA.formatArea(property.area) });
    if (property.bedrooms !== null && property.bedrooms !== undefined) {
      specs.push({ label: t('spec.bedrooms'), value: String(property.bedrooms) });
    }
    if (property.bathrooms !== null && property.bathrooms !== undefined) {
      specs.push({ label: t('spec.bathrooms'), value: String(property.bathrooms) });
    }
    if (property.yearBuilt) {
      specs.push({ label: t('spec.yearBuilt'), value: String(property.yearBuilt) });
    }

    if (locProp.specifications) {
      Object.keys(locProp.specifications).forEach(function (key) {
        specs.push({
          label: t('spec.' + key) === ('spec.' + key) ? key : t('spec.' + key),
          value: locProp.specifications[key]
        });
      });
    }

    return specs.map(function (item) {
      return (
        '<div class="spec-item">' +
          '<div class="spec-item__label">' + DARA.escapeHtml(item.label) + '</div>' +
          '<div class="spec-item__value">' + DARA.escapeHtml(item.value) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderNotFound() {
    var root = document.getElementById('property-details-root');
    if (!root) return;
    var t = DARA.i18n.t.bind(DARA.i18n);

    root.innerHTML =
      '<div class="container section">' +
        '<div class="empty-state">' +
          '<div class="empty-state__icon"><i data-lucide="building-2" aria-hidden="true"></i></div>' +
          '<h1 class="empty-state__title">' + DARA.escapeHtml(t('details.notFoundTitle')) + '</h1>' +
          '<p class="empty-state__text">' + DARA.escapeHtml(t('details.notFoundText')) + '</p>' +
          '<a href="' + DARA.resolvePath('pages/properties.html') + '" class="btn btn--primary btn--sm">' + DARA.escapeHtml(t('details.backToCatalog')) + '</a>' +
        '</div>' +
      '</div>';
    DARA.refreshIcons();
  }

  function renderProperty(property, allPublished, preserveIndex) {
    currentProperty = property;
    publishedList = allPublished;
    galleryImages = (property.gallery && property.gallery.length) ? property.gallery.slice() : [property.mainImage];
    if (!preserveIndex) activeIndex = 0;

    var t = DARA.i18n.t.bind(DARA.i18n);
    var locProp = DARA.i18n.localizeProperty(property);
    var typeLabel = DARA.i18n.translateType(property.type);

    document.title = locProp.title + ' — ' + t('brand.fullName');

    var isFav = DARA.storage.isFavorite(property.id);
    var advisor = locProp.advisor || {
      name: 'DARA Private Advisory',
      role: 'Client Advisory Desk',
      initials: 'DA',
      email: DARA.config.contact.email,
      phone: DARA.config.contact.phone
    };

    var thumbsHtml = galleryImages.map(function (imgUrl, idx) {
      return (
        '<button type="button" class="details-gallery__thumb' + (idx === activeIndex ? ' is-active' : '') + '" data-gallery-idx="' + idx + '" aria-label="' + DARA.escapeHtml(t('details.thumbLabel', { num: idx + 1 })) + '">' +
          '<img src="' + DARA.escapeHtml(imgUrl) + '" alt="' + DARA.escapeHtml(locProp.title) + ' ' + (idx + 1) + '" data-fallback-type="' + DARA.escapeHtml(property.type) + '">' +
        '</button>'
      );
    }).join('');

    var amenitiesHtml = (locProp.amenities || []).map(function (amenity) {
      return (
        '<li class="amenities-list__item">' +
          '<i data-lucide="check" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(amenity) + '</span>' +
        '</li>'
      );
    }).join('');

    var root = document.getElementById('property-details-root');
    root.innerHTML =
      '<section class="page-banner" style="padding-block: 2.25rem;">' +
        '<div class="container">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb">' +
            '<a href="' + DARA.resolvePath('index.html') + '">' + DARA.escapeHtml(t('nav.home')) + '</a>' +
            '<span aria-hidden="true">/</span>' +
            '<a href="' + DARA.resolvePath('pages/properties.html') + '">' + DARA.escapeHtml(t('nav.properties')) + '</a>' +
            '<span aria-hidden="true">/</span>' +
            '<a href="' + DARA.resolvePath('pages/properties.html') + '?type=' + encodeURIComponent(property.type) + '">' + DARA.escapeHtml(typeLabel) + '</a>' +
            '<span aria-hidden="true">/</span>' +
            '<span aria-current="page" class="bidi-ltr">' + DARA.escapeHtml(property.referenceNumber) + '</span>' +
          '</nav>' +
          '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:1.5rem;flex-wrap:wrap;">' +
            '<div>' +
              '<span class="badge badge--gold" style="margin-bottom:0.75rem;">' + DARA.escapeHtml(typeLabel) + ' · <span class="bidi-ltr">' + DARA.escapeHtml(property.referenceNumber) + '</span></span>' +
              '<h1 class="page-banner__title" style="margin-top:0;">' + DARA.escapeHtml(locProp.title) + '</h1>' +
              '<p class="property-card__location" style="margin-top:0.65rem;margin-bottom:0;font-size:1rem;">' +
                '<i data-lucide="map-pin" aria-hidden="true"></i>' +
                '<span>' + DARA.escapeHtml(locProp.location) + (DARA.i18n.isRTL() ? '، ' : ', ') + DARA.escapeHtml(locProp.city) + '</span>' +
              '</p>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:0.85rem;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn--outline btn--sm' + (isFav ? ' is-favorited' : '') + '" id="details-favorite-btn" aria-pressed="' + (isFav ? 'true' : 'false') + '">' +
                '<i data-lucide="heart" aria-hidden="true"></i>' +
                '<span>' + DARA.escapeHtml(t(isFav ? 'details.savedBtn' : 'details.saveBtn')) + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section" style="padding-top: 2.5rem;">' +
        '<div class="container">' +
          '<div class="details-gallery">' +
            '<div class="details-gallery__stage">' +
              '<img id="gallery-main-img" src="' + DARA.escapeHtml(galleryImages[activeIndex]) + '" alt="' + DARA.escapeHtml(locProp.title) + '" data-fallback-type="' + DARA.escapeHtml(property.type) + '">' +
              (galleryImages.length > 1
                ? '<button type="button" class="details-gallery__nav details-gallery__nav--prev" id="gallery-prev" aria-label="' + DARA.escapeHtml(t('details.prevPhoto')) + '"><i data-lucide="chevron-left" aria-hidden="true"></i></button>' +
                  '<button type="button" class="details-gallery__nav details-gallery__nav--next" id="gallery-next" aria-label="' + DARA.escapeHtml(t('details.nextPhoto')) + '"><i data-lucide="chevron-right" aria-hidden="true"></i></button>'
                : '') +
              '<span class="details-gallery__counter bidi-ltr" id="gallery-counter">' + (activeIndex + 1) + ' / ' + galleryImages.length + '</span>' +
            '</div>' +
            (galleryImages.length > 1 ? '<div class="details-gallery__thumbs">' + thumbsHtml + '</div>' : '') +
          '</div>' +

          '<div class="details-layout">' +
            '<div>' +
              '<article class="details-block">' +
                '<span class="eyebrow" style="margin-bottom:0.5rem;">' + DARA.escapeHtml(t('details.overviewEyebrow')) + '</span>' +
                '<h2 class="details-block__heading">' + DARA.escapeHtml(t('details.narrativeHeading')) + '</h2>' +
                '<p style="font-size:1.05rem;line-height:1.8;color:var(--color-charcoal);margin-bottom:1rem;">' + DARA.escapeHtml(locProp.summary) + '</p>' +
                '<p style="line-height:1.8;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(locProp.description) + '</p>' +
              '</article>' +

              '<article class="details-block">' +
                '<span class="eyebrow" style="margin-bottom:0.5rem;">' + DARA.escapeHtml(t('details.specsEyebrow')) + '</span>' +
                '<h2 class="details-block__heading">' + DARA.escapeHtml(t('details.specsHeading')) + '</h2>' +
                '<div class="specs-grid">' + renderSpecifications(property, locProp) + '</div>' +
              '</article>' +

              '<article class="details-block">' +
                '<span class="eyebrow" style="margin-bottom:0.5rem;">' + DARA.escapeHtml(t('details.amenitiesEyebrow')) + '</span>' +
                '<h2 class="details-block__heading">' + DARA.escapeHtml(t('details.amenitiesHeading')) + '</h2>' +
                '<ul class="amenities-list">' + amenitiesHtml + '</ul>' +
              '</article>' +
            '</div>' +

            '<aside class="advisor-card" aria-label="Acquisition Actions">' +
              '<span class="eyebrow" style="margin-bottom:0.5rem;">' + DARA.escapeHtml(t('details.valuationEyebrow')) + '</span>' +
              '<div class="advisor-card__price bidi-ltr">' + DARA.escapeHtml(DARA.formatCurrency(property.price)) + '</div>' +
              '<div class="advisor-card__ref">' + DARA.escapeHtml(t('details.refPrefix')) + ' <span class="bidi-ltr">' + DARA.escapeHtml(property.referenceNumber) + '</span></div>' +
              '<div class="advisor-card__actions">' +
                '<button type="button" class="btn btn--primary btn--lg btn--block" id="btn-request-ownership">' +
                  '<i data-lucide="file-check-2" aria-hidden="true"></i>' +
                  '<span>' + DARA.escapeHtml(t('details.requestBtn')) + '</span>' +
                '</button>' +
                '<button type="button" class="btn btn--outline btn--lg btn--block" id="btn-contact-agent">' +
                  '<i data-lucide="message-square" aria-hidden="true"></i>' +
                  '<span>' + DARA.escapeHtml(t('details.contactBtn')) + '</span>' +
                '</button>' +
              '</div>' +
              '<div class="advisor-profile">' +
                '<div class="advisor-profile__initials" aria-hidden="true">' + DARA.escapeHtml(advisor.initials) + '</div>' +
                '<div>' +
                  '<div style="font-weight:600;font-size:var(--text-sm);">' + DARA.escapeHtml(advisor.name) + '</div>' +
                  '<div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">' + DARA.escapeHtml(advisor.role) + '</div>' +
                  '<div style="font-size:var(--text-xs);color:var(--color-gold-accessible);margin-top:2px;"><span class="bidi-ltr">' + DARA.escapeHtml(advisor.phone) + '</span></div>' +
                '</div>' +
              '</div>' +
              '<div class="demo-notice" style="margin-top:1.25rem;">' +
                '<i data-lucide="info" aria-hidden="true" style="width:15px;height:15px;flex-shrink:0;margin-top:2px;color:var(--color-gold-accessible);"></i>' +
                '<div>' + DARA.escapeHtml(t((DARA.config.firebase && DARA.config.firebase.enabled === true) ? 'details.cloudRequestNotice' : 'details.localNotice')) + '</div>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--white" aria-labelledby="related-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div class="section-header__copy">' +
              '<span class="eyebrow">' + DARA.escapeHtml(t('details.relatedEyebrow')) + '</span>' +
              '<h2 class="section-heading" id="related-heading">' + DARA.escapeHtml(t('details.relatedHeading')) + '</h2>' +
            '</div>' +
            '<a href="' + DARA.resolvePath('pages/properties.html') + '" class="btn btn--outline btn--sm">' + DARA.escapeHtml(t('details.viewFullPortfolio')) + '</a>' +
          '</div>' +
          '<div class="property-grid" id="related-properties-grid"></div>' +
        '</div>' +
      '</section>';

    var sameType = allPublished.filter(function (p) { return p.id !== property.id && p.type === property.type; });
    var otherType = allPublished.filter(function (p) { return p.id !== property.id && p.type !== property.type; });
    var related = sameType.concat(otherType).slice(0, 3);
    var relatedGrid = document.getElementById('related-properties-grid');
    if (relatedGrid) {
      relatedGrid.innerHTML = related.map(DARA.components.renderPropertyCard).join('');
      DARA.components.bindFavoriteButtons(relatedGrid);
    }

    var prevBtn = document.getElementById('gallery-prev');
    var nextBtn = document.getElementById('gallery-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { updateGalleryFrame(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { updateGalleryFrame(activeIndex + 1); });

    document.querySelectorAll('.details-gallery__thumb').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateGalleryFrame(Number(btn.getAttribute('data-gallery-idx')));
      });
    });

    if (!keyBound) {
      keyBound = true;
      document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') updateGalleryFrame(DARA.i18n.isRTL() ? activeIndex + 1 : activeIndex - 1);
        if (e.key === 'ArrowRight') updateGalleryFrame(DARA.i18n.isRTL() ? activeIndex - 1 : activeIndex + 1);
      });
    }

    var favBtn = document.getElementById('details-favorite-btn');
    if (favBtn) {
      favBtn.addEventListener('click', function () {
        var res = DARA.storage.toggleFavorite(property.id);
        favBtn.classList.toggle('is-favorited', res.added);
        favBtn.setAttribute('aria-pressed', res.added ? 'true' : 'false');
        favBtn.querySelector('span').textContent = DARA.i18n.t(res.added ? 'details.savedBtn' : 'details.saveBtn');
        DARA.ui.toast(
          DARA.i18n.t(res.added ? 'toast.favAdded' : 'toast.favRemoved'),
          res.added ? 'success' : 'info'
        );
      });
    }

    document.getElementById('btn-request-ownership').addEventListener('click', function () {
      DARA.publicModals.openOwnershipRequest(property);
    });

    document.getElementById('btn-contact-agent').addEventListener('click', function () {
      DARA.publicModals.openContactAgent(property);
    });

    DARA.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var params = new URLSearchParams(global.location.search);
    var propId = params.get('id');

    DARA.services.properties.listAll().then(function (allItems) {
      var published = allItems.filter(function (p) { return p.status === 'Published'; });
      var target = propId
        ? allItems.find(function (p) { return p.id === propId; })
        : null;

      if (!target) {
        renderNotFound();
        return;
      }
      renderProperty(target, published, false);
    });
  });

  global.addEventListener('dara:lang-changed', function () {
    if (currentProperty) {
      renderProperty(currentProperty, publishedList, true);
    } else {
      renderNotFound();
    }
  });
})(window);
