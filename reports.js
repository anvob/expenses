// What went wrong goes to the developer's Sentry: an error's kind and the places in the code it went through, the version
// and the browser. Never its message, which may hold what it failed on, nor the page's address or anything to know a
// person by. Without an address to send to (:webApp:site writes it) nothing is sent and the switch isn't shown.
// Loaded first, so that a page that didn't come is told of too; what happens with no network is lost.
(() => {
    const ADDRESS = 'https://ddb8b608c709728b2622e7256ef626c9@o4512700932358144.ingest.de.sentry.io/4512707247734864', RELEASE = 'expenses-web@1.6+549', OFF = 'expenses.reports_off';
    const MOST_REPORTS = 10, MOST_LINES = 30, MOST_FRAMES = 60;
    const [, scheme, key, host, project] = /^(https?):\/\/(\w+)@([\w.:-]+)\/(\d+)$/.exec(ADDRESS) ?? [];
    const isAvailable = !!key;
    const lines = [], sent = new Set();

    const kept = name => { try { return localStorage.getItem(name) !== null; } catch { return false; } };
    // Known before the database is read, so that what was turned off says nothing of a start that failed either.
    let enabled = !kept(OFF) && !kept('expenses.demo');

    const base = address => address.split(/[?#]/)[0].split('/').pop();
    // A line of a stack in Chrome's words, Safari's or Firefox's; only a place in the page's own files is one.
    const frame = line => {
        const wasm = /wasm-function\[(\d+)\](?::0x[0-9a-f]+)?/.exec(line);
        if (wasm) return { filename: base(/[\w-]+\.wasm\b/.exec(line)?.[0] ?? 'wasm'), function: `wasm-function[${wasm[1]}]` };
        const script = /^\s*(?:at (?:async )?(?:([\w$.<> [\]]+) \()?|([\w$.<>/]*)@)(\S+?):(\d+):(\d+)\)?$/.exec(line);
        if (!script || !script[3].startsWith(location.origin + '/')) return null;
        return { filename: base(script[3]), function: script[1] || script[2] || '?', lineno: +script[4], colno: +script[5] };
    };
    // Sentry has the newest call last.
    const frames = stack => stack.split('\n').map(frame).filter(Boolean).slice(0, MOST_FRAMES).reverse();

    const id = () => crypto.randomUUID().replaceAll('-', '');
    const report = (errors, handled) => {
        if (!isAvailable || !enabled || !errors.length || sent.size >= MOST_REPORTS) return;
        const values = errors.map(({ kind, stack }) => ({
            type: /^[\w$.]{1,80}$/.test(kind) ? kind : 'Error', mechanism: { type: 'generic', handled }, stacktrace: { frames: frames(stack) },
        })).map(value => value.stacktrace.frames.length ? value : { ...value, stacktrace: undefined });
        const same = JSON.stringify(values);
        if (sent.has(same)) return;
        sent.add(same);
        const event = {
            event_id: id(), timestamp: Date.now() / 1000, platform: 'javascript', level: 'error', release: RELEASE,
            environment: location.hostname === 'localhost' ? 'test' : 'production',
            tags: { home_screen: matchMedia('(display-mode: standalone)').matches },
            // For the browser's name and version; nothing of whose it is.
            request: { headers: { 'User-Agent': navigator.userAgent } },
            // No address: else Sentry tells the town by the one the report came from, even where it is told not to keep it.
            user: { ip_address: '0.0.0.0' },
            sdk: { name: 'expenses.web', version: '1', settings: { infer_ip: 'never' } },
            // Sentry has the cause before what it caused.
            exception: { values: values.reverse() }, breadcrumbs: { values: [...lines] },
        };
        const body = [{ event_id: event.event_id }, { type: 'event' }, event].map(part => JSON.stringify(part)).join('\n');
        fetch(`${scheme}://${host}/api/${project}/envelope/?sentry_version=7&sentry_key=${key}`, {
            method: 'POST', body, credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: body.length < 60000,
        }).catch(() => {});
    };

    // Called where something has failed already: a report that can't be made mustn't be one failure more.
    const send = (errors, handled) => { try { report(errors, handled); } catch (e) { console.warn('No report', e); } };

    window.reports = {
        isAvailable,
        /** By the person, known without the database. */
        get isTurnedOff() { return kept(OFF); },
        // The demo turns it off for itself, which isn't the person's choice to keep.
        setEnabled(on) {
            enabled = on;
            if (kept('expenses.demo')) return;
            try { on ? localStorage.removeItem(OFF) : localStorage.setItem(OFF, '1'); } catch { /* no storage, no choice kept */ }
        },
        /** A line of the app's log, shown with the next report. */
        log(message) {
            if (!enabled) return;
            lines.push({ timestamp: Date.now() / 1000, message });
            if (lines.length > MOST_LINES) lines.shift();
        },
        /** `[{ kind, stack }]`: the error and its causes, the error first. */
        send,
    };

    // What nothing caught. Somebody else's (an extension's) has no place in the page's files.
    const uncaught = error => {
        if (!(error instanceof Error)) return;
        const stack = (error.stack ?? '').replace(String(error), '');
        if (frames(stack).length) send([{ kind: error.name, stack }], false);
    };
    addEventListener('error', event => uncaught(event.error));
    addEventListener('unhandledrejection', event => uncaught(event.reason));
})();
