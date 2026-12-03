// Teacher Swap Bank release candidate 3 — network-only navigation; no private-data cache.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event =>
  event.waitUntil(self.clients.claim())
);

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' ||
      request.mode !== 'navigate' ||
      new URL(request.url).origin !== self.location.origin) return;

  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);

  if (url.pathname !== scope.pathname &&
      url.pathname !== scope.pathname + 'index.html') return;

  event.respondWith(
    fetch(request, {cache: 'no-store'}).catch(() =>
      new Response(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Connection required</title></head><body><h1>Connection required</h1><p>Teacher Swap Bank requires internet access. Please reconnect and reopen the app.</p></body></html>',
        {status: 503, headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store'
        }}
      )
    )
  );
});
