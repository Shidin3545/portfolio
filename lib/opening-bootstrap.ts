// Runs before the homepage is painted. The server-rendered page is always present.
export const openingBootstrap = `(function openNotebook(event) {
  var manual = !!event;
  if (!manual) window.addEventListener("notebook:play", openNotebook);
  var dialog, timer, loader;
  function close() {
    clearTimeout(timer);
    if (dialog && dialog.isConnected) {
      dialog.dispatchEvent(new Event('opening:end'));
      dialog.remove();
    }
    if (loader) loader.remove();
    document.documentElement.classList.remove('opening-active');
    window.removeEventListener('pagehide', close);
    window.removeEventListener('notebook:navigate', close);
  }
  try {
    if (location.pathname !== '/' || !window.HTMLDialogElement ||
        document.querySelector('.notebook-opening') || (!manual && location.hash)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !(manual && document.documentElement.hasAttribute('data-play-sketches'))) return;
    try {
      if (!manual && sessionStorage.getItem('shidin.sketchbook.v2')) return;
    } catch (_) { /* Storage can be disabled in mobile privacy mode. */ }
    dialog = document.createElement('dialog');
    dialog.className = 'notebook-opening';
    dialog.setAttribute('aria-label', 'Portfolio opening illustration');
    dialog.innerHTML = '<div class="opening-composition"><h2 class="opening-heading">The Developer&#39;s Sketchbook</h2><div class="opening-drawing"></div><div class="opening-identity"><div class="opening-signature" role="img" aria-label="Hello, I&#39;m Shidin Shyju."></div><p class="opening-title">Odoo Developer | Python Backend Engineer | AI &amp; ERP Specialist</p><p class="opening-tagline">Transforming ideas into intelligent business solutions.</p></div><button type="button" class="opening-enter">Enter Portfolio <span aria-hidden="true">→</span></button></div><button type="button" class="opening-skip">Skip Intro</button>';
    // A failed script or artwork request should not consume this tab's first visit.
    function markSeen() {
      try { sessionStorage.setItem('shidin.sketchbook.v2', '1'); } catch (_) {}
    }
    dialog.addEventListener('opening:ready', markSeen, { once: true });
    dialog.addEventListener('click', function (event) {
      if (event.target.closest('button')) markSeen();
    });
    dialog.querySelectorAll('button').forEach(function (button) { button.onclick = close; });
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); markSeen(); close(); });
    dialog.addEventListener('opening:close', close, { once: true });
    window.addEventListener('pagehide', close);
    window.addEventListener('notebook:navigate', close);
    document.body.appendChild(dialog);
    dialog.showModal();
    document.documentElement.classList.add('opening-active');
    dialog.dataset.started = String(performance.now());
    timer = setTimeout(close, 7900);
    loader = document.createElement('script');
    loader.src = '/notebook-opening.js';
    loader.onerror = close;
    loader.async = true;
    document.body.appendChild(loader);
  } catch (_) { close(); }
})();`
