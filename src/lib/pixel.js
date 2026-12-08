// Meta Pixel for ad tracking, only when VITE_META_PIXEL_ID is set, and only on
// the public pages (welcome, waitlist, sign-up, join). Never inside the app.
const ID = import.meta.env.VITE_META_PIXEL_ID;
let loaded = false;

function load() {
  if (loaded || !ID || typeof window === 'undefined') return false;
  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq('init', ID);
  loaded = true;
  return true;
}

export function pixelPage() {
  if (load()) window.fbq('track', 'PageView');
}

// Lead (waitlist), CompleteRegistration (account), Subscribe (paid)
export function pixelEvent(name, params) {
  if (load()) window.fbq('track', name, params);
}
