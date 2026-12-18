// Tools dropdown: tap/click to open and close, tap outside or press Escape to close.
// Desktop mouse users still get the hover menu (hover styles only apply on
// devices that really support hover, see tailwind `hoverOnlyWhenSupported`).
(function () {
  document.querySelectorAll('header .group').forEach(function (group) {
    var btn = group.querySelector('button');
    var menu = group.querySelector('div.absolute');
    if (!btn || !menu) return;
    var arrow = btn.querySelector('svg');
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');

    function setOpen(open) {
      menu.style.opacity = open ? '1' : '';
      menu.style.visibility = open ? 'visible' : '';
      if (arrow) arrow.style.transform = open ? 'rotate(180deg)' : '';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    // pointerdown also fires on iOS for taps on plain page areas, where click doesn't
    document.addEventListener('pointerdown', function (e) {
      if (!group.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  });
})();
