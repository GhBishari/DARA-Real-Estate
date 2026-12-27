/**
 * DARA Real Estate — Home Page Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function parsePriceRange(rangeValue) {
    if (!rangeValue) return { min: '', max: '' };
    var parts = rangeValue.split('-');
    return {
      min: parts[0] || '',
      max: parts[1] || ''
    };
  }

  function initHeroSearch() {
    var form = document.getElementById('hero-search-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (document.getElementById('hero-location').value || '').trim();
      var type = document.getElementById('hero-type').value || '';
      var priceRange = parsePriceRange(document.getElementById('hero-price').value || '');

      var params = new URLSearchParams();
      if (q) params.set('q', q);
      if (type) params.set('type', type);
      if (priceRange.min) params.set('minPrice', priceRange.min);
      if (priceRange.max) params.set('maxPrice', priceRange.max);

      var target = DARA.resolvePath('pages/properties.html');
      var queryStr = params.toString();
      global.location.href = queryStr ? (target + '?' + queryStr) : target;
    });
  }

  function renderFeaturedProperties() {
    var grid = document.getElementById('featured-properties-grid');
    if (!grid) return;

    DARA.services.properties.listPublished().then(function (published) {
      var featured = published.filter(function (p) { return p.featured; });
      if (featured.length < 3) {
        published.forEach(function (p) {
          if (featured.length < 3 && featured.indexOf(p) === -1) {
            featured.push(p);
          }
        });
      }
      var topThree = featured.slice(0, 3);

      if (!topThree.length) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
            '<h3 class="empty-state__title">No Featured Residences Available</h3>' +
            '<p class="empty-state__text">Publish listings from the Private Office workspace or explore the full catalog.</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = topThree.map(DARA.components.renderPropertyCard).join('');
      DARA.components.bindFavoriteButtons(grid);
      DARA.refreshIcons();
    });
  }

  function renderCategories() {
    var container = document.getElementById('home-categories-grid');
    if (!container) return;

    Promise.all([
      DARA.services.categories.list(),
      DARA.services.properties.listPublished()
    ]).then(function (results) {
      var categories = results[0].filter(function (c) { return c.status === 'Active'; });
      var published = results[1];

      container.innerHTML = categories.map(function (cat) {
        var count = published.filter(function (p) { return p.type === cat.name; }).length;
        var href = DARA.resolvePath('pages/properties.html') + '?type=' + encodeURIComponent(cat.name);
        return (
          '<a href="' + href + '" class="category-tile">' +
            '<img class="category-tile__img" src="' + DARA.escapeHtml(cat.coverImage) + '" alt="' + DARA.escapeHtml(cat.name) + ' architectural category" decoding="async" data-fallback-type="' + DARA.escapeHtml(cat.name) + '">' +
            '<div class="category-tile__scrim"></div>' +
            '<div class="category-tile__content">' +
              '<p class="category-tile__count">' + count + (count === 1 ? ' Listing' : ' Listings') + '</p>' +
              '<h3 class="category-tile__title">' + DARA.escapeHtml(cat.name) + '</h3>' +
              '<p class="category-tile__desc">' + DARA.escapeHtml(cat.description) + '</p>' +
              '<span class="category-tile__cta">Explore ' + DARA.escapeHtml(cat.name) + ' <i data-lucide="arrow-right" aria-hidden="true" style="width:14px;height:14px;"></i></span>' +
            '</div>' +
          '</a>'
        );
      }).join('');

      DARA.refreshIcons();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeroSearch();
    renderFeaturedProperties();
    renderCategories();
  });
})(window);
