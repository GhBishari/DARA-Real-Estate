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
    var html =
      '<form id="category-modal-form" novalidate>' +
        '<div class="form-grid">' +
          '<div class="form-field">' +
            '<label class="form-label" for="cat-name">Category Name <span class="required-mark">*</span></label>' +
            '<input class="form-control" id="cat-name" name="name" type="text" required value="' + DARA.escapeHtml(existing ? existing.name : '') + '" placeholder="e.g., Waterfront Estates">' +
          '</div>' +
          '<div class="form-field">' +
            '<label class="form-label" for="cat-desc">Editorial Description <span class="required-mark">*</span></label>' +
            '<textarea class="form-control" id="cat-desc" name="description" rows="3" required>' + DARA.escapeHtml(existing ? existing.description : '') + '</textarea>' +
          '</div>' +
        '</div>' +
        '<div class="dara-modal__actions">' +
          '<button type="button" class="btn btn--outline btn--sm" data-cat-cancel>Cancel</button>' +
          '<button type="submit" class="btn btn--primary btn--sm">' + (isEdit ? 'Save Changes' : 'Create Category') + '</button>' +
        '</div>' +
      '</form>';

    var instance = DARA.ui.openModal({
      eyebrow: 'Portfolio Taxonomy',
      title: isEdit ? 'Edit Category — ' + existing.name : 'Add Property Category',
      contentHtml: html
    });

    instance.modal.querySelector('[data-cat-cancel]').addEventListener('click', instance.close);
    instance.modal.querySelector('#category-modal-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target;
      var name = form.name.value.trim();
      var desc = form.description.value.trim();
      if (name.length < 2 || desc.length < 5) {
        DARA.ui.toast('Please enter a valid category name and description.', 'error');
        return;
      }

      DARA.services.categories.save({
        id: existing ? existing.id : undefined,
        name: name,
        description: desc
      }).then(function () {
        instance.close();
        DARA.ui.toast('Category saved locally.', 'success');
        loadAndRender();
      });
    });
  }

  function render() {
    var tbody = document.getElementById('categories-tbody');
    if (!tbody) return;

    tbody.innerHTML = categories.map(function (cat) {
      var propCount = properties.filter(function (p) { return p.type === cat.name; }).length;
      return (
        '<tr>' +
          '<td><strong>' + DARA.escapeHtml(cat.name) + '</strong><div style="font-size:var(--text-xs);color:var(--color-charcoal-muted);">/' + DARA.escapeHtml(cat.slug) + '</div></td>' +
          '<td style="max-width:380px;color:var(--color-charcoal-muted);">' + DARA.escapeHtml(cat.description) + '</td>' +
          '<td><strong>' + propCount + '</strong></td>' +
          '<td><span class="badge ' + DARA.adminShell.statusBadgeClass(cat.status) + '">' + DARA.escapeHtml(cat.status) + '</span></td>' +
          '<td>' +
            '<div class="table-actions">' +
              '<button type="button" class="icon-action-btn" data-edit-cat="' + DARA.escapeHtml(cat.id) + '" title="Edit Category" aria-label="Edit ' + DARA.escapeHtml(cat.name) + '">' +
                '<i data-lucide="pencil" aria-hidden="true"></i>' +
              '</button>' +
              '<button type="button" class="icon-action-btn" data-toggle-cat="' + DARA.escapeHtml(cat.id) + '" title="Toggle Active / Hidden" aria-label="Toggle visibility for ' + DARA.escapeHtml(cat.name) + '">' +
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

  document.addEventListener('DOMContentLoaded', function () {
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
            DARA.ui.toast('Category "' + updated.name + '" marked ' + updated.status + '.', 'info');
            loadAndRender();
          }
        });
      }
    });
  });
})(window);
