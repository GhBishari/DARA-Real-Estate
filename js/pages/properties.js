/**
 * DARA Real Estate — Properties Catalog Page Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  var state = {
    allPublished: [],
    q: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
    savedOnly: false
  };

  function readQueryParams() {
    var params = new URLSearchParams(global.location.search);
    state.q = (params.get('q') || '').trim();
    state.type = params.get('type') || '';
    state.minPrice = params.get('minPrice') || '';
    state.maxPrice = params.get('maxPrice') || '';
    state.sort = params.get('sort') || 'newest';
    state.savedOnly = params.get('saved') === '1';
  }

  function syncFormControls() {
    var searchEl = document.getElementById('filter-search');
    var typeEl = document.getElementById('filter-type');
    var minEl = document.getElementById('filter-min-price');
    var maxEl = document.getElementById('filter-max-price');
    var sortEl = document.getElementById('filter-sort');

    if (searchEl) searchEl.value = state.q;
    if (typeEl) typeEl.value = state.type;
    if (minEl) minEl.value = state.minPrice;
    if (maxEl) maxEl.value = state.maxPrice;
    if (sortEl) sortEl.value = state.sort;

    document.querySelectorAll('[data-type-chip]').forEach(function (chip) {
      var chipType = chip.getAttribute('data-type-chip');
      var active = !state.savedOnly && chipType === state.type;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var savedChip = document.getElementById('chip-saved-only');
    if (savedChip) {
      savedChip.classList.toggle('is-active', state.savedOnly);
      savedChip.setAttribute('aria-pressed', state.savedOnly ? 'true' : 'false');
    }
  }

  function applyFiltersAndRender() {
    var grid = document.getElementById('properties-grid');
    var countEl = document.getElementById('properties-count');
    if (!grid) return;

    var t = DARA.i18n.t.bind(DARA.i18n);
    var favorites = DARA.storage.getFavorites();
    var qLower = state.q.toLowerCase();
    var minVal = state.minPrice !== '' ? Number(state.minPrice) : null;
    var maxVal = state.maxPrice !== '' ? Number(state.maxPrice) : null;

    var filtered = state.allPublished.filter(function (prop) {
      if (state.savedOnly && favorites.indexOf(prop.id) === -1) return false;
      if (state.type && prop.type !== state.type) return false;

      if (qLower) {
        var ar = (DARA.arData && DARA.arData.properties && DARA.arData.properties[prop.id]) || {};
        var haystack = [
          prop.title, prop.location, prop.city, prop.referenceNumber, prop.type,
          ar.title || '', ar.location || '', ar.city || '', DARA.i18n.translateType(prop.type)
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.indexOf(qLower) === -1) return false;
      }

      if (minVal !== null && !isNaN(minVal) && prop.price < minVal) return false;
      if (maxVal !== null && !isNaN(maxVal) && prop.price > maxVal) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });

    if (countEl) {
      var label = t('catalog.countText', { shown: filtered.length, total: state.allPublished.length });
      if (state.savedOnly) label += t('catalog.countSavedSuffix');
      countEl.textContent = label;
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<div class="empty-state__icon"><i data-lucide="search-x" aria-hidden="true"></i></div>' +
          '<h2 class="empty-state__title">' + DARA.escapeHtml(t(state.savedOnly ? 'catalog.emptySavedTitle' : 'catalog.emptySearchTitle')) + '</h2>' +
          '<p class="empty-state__text">' + DARA.escapeHtml(t(state.savedOnly ? 'catalog.emptySavedText' : 'catalog.emptySearchText')) + '</p>' +
          '<button type="button" class="btn btn--primary btn--sm" id="empty-reset-btn">' + DARA.escapeHtml(t('catalog.resetAllBtn')) + '</button>' +
        '</div>';

      var resetBtn = document.getElementById('empty-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
      }
      DARA.refreshIcons();
      return;
    }

    grid.innerHTML = filtered.map(DARA.components.renderPropertyCard).join('');
    DARA.components.bindFavoriteButtons(grid);
    DARA.refreshIcons();
  }

  function resetFilters() {
    state.q = '';
    state.type = '';
    state.minPrice = '';
    state.maxPrice = '';
    state.sort = 'newest';
    state.savedOnly = false;
    syncFormControls();
    applyFiltersAndRender();
    if (global.history && global.history.replaceState) {
      global.history.replaceState(null, '', DARA.resolvePath('pages/properties.html'));
    }
  }

  function bindEvents() {
    var searchEl = document.getElementById('filter-search');
    var typeEl = document.getElementById('filter-type');
    var minEl = document.getElementById('filter-min-price');
    var maxEl = document.getElementById('filter-max-price');
    var sortEl = document.getElementById('filter-sort');
    var clearBtn = document.getElementById('filter-reset-btn');
    var form = document.getElementById('catalog-filter-form');

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        applyFiltersAndRender();
      });
    }

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.q = searchEl.value.trim();
        applyFiltersAndRender();
      });
    }

    if (typeEl) {
      typeEl.addEventListener('change', function () {
        state.type = typeEl.value;
        state.savedOnly = false;
        syncFormControls();
        applyFiltersAndRender();
      });
    }

    if (minEl) {
      minEl.addEventListener('input', function () {
        state.minPrice = minEl.value.trim();
        applyFiltersAndRender();
      });
    }

    if (maxEl) {
      maxEl.addEventListener('input', function () {
        state.maxPrice = maxEl.value.trim();
        applyFiltersAndRender();
      });
    }

    if (sortEl) {
      sortEl.addEventListener('change', function () {
        state.sort = sortEl.value;
        applyFiltersAndRender();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', resetFilters);
    }

    document.querySelectorAll('[data-type-chip]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.type = chip.getAttribute('data-type-chip') || '';
        state.savedOnly = false;
        syncFormControls();
        applyFiltersAndRender();
      });
    });

    var savedChip = document.getElementById('chip-saved-only');
    if (savedChip) {
      savedChip.addEventListener('click', function () {
        state.savedOnly = !state.savedOnly;
        syncFormControls();
        applyFiltersAndRender();
      });
    }

    global.addEventListener('dara:favorites-changed', function () {
      if (state.savedOnly) applyFiltersAndRender();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    readQueryParams();
    syncFormControls();
    bindEvents();

    DARA.services.properties.listPublished().then(function (items) {
      state.allPublished = items;
      applyFiltersAndRender();
    });
  });

  global.addEventListener('dara:lang-changed', function () {
    if (state.allPublished.length) {
      applyFiltersAndRender();
    }
  });
})(window);
