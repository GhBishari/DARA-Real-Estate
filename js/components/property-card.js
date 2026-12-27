/**
 * DARA Real Estate — Reusable Property Card & Favorites Interaction Component
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function buildMetaItems(property) {
    var items = [];
    if (property.bedrooms !== null && property.bedrooms !== undefined) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="bed-double" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(property.bedrooms) + ' Beds</span>' +
        '</span>'
      );
    }
    if (property.bathrooms !== null && property.bathrooms !== undefined) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="bath" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(property.bathrooms) + ' Baths</span>' +
        '</span>'
      );
    }
    items.push(
      '<span class="property-card__meta-item">' +
        '<i data-lucide="maximize-2" aria-hidden="true"></i>' +
        '<span>' + DARA.escapeHtml(DARA.formatArea(property.area)) + '</span>' +
      '</span>'
    );

    if ((property.type === 'Land' || property.type === 'Commercial') && property.specifications && property.specifications.zoning) {
      items.push(
        '<span class="property-card__meta-item">' +
          '<i data-lucide="compass" aria-hidden="true"></i>' +
          '<span>' + DARA.escapeHtml(property.specifications.zoning) + '</span>' +
        '</span>'
      );
    }
    return items.join('');
  }

  DARA.components = DARA.components || {};

  DARA.components.renderPropertyCard = function (property) {
    var detailUrl = DARA.resolvePath('pages/property-details.html') + '?id=' + encodeURIComponent(property.id);
    var isFav = DARA.storage.isFavorite(property.id);
    var favLabel = isFav ? 'Remove ' + property.title + ' from saved properties' : 'Save ' + property.title + ' to favorites';

    return (
      '<article class="property-card" data-property-id="' + DARA.escapeHtml(property.id) + '">' +
        '<div class="property-card__media">' +
          '<a href="' + detailUrl + '" aria-label="View details for ' + DARA.escapeHtml(property.title) + '">' +
            '<img class="property-card__img" src="' + DARA.escapeHtml(property.mainImage) + '" alt="' + DARA.escapeHtml(property.title) + ' — ' + DARA.escapeHtml(property.location) + '" decoding="async" data-fallback-type="' + DARA.escapeHtml(property.type) + '">' +
          '</a>' +
          '<div class="property-card__overlay">' +
            '<span class="property-card__type">' + DARA.escapeHtml(property.type) + '</span>' +
            '<button type="button" class="favorite-btn' + (isFav ? ' is-favorited' : '') + '" data-favorite-id="' + DARA.escapeHtml(property.id) + '" aria-pressed="' + (isFav ? 'true' : 'false') + '" aria-label="' + DARA.escapeHtml(favLabel) + '">' +
              '<i data-lucide="heart" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="property-card__body">' +
          '<div class="property-card__price-row">' +
            '<span class="property-card__price">' + DARA.escapeHtml(DARA.formatCurrency(property.price)) + '</span>' +
            '<span class="property-card__ref">' + DARA.escapeHtml(property.referenceNumber) + '</span>' +
          '</div>' +
          '<h3 class="property-card__title">' +
            '<a href="' + detailUrl + '">' + DARA.escapeHtml(property.title) + '</a>' +
          '</h3>' +
          '<p class="property-card__location">' +
            '<i data-lucide="map-pin" aria-hidden="true"></i>' +
            '<span>' + DARA.escapeHtml(property.location) + ', ' + DARA.escapeHtml(property.city) + '</span>' +
          '</p>' +
          '<div class="property-card__meta">' +
            buildMetaItems(property) +
          '</div>' +
        '</div>' +
        '<div class="property-card__footer">' +
          '<a href="' + detailUrl + '" class="btn btn--outline btn--sm btn--block">' +
            '<span>View Details</span>' +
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
        res.added ? 'Saved property to your browser favorites.' : 'Removed property from saved favorites.',
        res.added ? 'success' : 'info'
      );
    });
  };
})(window);
