// Default theme. The inline <script> in each page's <head> applies the saved
// theme before first paint and uses the same default — keep the two in sync.
const DEFAULT_THEME = 'dark';

function readTheme() {
  try {
    return localStorage.getItem('theme') || DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  // The button names the action it performs; the icon swap is pure CSS
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }
}

applyTheme(readTheme());

// After partials render, wire up the theme toggle and mark the current page
window.initShared = function initShared() {
  applyTheme(readTheme());

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.onclick = () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch {}
    };
  }

  // Section links (/#work etc.) are never "the current page"
  document.querySelectorAll('.navbar a[href]').forEach((a) => {
    const url = new URL(a.href);
    if (!url.hash && url.pathname === location.pathname) {
      a.setAttribute('aria-current', 'page');
    }
  });
};
