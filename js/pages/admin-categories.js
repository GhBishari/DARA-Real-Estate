/**
 * DARA Real Estate — Admin Categories Management Controller
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var categories = [];
  var properties = [];

  function openCategoryModal(existing) {
    var isEdit = Boolean(existing);
    var t = DARA.i18n.t.bind(DARA.i18n);
    var locExisting = existing ? DARA.i18n.localizeCategory(existing) : null;

    var html =
      '<form id="category-modal-form" novalidate>' +
        '<div class="form-grid">' +
          '<div class="form-field">' +
            '<label class="form-label" for="cat-name">' + DARA.escapeHtml(t('cat.fieldName')) + ' <span class="required-mark">*</span></label>' +
            '<input class="form-control" id="cat-name" name="name" type="text" required value="' + DARA.escapeHtml(locExisting ? locExisting.name : '') + '" placeholder="' + DARA.escapeHtml(t('cat.fieldNamePh')) + '">' +
          '</div>' +
          '<div class="form-field">' +
            '<label class="form-label" for="cat-desc">' + DARA.escapeHtml(t('cat.fieldDesc')) + ' <span class="required-mark">*</span></label>' +
            '<textarea class="form-control" id="cat-desc" name="description" rows="3" required>' + DARA.escapeHtml(locExisting ? locExisting.description : '') + '</textarea>' +
          '</div>' +
        '</div>' +
        '<div class="dara-modal__actions">' +
          '<button type="button" class="btn btn--outline btn--sm" data-cat-cancel>' + DARA.escapeHtml(t('modal.cancel')) + '</button>' +
          '<button type="submit" class="btn btn--primary btn--sm">' + DARA.escapeHtml(t(isEdit ? 'cat.saveChanges' : 'cat.createBtn')) + '</button>' +
        '</div>' +
      '</form>';

    var instance = DARA.ui.openModal({
      eyebrow: t('cat.modalEyebrow'),
      title: isEdit ? t('cat.modalEditTitle', { name: locExisting.name }) : t('cat.modalAddTitle'),
      contentHtml: html
    });

    instance.modal.querySelector('[data-cat-cancel]').addEventListener('click', instance.close);
    instance.modal.querySelector('#category-modal-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target;
      var name = form.name.value.trim();
      var desc = form.description.value.trim();
      if (name.length < 2 || desc.length < 5) {
        DARA.ui.toast(t('cat.errInvalid'), 'error');
        return;
      }

      DARA.services.categories.save({
        id: existing ? existing.id : undefined,
        name: name,
        description: desc
      }).then(function () {
        instance.close();
        DARA.ui.toast(t('cat.toastSaved'), 'success');
        loadAndRender();
      });
    });
  }

  function render() {
    var tbody = document.getElementById('categories-tbody');
    if (!tbody) return;
    var t = DARA.i18n.t.bind(DARA.i18n);

    tbody.innerHTML = categories.map(function (cat) {
      var loc = DARA.i18n.localizeCategory(cat);
      var rawName = loc.rawName || cat.name;
      var propCount = properties.filter(function (p) { return p.type === rawName; }).length;
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(loc.name) + '</strong><div class="bidi-ltr" style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">/' + DARA.escapeHtml(cat.slug) + '</div></td>' +
          '<td style="max-width:380px;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(loc.description) + '</td>' +
          '<td><strong>' + propCount + '</strong></td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(cat.status) + '">' + DARA.escapeHtml(DARA.i18n.translateStatus(cat.status)) + '</span></td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<button type="button" class="icon-action-btn" data-edit-cat="' + DARA.escapeHtml(cat.id) + '" title="' + DARA.escapeHtml(t('cat.modalEditTitle', { name: loc.name })) + '" aria-label="' + DARA.escapeHtml(t('cat.modalEditTitle', { name: loc.name })) + '">' +
                '<i data-lucide="pencil" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn" data-toggle-cat="' + DARA.escapeHtml(cat.id) + '" title="' + DARA.escapeHtml(t('admProp.toggleStatusHint')) + '" aria-label="' + DARA.escapeHtml(t('admProp.toggleStatusHint')) + '">' +
                '<i data-lucide="' + (cat.status === 'Active' ? 'eye-off' : 'eye') + '" aria-hidden="true"></i>' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    DARA.refreshIcons();
  }

  function loadAndRender() {
    Promise.all([
      DARA.services.categories.list(),
      DARA.services.properties.listAll()
    ]).then(function (res) {
      categories = res[0];
      properties = res[1];
      render();
    });
  }

  function initPage() {
    loadAndRender();

    var addBtn = document.getElementById('btn-add-category');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        openCategoryModal(null);
      });
    }

    document.getElementById('categories-tbody').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-cat]');
      if (editBtn) {
        var cat = categories.find(function (c) { return c.id === editBtn.getAttribute('data-edit-cat'); });
        if (cat) openCategoryModal(cat);
        return;
      }

      var toggleBtn = e.target.closest('[data-toggle-cat]');
      if (toggleBtn) {
        DARA.services.categories.toggleStatus(toggleBtn.getAttribute('data-toggle-cat')).then(function (updated) {
          if (updated) {
            var loc = DARA.i18n.localizeCategory(updated);
            DARA.ui.toast(DARA.i18n.t('cat.toastStatus', {
              name: loc.name,
              status: DARA.i18n.translateStatus(updated.status)
            }), 'info');
            loadAndRender();
          }
        });
      }
    });

    global.addEventListener('dara:lang-changed', render);
  }

  document.addEventListener('DOMContentLoaded', function () {
    DARA.adminShell.whenAuthorized(initPage);
  });
})(window);
