// The app's files by version, whole or not at all: a version is used once each of its files is here and is the one it was
// published with (its SHA-256). So the app starts from here at once, whatever the network, and an update cut off in the
// middle leaves the version before. :webApp:site writes the version and the list; without them (a build for trying)
// everything goes to the network.
const VERSION = '553115caf1fd0d85';
const FILES = {
    '123.js': 'dfabcaf9388c1a9ea768153c955bc76691028585063e072cd283e8e002dedd71',
    '123.js.LICENSE.txt': '778202a366081c5919fd61bf455bef5a1c57fe5926bfd80771ea2405ae43a5fe',
    '46671dcb08b70927124a.wasm': 'a27afae0eeaad1971f4e28f5afbfea2e1f1d4890399d8a98c810fb469943c010',
    '6e23e5428398b92da386.wasm': '46caff5f783599bd1c5d3e5e87959d7cb5102c515aac671c9280664368e71dab',
    '72d3f7f6377471b503d4.wasm': '179b9ead9276152427a51ff88a9e670fb35a13ff432713f9fdf0a4788ecdb3b5',
    'af1b9e28c5875ab5a8e4.js': 'd43b6e9fd407d2032dd7db148d22884abdf5e0c04fe71662be808230f5effef3',
    'af1b9e28c5875ab5a8e4.js.LICENSE.txt': '95109473d02844d98cc9b8d51c83b57517e1f4c71b8118ec0f18873b55441fe4',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/Apache-2.0.txt': 'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/checker-qual.txt': 'e90eaa08dea089df10f2bf7f9dba63a5f6237c01562c4741e2e86773e78582d5',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/dbus-java.txt': 'd14b6f26eaa5b4cf0060d243fffb2600d9c7c36b1085c2ad61cf095db50c9840',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/fflate.txt': '805f6cb28bb8b6d3a0badd83c93bccd9671fa01a3b4b92b7042b0743325ac243',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/java-keyring.txt': '3d677921fcb661097c2440ba1717544fe523357221bb84c9b51df8223d19e885',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/jkeychain.txt': 'd7f2e0b998aad83ee4fbddc74f64a40ace3eec7a7adaecb272458c8c52c591cf',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/js-joda.txt': '3475a7cd7ad52f4b3b9fd63633273f8032070a70b94ec46fd4b96497baae1a4e',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/libraries-android.json': 'de2e541bdb44dcd099d56c2b0645f351dbd602fcc1a37bef6b343b3c61a04c1f',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/libraries-desktop.json': 'c864d41f7d2a2f36da2d0e22a1458c771afc2cdb0baf6a73fd96c97d7e65a372',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/libraries-ios.json': '877a9e37af3f350f0b5ca0b58e62f60ba2c2fa7c95c49696b204a2b4e261f206',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/libraries-web.json': '7a50435a0f3b8d96657b9cf304bf632fff92665c951b6722bb693548e2b2d8d4',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/manrope-OFL.txt': '58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/nanopb.txt': 'e2f2fc8fe3faa7dcb09dbe995db48c6ec5c1f72705db915101e4a83fed44f66d',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/noble-ciphers.txt': 'f36671a5487c9c5050efacb58011c37c24c55a889803cb036cf9d9a6347c1e2d',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/noble-hashes.txt': '4f221aee6e072336700c408c68ab3b96a3fc09f6aebe6f48f1bd99e5ef13faec',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/protobuf.txt': '6e5e117324afd944dcf67f36cf329843bc1a92229a8cd9bb573d7a83130fea7d',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/secret-service.txt': '51bfd03f0e72a4374504bbed1a80d4c47a893f01dc79560554cd5b3896e52c96',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/sentry.txt': 'c90147c075a17f4aecfea27a56510ddf7c76508c8488df533623402008b9d052',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/skia.txt': '5f787c1dee3c56547f09ccc2906ab5f5293c4d8dd6c8654e573216c38e908dbd',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/slf4j.txt': '4e7f90c86ab51278228bce153122f1d8df30149d13ce9ef524c8444a84c32dcc',
    'composeResources/com.anvob.expenses.shared.generated.resources/files/licenses/sqlite-jdbc.txt': '89167dab92289c7e5e2b65b044f0856b703d05e5d5e35c3548e73d9c7d2f5048',
    'composeResources/com.anvob.expenses.shared.generated.resources/font/manrope_bold.ttf': 'b9584e099e0e7f1e1e914c3037aabb9010c50346a3ce8df5eeeeecc0563044d8',
    'composeResources/com.anvob.expenses.shared.generated.resources/font/manrope_extrabold.ttf': 'b8f802f05b322a7345805f5b89f8bb976604cc719a91530918d5ce3c47160950',
    'composeResources/com.anvob.expenses.shared.generated.resources/font/manrope_medium.ttf': 'f433e5d333be1128d8ec8a28b8aadd0314d10e14e4105406076666bc830fc15d',
    'composeResources/com.anvob.expenses.shared.generated.resources/font/manrope_regular.ttf': 'a13d9b41b0a471ce58f0e46d377fa3cc76615e4632c3b15eb397caadf7a13f0a',
    'composeResources/com.anvob.expenses.shared.generated.resources/font/manrope_semibold.ttf': '6bad1a774228464cc88b8b0271555b266f7a3c64a7bedf15e165fdab4f6ac0ce',
    'composeResources/com.anvob.expenses.shared.generated.resources/values-ru/strings.commonMain.cvr': '7d72295ffe177d5811f4e4356f27b4e15508a683db3533950d8330f4ff347831',
    'composeResources/com.anvob.expenses.shared.generated.resources/values/strings.commonMain.cvr': '3bb789e0da6edd1de37cb794e377d52131e89c7a02427c1ce1495372f62bfeee',
    'expenses.js': '1b389ad0c46fe3ea015d5da0523538e7e5f8a6c6f7edd0b8b99766ae029b853a',
    'expenses.js.LICENSE.txt': '5fb54f850700c6eacee3c841ab90c866f2ba65e22a368197f02ccc2ab7020d29',
    'icon.png': 'bf175581ec53a4077e775ebaf1578ae55d6bfd04ec18ef06ccf4a520713da87c',
    'index.html': 'd0bc72586eac800b15b44efa727ee0b1d7d8f0178667005fd4fe96d6822a0fe2',
    'manifest.json': 'a6557aeaeee0d1df02baf9ee1299f998adf6544251d064cd6e1d58b87d25a458',
    'password.js': '9bc7d8d2f05e997467dbbbf0537ee5aecbab2a5a613b1630ecb37bb8d8582a31',
    'reports.js': '37f4c29879ed1db32949820821d2e03185cab1c02ef6ea3bfd44d83c8837d1de',
    'start.js': '8bdc61101ff8db3a8d35cb449c12bdd3cc4e812b427fd686bf419a1963862e66',
};
const CACHE = 'expenses-' + VERSION;
const scope = self.registration.scope;

const isRight = async (answer, hash) => {
    const sum = await crypto.subtle.digest('SHA-256', await answer.clone().arrayBuffer());
    return [...new Uint8Array(sum)].map(byte => byte.toString(16).padStart(2, '0')).join('') === hash;
};

const take = async (cache, path, hash) => {
    const url = scope + path;
    // From this version's cache (a download cut off goes on) or an older version's.
    for (const name of [CACHE, ...(await caches.keys()).filter(name => name.startsWith('expenses') && name !== CACHE)]) {
        const kept = await (await caches.open(name)).match(url, { ignoreSearch: true });
        if (!kept || !await isRight(kept, hash)) continue;
        if (name !== CACHE) await cache.put(url, kept);
        return;
    }
    const answer = await fetch(url, { cache: 'no-cache' });
    if (!answer.ok || !await isRight(answer, hash)) throw new Error('Not this version: ' + path);
    await cache.put(url, answer);
};

self.addEventListener('install', event => event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const left = Object.entries(FILES);
    await Promise.all([1, 2, 3, 4].map(async () => { while (left.length) await take(cache, ...left.shift()); }));
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('expenses') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
})()));

// start.js, before it loads the app.
self.addEventListener('message', event => { if (event.data === 'use') self.skipWaiting(); });

// The app's own files only: what Dropbox or the rates answer isn't kept here.
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET' || !event.request.url.startsWith(scope)) return;
    const path = new URL(event.request.url).pathname.slice(new URL(scope).pathname.length) || 'index.html';
    if (!(path in FILES)) return;
    event.respondWith((async () => await (await caches.open(CACHE)).match(scope + path) ?? fetch(event.request))());
});
