/**
 * DARA Real Estate — Application Configuration
 * Client-side configuration and modular service registry.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  DARA.config = {
    brandName: 'DARA',
    businessName: 'DARA Real Estate',
    tagline: 'Find Your Place.',
    edition: 'Client-Side Portfolio',
    dataMode: 'local-storage',
    storagePrefix: 'dara_re_v1_',
    storageKeys: {
      favorites: 'dara_re_v1_favorites',
      properties: 'dara_re_v1_demo_properties',
      requests: 'dara_re_v1_demo_requests',
      customers: 'dara_re_v1_demo_customers',
      categories: 'dara_re_v1_demo_categories',
      messages: 'dara_re_v1_demo_messages',
      activities: 'dara_re_v1_demo_activities',
      settings: 'dara_re_v1_demo_settings',
      adminSessionLabel: 'dara_re_v1_demo_admin_view'
    },
    currency: {
      code: 'USD',
      locale: 'en-US'
    },
    contact: {
      email: 'advisory@dara-realestate.example',
      phone: '+971 4 550 8420',
      address: 'Alserkal Pavilion, Suite 14, Architectural District',
      hours: 'Sunday – Friday, 9:00 AM – 6:30 PM'
    },
    fallbackImages: {
      Villas: 'assets/images/fallback-villa.svg',
      Apartments: 'assets/images/fallback-apartment.svg',
      Land: 'assets/images/fallback-land.svg',
      Commercial: 'assets/images/fallback-commercial.svg',
      default: 'assets/images/fallback-villa.svg'
    },
    firebase: {
      enabled: true,
      sdkVersion: '13.5.1',
      // Public Web App configuration (never store service account or private admin keys here).
      webConfig: {
        apiKey: 'AIzaSyDj0iX9vNJVLqe06xjt5BJGLsLP8gUbX2M',
        authDomain: 'dara-real-estate.firebaseapp.com',
        projectId: 'dara-real-estate',
        storageBucket: 'dara-real-estate.firebasestorage.app',
        messagingSenderId: '635409595248',
        appId: '1:635409595248:web:01e2f4d73e8c835ab7edb5'
      }
    }
  };

  /**
   * Format currency cleanly across public & admin views.
   * @param {number} amount
   * @returns {string}
   */
  DARA.formatCurrency = function (amount) {
    var num = Number(amount) || 0;
    return new Intl.NumberFormat(DARA.config.currency.locale, {
      style: 'currency',
      currency: DARA.config.currency.code,
      maximumFractionDigits: 0
    }).format(num);
  };

  /**
   * Format area in square meters (localized unit).
   * @param {number} area
   * @returns {string}
   */
  DARA.formatArea = function (area) {
    var num = Number(area) || 0;
    var unit = (DARA.i18n && DARA.i18n.getLang() === 'ar') ? ' \u0645\u00B2' : ' m\u00B2';
    return num.toLocaleString('en-US') + unit;
  };

  /**
   * Resolve relative root path from page metadata (`data-root` on <body>).
   * Keeps links portable across static and subpath hosting environments.
   * @param {string} relativePath
   * @returns {string}
   */
  DARA.resolvePath = function (relativePath) {
    var root = (document.body && document.body.getAttribute('data-root')) || '.';
    var cleanRoot = root.replace(/\/+$/, '');
    var cleanPath = String(relativePath || '').replace(/^\/+/, '');
    if (!cleanPath) return cleanRoot || '.';
    return cleanRoot + '/' + cleanPath;
  };
})(window);
