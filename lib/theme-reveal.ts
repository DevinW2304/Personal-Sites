import { motionReduced, toggleTheme } from "@/lib/prefs";

const DURATION = 550;

/**
 * Switch the theme with the new one spreading in a circle from `origin`.
 * Adapted from Magic UI's Animated Theme Toggler (magicui.design), wired to
 * this site's own theme helpers. Switches instantly when motion is reduced
 * or the browser has no view transitions.
 */
export function revealTheme(origin: Element, onSwitch?: () => void) {
  const apply = () => {
    toggleTheme();
    onSwitch?.();
  };

  if (motionReduced() || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }

  const box = origin.getBoundingClientRect();
  const w = window.innerWidth;
  const h = window.innerHeight;
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));

  // Percentages, because Chrome misplaces px clip-paths here on fractional
  // display scales. circle() radii resolve against hypot(w, h) / sqrt(2).
  const at = `${(x / w) * 100}% ${(y / h) * 100}%`;
  const full = (radius / (Math.hypot(w, h) / Math.SQRT2)) * 100;

  document
    .startViewTransition(apply)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0% at ${at})`, `circle(${full}% at ${at})`] },
        { duration: DURATION, easing: "ease-in-out", fill: "both", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {
      // Skipped (a second click, a hidden tab): the theme has still switched.
    });
}
