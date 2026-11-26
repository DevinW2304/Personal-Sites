// Inject header/footer partials into placeholders
(async function loadPartials() {
  const zones = document.querySelectorAll('[data-include]');
  await Promise.all(Array.from(zones).map(async (el) => {
    const url = el.getAttribute('data-include');
    if (!url) return;
    try {
      const res = await fetch(url);
      // Never inject an error page (e.g. a 404) in place of the header/footer
      if (!res.ok) return;
      el.outerHTML = await res.text();
    } catch {
      // Offline or blocked: leave the placeholder empty
    }
  }));
  // Re-bind shared interactions after header/footer render
  if (window.initShared) window.initShared();
})();
