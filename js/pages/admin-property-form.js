/**
 * DARA Real Estate — Shared Add / Edit Property Form Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var cachedItems = [];
  var selectedEditId = null;

  function populateForm(form, prop) {
    form.querySelector('[name="title"]').value = prop.title || '';
    form.querySelector('[name="referenceNumber"]').value = prop.referenceNumber || '';
    form.querySelector('[name="type"]').value = prop.type || 'Villas';
    form.querySelector('[name="status"]').value = prop.status || 'Published';
    form.querySelector('[name="location"]').value = prop.location || '';
    form.querySelector('[name="city"]').value = prop.city || '';
    form.querySelector('[name="price"]').value = prop.price || '';
    form.querySelector('[name="area"]').value = prop.area || '';
    form.querySelector('[name="bedrooms"]').value = prop.bedrooms !== null && prop.bedrooms !== undefined ? prop.bedrooms : '';
    form.querySelector('[name="bathrooms"]').value = prop.bathrooms !== null && prop.bathrooms !== undefined ? prop.bathrooms : '';
    form.querySelector('[name="yearBuilt"]').value = prop.yearBuilt || '';
    form.querySelector('[name="mainImage"]').value = prop.mainImage || '';
    form.querySelector('[name="summary"]').value = prop.summary || '';
    form.querySelector('[name="description"]').value = prop.description || '';
    form.querySelector('[name="amenities"]').value = (prop.amenities || []).join(', ');
    form.querySelector('[name="featured"]').checked = Boolean(prop.featured);
    updatePreview(prop.mainImage, prop.type);
  }

  function updatePreview(url, category) {
    var img = document.getElementById('property-image-preview');
    if (!img) return;
    img.dataset.fallbackApplied = '';
    img.setAttribute('data-fallback-type', category || 'Villas');
    img.src = url && url.trim() ? url.trim() : DARA.getFallbackImage(category || 'Villas');
  }

  function setError(form, name, msg) {
    var input = form.querySelector('[name="' + name + '"]');
    var err = form.querySelector('[data-error-for="' + name + '"]');
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  function renderEditSelector() {
    var selector = document.getElementById('edit-property-selector');
    if (!selector || !cachedItems.length) return;
    selector.innerHTML = cachedItems.map(function (p) {
      var loc = DARA.i18n.localizeProperty(p);
      return '<option value="' + DARA.escapeHtml(p.id) + '"' + (p.id === selectedEditId ? ' selected' : '') + '>' +
        DARA.escapeHtml(p.referenceNumber + ' — ' + loc.title) +
      '</option>';
    }).join('');
  }

  function initPage() {
    var form = document.getElementById('admin-property-form');
    if (!form) return;

    var mode = form.getAttribute('data-mode') || 'add';
    var selectorWrap = document.getElementById('edit-property-selector-wrap');
    var selector = document.getElementById('edit-property-selector');

    var mainImageInput = form.querySelector('[name="mainImage"]');
    var typeSelect = form.querySelector('[name="type"]');

    if (mainImageInput) {
      mainImageInput.addEventListener('input', function () {
        updatePreview(mainImageInput.value, typeSelect.value);
      });
    }
    if (typeSelect) {
      typeSelect.addEventListener('change', function () {
        updatePreview(mainImageInput.value, typeSelect.value);
      });
    }

    if (mode === 'edit') {
      var params = new URLSearchParams(global.location.search);
      var requestedId = params.get('id');

      DARA.services.properties.listAll().then(function (items) {
        if (!items.length) return;
        cachedItems = items;
        var chosen = requestedId ? items.find(function (p) { return p.id === requestedId; }) : items[0];
        if (!chosen) chosen = items[0];
        selectedEditId = chosen.id;
        populateForm(form, chosen);

        if (selectorWrap && selector) {
          selectorWrap.style.display = 'block';
          renderEditSelector();

          selector.addEventListener('change', function () {
            var next = items.find(function (p) { return p.id === selector.value; });
            if (next) {
              selectedEditId = next.id;
              populateForm(form, next);
            }
          });
        }
      });
    } else {
      updatePreview('', 'Villas');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = DARA.i18n.t.bind(DARA.i18n);
      var data = new FormData(form);
      var title = String(data.get('title') || '').trim();
      var type = String(data.get('type') || '');
      var location = String(data.get('location') || '').trim();
      var city = String(data.get('city') || '').trim();
      var price = Number(data.get('price'));
      var area = Number(data.get('area'));
      var bedroomsRaw = String(data.get('bedrooms') || '').trim();
      var bathroomsRaw = String(data.get('bathrooms') || '').trim();
      var yearRaw = String(data.get('yearBuilt') || '').trim();
      var mainImage = String(data.get('mainImage') || '').trim();
      var summary = String(data.get('summary') || '').trim();
      var description = String(data.get('description') || '').trim();
      var amenitiesRaw = String(data.get('amenities') || '').trim();

      ['title', 'location', 'price', 'area', 'description'].forEach(function (k) {
        setError(form, k, '');
      });

      var valid = true;
      if (title.length < 3) {
        setError(form, 'title', t('propForm.errTitle'));
        valid = false;
      }
      if (location.length < 2) {
        setError(form, 'location', t('propForm.errLocation'));
        valid = false;
      }
      if (!price || price <= 0) {
        setError(form, 'price', t('propForm.errPrice'));
        valid = false;
      }
      if (!area || area <= 0) {
        setError(form, 'area', t('propForm.errArea'));
        valid = false;
      }
      if (description.length < 15) {
        setError(form, 'description', t('propForm.errDesc'));
        valid = false;
      }

      if (!valid) {
        DARA.ui.toast(t('propForm.toastInvalid'), 'error');
        return;
      }

      var resolvedImg = mainImage || DARA.getFallbackImage(type);
      var amenities = amenitiesRaw
        ? amenitiesRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
        : ['Curated Architectural Design'];

      var payload = {
        id: mode === 'edit' ? selectedEditId : undefined,
        referenceNumber: String(data.get('referenceNumber') || '').trim() || undefined,
        title: title,
        type: type,
        status: String(data.get('status') || 'Published'),
        location: location,
        city: city || 'Architectural District',
        price: price,
        area: area,
        bedrooms: bedroomsRaw !== '' ? Number(bedroomsRaw) : null,
        bathrooms: bathroomsRaw !== '' ? Number(bathroomsRaw) : null,
        yearBuilt: yearRaw !== '' ? Number(yearRaw) : null,
        mainImage: resolvedImg,
        gallery: [resolvedImg],
        summary: summary || description.slice(0, 120),
        description: description,
        amenities: amenities,
        featured: Boolean(form.querySelector('[name="featured"]').checked)
      };

      DARA.services.properties.save(payload).then(function (saved) {
        DARA.ui.toast(
          t(mode === 'edit' ? 'propForm.toastUpdated' : 'propForm.toastSaved', { title: saved.title }),
          'success'
        );
        setTimeout(function () {
          global.location.href = 'properties.html';
        }, 650);
      });
    });

    global.addEventListener('dara:lang-changed', renderEditSelector);
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(initPage);
  });
})(window);
