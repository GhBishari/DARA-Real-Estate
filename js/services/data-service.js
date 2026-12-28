/**
 * DARA Real Estate — Modular Data Service Layer
 * Promise-based client-side data interface for public and private office views.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function resolveSeed(storageKey, seedData) {
    var stored = DARA.storage.get(storageKey, null);
    if (stored && (Array.isArray(stored) ? stored.length >= 0 : typeof stored === 'object')) {
      return stored;
    }
    var seeded = JSON.parse(JSON.stringify(seedData));
    DARA.storage.set(storageKey, seeded);
    return seeded;
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function nowLabel() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return todayISO() + ' · ' + hh + ':' + mm;
  }

  var ActivityService = {
    list: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.activities, DARA.demoActivities || []));
    },
    log: function (title, category) {
      var list = resolveSeed(DARA.config.storageKeys.activities, DARA.demoActivities || []);
      list.unshift({
        id: 'act-' + Date.now(),
        title: title,
        category: category || 'System',
        timestamp: nowLabel()
      });
      DARA.storage.set(DARA.config.storageKeys.activities, list.slice(0, 20));
      return Promise.resolve(list);
    }
  };

  var PropertyService = {
    listAll: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.properties, DARA.demoProperties || []));
    },
    listPublished: function () {
      return this.listAll().then(function (items) {
        return items.filter(function (p) { return p.status === 'Published'; });
      });
    },
    getById: function (id) {
      return this.listAll().then(function (items) {
        return items.find(function (p) { return p.id === id; }) || null;
      });
    },
    save: function (propertyData) {
      return this.listAll().then(function (items) {
        var idx = items.findIndex(function (p) { return p.id === propertyData.id; });
        var saved;
        if (idx === -1) {
          var nextNum = 101 + items.length;
          var typePrefix = {
            Villas: 'VL',
            Apartments: 'AP',
            Land: 'LN',
            Commercial: 'CM'
          }[propertyData.type] || 'PR';
          saved = Object.assign({
            id: 'prop-' + Date.now(),
            referenceNumber: propertyData.referenceNumber || ('DARA-' + typePrefix + '-' + nextNum),
            createdAt: todayISO(),
            featured: Boolean(propertyData.featured),
            advisor: {
              name: 'Layla Al-Mansoor',
              role: 'Senior Private Client Advisor',
              initials: 'LM',
              email: 'advisory@dara-realestate.example',
              phone: '+971 4 550 8420'
            }
          }, propertyData);
          items.unshift(saved);
          ActivityService.log('Added listing "' + saved.title + '" (' + saved.referenceNumber + ')', 'Property');
        } else {
          saved = Object.assign({}, items[idx], propertyData);
          items[idx] = saved;
          ActivityService.log('Updated listing "' + saved.title + '" (' + saved.referenceNumber + ')', 'Property');
        }
        DARA.storage.set(DARA.config.storageKeys.properties, items);
        return saved;
      });
    },
    toggleStatus: function (id) {
      return this.listAll().then(function (items) {
        var target = items.find(function (p) { return p.id === id; });
        if (!target) return null;
        target.status = target.status === 'Published' ? 'Draft' : 'Published';
        DARA.storage.set(DARA.config.storageKeys.properties, items);
        ActivityService.log('Changed "' + target.title + '" status to ' + target.status, 'Property');
        return target;
      });
    },
    remove: function (id) {
      return this.listAll().then(function (items) {
        var target = items.find(function (p) { return p.id === id; });
        var remaining = items.filter(function (p) { return p.id !== id; });
        DARA.storage.set(DARA.config.storageKeys.properties, remaining);
        if (target) {
          ActivityService.log('Removed listing "' + target.title + '"', 'Property');
        }
        return true;
      });
    }
  };

  var RequestService = {
    list: function () {
      var fbConfig = DARA.config && DARA.config.firebase;
      if (fbConfig && fbConfig.enabled === true) {
        if (!DARA.firebaseAdminRequests || typeof DARA.firebaseAdminRequests.list !== 'function') {
          var unavailableErr = new Error('Cloud Firestore admin requests service is unavailable.');
          unavailableErr.code = 'firebase-unavailable';
          return Promise.reject(unavailableErr);
        }
        return DARA.firebaseAdminRequests.list();
      }
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.requests, DARA.demoRequests || []));
    },
    create: function (payload) {
      var fbConfig = DARA.config && DARA.config.firebase;
      if (fbConfig && fbConfig.enabled === true) {
        if (!DARA.firestoreRequests || typeof DARA.firestoreRequests.create !== 'function') {
          var unavailableErr = new Error('Cloud Firestore submission service is unavailable.');
          unavailableErr.code = 'firebase-unavailable';
          return Promise.reject(unavailableErr);
        }
        return DARA.firestoreRequests.create(payload);
      }

      return this.list().then(function (items) {
        var record = {
          id: 'req-' + Date.now(),
          reference: 'REQ-2026-' + String(401 + items.length),
          customerName: payload.customerName,
          customerEmail: payload.customerEmail,
          customerPhone: payload.customerPhone || '',
          propertyId: payload.propertyId,
          propertyTitle: payload.propertyTitle,
          submittedAt: todayISO(),
          financingType: payload.financingType || 'Advisory Inquiry',
          status: 'New',
          notes: payload.notes || ''
        };
        items.unshift(record);
        DARA.storage.set(DARA.config.storageKeys.requests, items);
        ActivityService.log('New ownership request ' + record.reference + ' for "' + record.propertyTitle + '"', 'Request');
        return record;
      });
    },
    updateStatus: function (id, newStatus) {
      var fbConfig = DARA.config && DARA.config.firebase;
      if (fbConfig && fbConfig.enabled === true) {
        if (!DARA.firebaseAdminRequests || typeof DARA.firebaseAdminRequests.updateStatus !== 'function') {
          var unavailableErr = new Error('Cloud Firestore admin requests service is unavailable.');
          unavailableErr.code = 'firebase-unavailable';
          return Promise.reject(unavailableErr);
        }
        return DARA.firebaseAdminRequests.updateStatus(id, newStatus);
      }

      return this.list().then(function (items) {
        var target = items.find(function (r) { return r.id === id; });
        if (!target) return null;
        target.status = newStatus;
        DARA.storage.set(DARA.config.storageKeys.requests, items);
        ActivityService.log('Updated request ' + target.reference + ' to ' + newStatus, 'Request');
        return target;
      });
    }
  };

  var CustomerService = {
    list: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.customers, DARA.demoCustomers || []));
    }
  };

  var CategoryService = {
    list: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.categories, DARA.demoCategories || []));
    },
    save: function (catData) {
      return this.list().then(function (items) {
        var idx = items.findIndex(function (c) { return c.id === catData.id; });
        if (idx === -1) {
          var created = Object.assign({
            id: 'cat-' + Date.now(),
            slug: String(catData.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            status: 'Active',
            coverImage: DARA.config.fallbackImages.default
          }, catData);
          items.push(created);
          ActivityService.log('Created category "' + created.name + '"', 'Category');
          DARA.storage.set(DARA.config.storageKeys.categories, items);
          return created;
        }
        items[idx] = Object.assign({}, items[idx], catData);
        DARA.storage.set(DARA.config.storageKeys.categories, items);
        ActivityService.log('Updated category "' + items[idx].name + '"', 'Category');
        return items[idx];
      });
    },
    toggleStatus: function (id) {
      return this.list().then(function (items) {
        var target = items.find(function (c) { return c.id === id; });
        if (!target) return null;
        target.status = target.status === 'Active' ? 'Hidden' : 'Active';
        DARA.storage.set(DARA.config.storageKeys.categories, items);
        return target;
      });
    }
  };

  var MessageService = {
    list: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.messages, DARA.demoMessages || []));
    },
    create: function (payload) {
      return this.list().then(function (items) {
        var record = {
          id: 'msg-' + Date.now(),
          senderName: payload.senderName,
          senderEmail: payload.senderEmail,
          subject: payload.subject || 'General Advisory Inquiry',
          propertyRef: payload.propertyRef || 'General',
          receivedAt: todayISO(),
          status: 'Unread',
          message: payload.message
        };
        items.unshift(record);
        DARA.storage.set(DARA.config.storageKeys.messages, items);
        return record;
      });
    },
    toggleRead: function (id) {
      return this.list().then(function (items) {
        var target = items.find(function (m) { return m.id === id; });
        if (!target) return null;
        target.status = target.status === 'Unread' ? 'Read' : 'Unread';
        DARA.storage.set(DARA.config.storageKeys.messages, items);
        return target;
      });
    },
    remove: function (id) {
      return this.list().then(function (items) {
        var remaining = items.filter(function (m) { return m.id !== id; });
        DARA.storage.set(DARA.config.storageKeys.messages, remaining);
        return true;
      });
    }
  };

  var SettingsService = {
    get: function () {
      return Promise.resolve(resolveSeed(DARA.config.storageKeys.settings, DARA.demoSettings || {}));
    },
    save: function (updates) {
      return this.get().then(function (current) {
        var merged = Object.assign({}, current, updates);
        DARA.storage.set(DARA.config.storageKeys.settings, merged);
        ActivityService.log('Updated workspace preferences', 'Settings');
        return merged;
      });
    }
  };

  DARA.services = {
    properties: PropertyService,
    requests: RequestService,
    customers: CustomerService,
    categories: CategoryService,
    messages: MessageService,
    activities: ActivityService,
    settings: SettingsService
  };
})(window);
