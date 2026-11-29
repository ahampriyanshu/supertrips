export function navigateTo(href, state = null) {
  if (typeof window === 'undefined') return;
  // Capture the home page scroll position synchronously, before React
  // swaps the page and the browser clamps scrollY back to the top.
  if (window.location.pathname === '/' && !href.startsWith('/#')) {
    try {
      sessionStorage.setItem('supertrips:homeScroll', String(window.scrollY));
    } catch {
      // session storage unavailable; scroll restoration simply will not persist
    }
  }
  window.history.pushState(state, '', href);
  window.dispatchEvent(new Event('popstate'));
}
