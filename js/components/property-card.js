/**
 * DARA Real Estate — Reusable Property Card & Favorites Interaction Component
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function buildMetaItems(property, locProp) {
    var items = [];
    if (property.bedrooms !== null && property.bedrooms !== undefined) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="bed-double" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(DARA.i18n.t('card.beds', { n: property.bedrooms })) + '</span>' +
        '</span>'
      );
    }
    if (property.bathrooms !== null && property.bathrooms !== undefined) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="bath" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(DARA.i18n.t('card.baths', { n: property.bathrooms })) + '</span>' +
        '</span>'
      );
    }
    items.push(
      '<span class="property-card__meta-item">' +
        '<i data-lucide="maximize-2" aria-hidden="true"></i>' +
        '<span>' + DARA.escapeHtml(DARA.formatArea(property.area)) + '</span>' +
      '</span>'
    );

    if ((property.type === 'Land' || property.type === 'Commercial') && locProp.specifications && locProp.specifications.zoning) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="compass" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(locProp.specifications.zoning) + '</span>' +
        '</span>'
      );
    }
    return items.join('');
  }

  DARA.components = DARA.components || {};

  DARA.components.renderPropertyCard = function (property) {
    var locProp = DARA.i18n.localizeProperty(property);
    var detailUrl = DARA.resolvePath('pages/property-details.html') + '?id=' + encodeURIComponent(property.id);
    var isFav = DARA.storage.isFavorite(property.id);
    var favLabel = isFav
      ? DARA.i18n.t('card.unsaveLabel', { title: locProp.title })
      : DARA.i18n.t('card.saveLabel', { title: locProp.title });
    var typeLabel = DARA.i18n.translateType(property.type);

    return (
      '<article class="property-card" data-property-id="' + DARA.escapeHtml(property.id) + '">' +
        '<div class="property-card__media">' +
          '<a href="' + detailUrl + '" aria-label="' + DARA.escapeHtml(DARA.i18n.t('card.viewFor', { title: locProp.title })) + '">' +
            '<img class="property-card__img" src="' + DARA.escapeHtml(property.mainImage) + '" alt="' + DARA.escapeHtml(locProp.title) + ' — ' + DARA.escapeHtml(locProp.location) + '" decoding="async" data-fallback-type="' + DARA.escapeHtml(property.type) + '">' +
          '</a>' +
          '<div class="property-card__overlay">' +
            '<span class="property-card__type">' + DARA.escapeHtml(typeLabel) + '</span>' +
            '<button type="button" class="favorite-btn' + (isFav ? ' is-favorited' : '') + '" data-favorite-id="' + DARA.escapeHtml(property.id) + '" aria-pressed="' + (isFav ? 'true' : 'false') + '" aria-label="' + DARA.escapeHtml(favLabel) + '">' +
              '<i data-lucide="heart" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="property-card__body">' +
          '<div class="property-card__price-row">' +
            '<span class="property-card__price bidi-ltr">' + DARA.escapeHtml(DARA.formatCurrency(property.price)) + '</span>' +
            '<span class="property-card__ref bidi-ltr">' + DARA.escapeHtml(property.referenceNumber) + '</span>' +
          '</div>' +
          '<h3 class="property-card__title">' +
            '<a href="' + detailUrl + '">' + DARA.escapeHtml(locProp.title) + '</a>' +
          '</h3>' +
          '<p class="property-card__location">' +
            '<i data-lucide="map-pin" aria-hidden="true"></i>' +
            '<span>' + DARA.escapeHtml(locProp.location) + (DARA.i18n.isRTL() ? '، ' : ', ') + DARA.escapeHtml(locProp.city) + '</span>' +
          '</p>' +
          '<div class="property-card__meta">' +
            buildMetaItems(property, locProp) +
          '</div>' +
        '</div>' +
        '<div class="property-card__footer">' +
          '<a href="' + detailUrl + '" class="btn btn--outline btn--sm btn--block">' +
            '<span>' + DARA.escapeHtml(DARA.i18n.t('card.viewDetails')) + '</span>' +
            '<i data-lucide="arrow-right" aria-hidden="true"></i>' +
          '</a>' +
        '</div>' +
      '</article>'
    );
  };

  DARA.components.bindFavoriteButtons = function (container) {
    if (!container || container.dataset.favBound === '1') return;
    container.dataset.favBound = '1';

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-favorite-id]');
      if (!btn) return;
      var propId = btn.getAttribute('data-favorite-id');
      var res = DARA.storage.toggleFavorite(propId);
      btn.classList.toggle('is-favorited', res.added);
      btn.setAttribute('aria-pressed', res.added ? 'true' : 'false');
      DARA.ui.toast(
        DARA.i18n.t(res.added ? 'toast.favAdded' : 'toast.favRemoved'),
        res.added ? 'success' : 'info'
      );
    });
  };
})(window);
