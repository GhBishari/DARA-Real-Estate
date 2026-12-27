/**
 * DARA Real Estate — Safe LocalStorage Service
 * Persists saved favorite properties and local browser workspace records.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  DARA.storage = {
    get: function (key, fallback) {
      try {
        var raw = global.localStorage.getItem(key);
        return raw === null ? clone(fallback) : safeParse(raw, clone(fallback));
      } catch (err) {
        return clone(fallback);
      }
    },

    set: function (key, value) {
      try {
        global.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    },

    remove: function (key) {
      try {
        global.localStorage.removeItem(key);
      } catch (err) {
        // Ignore storage errors in restricted browsing contexts
      }
    },

    getFavorites: function () {
      var list = this.get(DARA.config.storageKeys.favorites, []);
      return Array.isArray(list) ? list : [];
    },

    isFavorite: function (propertyId) {
      return this.getFavorites().indexOf(propertyId) !== -1;
    },

    toggleFavorite: function (propertyId) {
      var list = this.getFavorites();
      var idx = list.indexOf(propertyId);
      var added;
      if (idx === -1) {
        list.push(propertyId);
        added = true;
      } else {
        list.splice(idx, 1);
        added = false;
      }
      this.set(DARA.config.storageKeys.favorites, list);
      global.dispatchEvent(new CustomEvent('dara:favorites-changed', {
        detail: { count: list.length, propertyId: propertyId, added: added }
      }));
      return { added: added, count: list.length };
    },

    resetAllDemoData: function () {
      var keys = DARA.config.storageKeys;
      this.remove(keys.properties);
      this.remove(keys.requests);
      this.remove(keys.customers);
      this.remove(keys.categories);
      this.remove(keys.messages);
      this.remove(keys.activities);
      this.remove(keys.settings);
    }
  };
})(window);
