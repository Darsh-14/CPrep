let listeners = {};

export function navigate(hash) {
  window.location.hash = hash;
}

export function onRoute(callback) {
  const handler = () => {
    const hash = window.location.hash.slice(1) || '/dashboard';
    callback(hash);
  };
  window.addEventListener('hashchange', handler);
  handler();
  return () => window.removeEventListener('hashchange', handler);
}

export function getRoute() {
  return window.location.hash.slice(1) || '/dashboard';
}
