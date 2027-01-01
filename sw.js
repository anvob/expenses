// The network first, asked whether the file changed (the browser's own cache would keep an old app for hours), and what it
// gave last when there is none.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
    // The app's own files only: what Dropbox or the rates answer isn't kept here.
    if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
    event.respondWith((async () => {
        const cache = await caches.open('expenses');
        try {
            const answer = await fetch(event.request, { cache: 'no-cache' });
            if (answer.ok) await cache.put(event.request, answer.clone());
            return answer;
        } catch (e) {
            return (await cache.match(event.request)) ?? Response.error();
        }
    })());
});
