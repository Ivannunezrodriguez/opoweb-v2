const VERSION = '0.27.32';
const modules = [
  './study-progress.js',
  './test-history.js',
  './error-review.js',
  './theme-test-link.js'
];

function loadEnhancements() {
  Promise.allSettled(modules.map(module => import(`${module}?v=${module === './theme-test-link.js' ? '2026.12.13.02' : VERSION}`)));
}

if ('requestIdleCallback' in window) {
  requestIdleCallback(loadEnhancements, { timeout: 1800 });
} else {
  window.addEventListener('load', () => setTimeout(loadEnhancements, 250), { once: true });
}
