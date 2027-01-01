// Opens without the network once it was opened with it (needs HTTPS or localhost).
if (navigator.serviceWorker) navigator.serviceWorker.register('sw.js');

// The big files are named by their contents: an old version's, which nothing asks for any more, go from the cache.
if (window.caches) setTimeout(async () => {
    const cache = await caches.open('expenses');
    const used = new Set(performance.getEntriesByType('resource').map(entry => entry.name));
    for (const request of await cache.keys()) {
        if (/\/[0-9a-f]{20}\.(wasm|js)$/.test(request.url) && !used.has(request.url)) await cache.delete(request);
    }
}, 30000);
