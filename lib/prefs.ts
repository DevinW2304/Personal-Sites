// Theme and Accessibility Lab settings. Both are stored in localStorage
// and applied to <html> before first paint by PREPAINT_SCRIPT in
// app/layout.tsx; these helpers keep them in sync afterwards.

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const A11Y_KEY = "a11y-settings-v1";
export const THEME_COLORS: Record<Theme, string> = { light: "#bfddf2", dark: "#0c1530" };

export type Cvd = "none" | "protanopia" | "deuteranopia" | "tritanopia";

export type A11ySettings = {
  cvd: Cvd;
  blur: boolean;
  largerText: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  dyslexiaFont: boolean;
};

export const A11Y_DEFAULTS: A11ySettings = {
  cvd: "none",
  blur: false,
  largerText: false,
  highContrast: false,
  reducedMotion: false,
  dyslexiaFont: false,
};

/** Runs in <head> before the page paints. Keep in sync with the helpers below. */
export const PREPAINT_SCRIPT = `(function(){var d=document.documentElement,t=null,s=null;try{t=localStorage.getItem("${THEME_KEY}");s=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"null")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);if(!s)return;d.setAttribute("data-cvd",s.cvd||"none");d.setAttribute("data-blur",s.blur?"on":"off");var c=d.classList;c.toggle("a11y-larger-text",!!s.largerText);c.toggle("a11y-high-contrast",!!s.highContrast);c.toggle("a11y-reduced-motion",!!s.reducedMotion);c.toggle("a11y-dyslexia-font",!!s.dyslexiaFont)})();`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this page.
  }
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", THEME_COLORS[theme]));
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

/** Subscribe to theme changes (used with useSyncExternalStore). */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function loadA11y(): A11ySettings {
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_KEY) || "null");
    return { ...A11Y_DEFAULTS, ...(saved || {}) };
  } catch {
    return { ...A11Y_DEFAULTS };
  }
}

export function applyA11y(s: A11ySettings) {
  const d = document.documentElement;
  d.setAttribute("data-cvd", s.cvd);
  d.setAttribute("data-blur", s.blur ? "on" : "off");
  d.classList.toggle("a11y-larger-text", s.largerText);
  d.classList.toggle("a11y-high-contrast", s.highContrast);
  d.classList.toggle("a11y-reduced-motion", s.reducedMotion);
  d.classList.toggle("a11y-dyslexia-font", s.dyslexiaFont);
}

export function saveA11y(s: A11ySettings) {
  try {
    localStorage.setItem(A11Y_KEY, JSON.stringify(s));
  } catch {
    // Settings still apply to this page if storage is unavailable.
  }
  applyA11y(s);
}

/** True when either the OS setting or the lab's "Reduce motion" switch is on. */
export function motionReduced(): boolean {
  return (
    document.documentElement.classList.contains("a11y-reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
