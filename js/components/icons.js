/**
 * DARA Real Estate — Icons, Escaping, Brand Mark & Image Fallback Utilities
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  /**
   * Escape HTML special characters before interpolating strings into HTML templates.
   * @param {string|number} str
   * @returns {string}
   */
  DARA.escapeHtml = function (str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /**
   * Inline geometric architectural monogram for DARA brand header/footer.
   * Always renders crisply even without external icon fonts or CDNs.
   * @returns {string}
   */
  DARA.getBrandMarkSvg = function () {
    return (
      '<svg class="brand-logo__mark" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect x="1.5" y="1.5" width="33" height="33" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M9 27V14L18 8L27 14V27" stroke="currentColor" stroke-width="1.5"/>' +
      '<line x1="18" y1="8" x2="18" y2="27" stroke="#A68A62" stroke-width="1.5"/>' +
      '<line x1="9" y1="27" x2="27" y2="27" stroke="currentColor" stroke-width="1.5"/>' +
      '</svg>'
    );
  };

  /**
   * Safely refresh Lucide icons if the CDN script loaded.
   */
  DARA.refreshIcons = function () {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      try {
        global.lucide.createIcons();
      } catch (err) {
        // Ignore icon rendering issues gracefully
      }
    }
  };

  /**
   * Get local SVG fallback path for a given property category.
   * @param {string} category
   * @returns {string}
   */
  DARA.getFallbackImage = function (category) {
    var map = DARA.config.fallbackImages;
    var rel = map[category] || map.default;
    return DARA.resolvePath(rel);
  };

  /**
   * Global capturing error listener for images so failed remote loads fall back
   * cleanly to category-appropriate local architectural SVG artwork.
   */
  document.addEventListener('error', function (event) {
    var target = event.target;
    if (!target || target.tagName !== 'IMG') return;
    if (target.dataset.fallbackApplied === '1') return;
    target.dataset.fallbackApplied = '1';
    var cat = target.getAttribute('data-fallback-type') || 'default';
    target.src = DARA.getFallbackImage(cat);
  }, true);
})(window);
