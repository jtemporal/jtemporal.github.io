(function () {
  function init(root) {
    var size = parseInt(root.getAttribute('data-page-size') || '4', 10);
    var list = root.querySelector('[data-load-more-list]');
    var button = root.querySelector('[data-load-more-button]');
    var nav = root.querySelector('[data-load-more-nav]');
    if (!list || !button) return;

    var items = Array.prototype.slice.call(list.children);
    if (items.length === 0) return;

    var shown = Math.min(size, items.length);

    function render() {
      for (var i = 0; i < items.length; i++) {
        items[i].hidden = i >= shown;
      }
      var allVisible = shown >= items.length;
      button.hidden = allVisible;
      if (nav) nav.hidden = allVisible;
    }

    render();
    if (shown >= items.length) return;

    button.addEventListener('click', function () {
      shown = Math.min(shown + size, items.length);
      render();
    });
  }

  function initAll() {
    var roots = document.querySelectorAll('[data-load-more]');
    for (var i = 0; i < roots.length; i++) init(roots[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
