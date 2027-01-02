// Loads the app, and says what went wrong when it doesn't come. The app itself (WebMain.kt) takes the splash away.
(async () => {
    const find = id => document.getElementById(id);
    const stop = id => {
        if (!find('splash')) return;
        find('splash').remove();
        find(id).hidden = false;
    };
    const within = (promise, ms) => Promise.race([promise, new Promise(done => setTimeout(done, ms))]);

    // An error while the splash is shown: given a moment, as it may be somebody else's (an extension's).
    const wrong = () => setTimeout(() => stop('failed'), 3000);
    addEventListener('error', wrong);
    addEventListener('unhandledrejection', wrong);

    // The language chosen in the app (WebAppLanguage): Compose and Intl read the browser's own.
    const language = localStorage.getItem('expenses.language');
    if (language) {
        Object.defineProperty(navigator, 'language', { get: () => language });
        Object.defineProperty(navigator, 'languages', { get: () => [language] });
    }
    document.documentElement.lang = navigator.language.startsWith('ru') ? 'ru' : 'en';

    // The theme chosen in the app (WebAppTheme), for what the page shows itself.
    window.showTheme = () => {
        const theme = localStorage.getItem('expenses.theme');
        document.documentElement.style.colorScheme = theme === 'LIGHT' ? 'light' : theme === 'DARK' ? 'dark' : '';
    };
    showTheme();

    // Tried again once as it is; then with the app's files (never the entries) taken anew, where the network answers.
    for (const button of document.querySelectorAll('.reload')) button.onclick = async () => {
        const again = !find('newer').hidden || (!find('failed').hidden && sessionStorage.getItem('expenses.again'));
        if (!find('failed').hidden) sessionStorage.setItem('expenses.again', '1');
        const answers = async () => await within(fetch('sw.js', { cache: 'no-store' }).then(answer => answer.ok, () => false), 5000);
        if (again && navigator.serviceWorker && await answers()) {
            await within((async () => {
                await (await navigator.serviceWorker.getRegistration())?.unregister();
                for (const name of await caches.keys()) if (name.startsWith('expenses')) await caches.delete(name);
            })(), 3000);
        }
        location.reload();
    };

    // Compose follows the window's size only, and a bar over the app takes some of its height.
    new ResizeObserver(() => dispatchEvent(new Event('resize'))).observe(find('app'));

    // A module with a struct: WebAssembly with garbage collection, which Kotlin needs.
    if (!self.WebAssembly || !WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0]))) return stop('old-browser');

    setTimeout(() => { if (find('slow')) find('slow').hidden = false; }, 15000);

    // A version downloaded whole since the last start (sw.js) takes the place of the old one now, before the app is loaded
    // and while no other tab has it open.
    const worker = navigator.serviceWorker;
    try {
        const waiting = worker && (await within(worker.getRegistration(), 1000))?.waiting;
        const open = navigator.locks && (await navigator.locks.query()).held.some(lock => lock.name === 'expenses');
        if (waiting && !open && !sessionStorage.getItem('expenses.switched')) {
            sessionStorage.setItem('expenses.switched', '1');
            const switched = new Promise(done => worker.addEventListener('controllerchange', () => done(true), { once: true }));
            waiting.postMessage('use');
            if (await within(switched, 3000)) return location.reload();
        }
        sessionStorage.removeItem('expenses.switched');
    } catch (e) { console.warn('The new version waits', e); }

    const app = document.createElement('script');
    app.src = 'expenses.js?v=553115caf1fd0d85';
    app.onerror = () => {
        if (navigator.onLine) window.reports?.send([{ kind: 'AppNotLoaded', stack: '' }], false);
        stop('failed');
    };
    document.body.append(app);

    // Opens without the network once it was opened with it (needs HTTPS or localhost).
    if (worker) {
        worker.register('sw.js').catch(e => console.warn('No work offline', e));
        document.addEventListener('visibilitychange', async () => {
            if (document.visibilityState === 'visible') (await worker.getRegistration())?.update().catch(() => {});
        });
    }
})();
