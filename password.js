// The password's form: to open the entries (mode "open"), to set it ("new"), "change" it, turn it "off", or let the "device"
// open them too. WebDataPassword.kt calls askPassword and answers each try by passwordAnswer. A real form, for the browser's saved passwords.
(() => {
    const find = id => document.getElementById(id);
    const form = find('password');
    const current = find('password-current'), fresh = find('password-new'), again = find('password-again');
    let take = null;
    // Each try has its number: what an older one answers is let go.
    let turn = 0, quiet = false;

    const say = problem => { for (const line of form.querySelectorAll('[data-is]')) line.hidden = line.dataset.is !== problem; };
    const busy = on => { find('password-go').disabled = find('password-device').disabled = on; find('password-wait').hidden = !on; };
    const stopDevice = () => { window.passkeyStop?.abort(); window.passkeyStop = null; };
    const close = () => {
        turn++;
        stopDevice();
        form.reset();
        form.hidden = true;
        find('app').inert = false;
        take = null;
    };

    // The device is asked for the face or the finger in the current password's place.
    const askDevice = asked => {
        stopDevice();
        window.passkeyStop = new AbortController();
        quiet = !asked;
        say(null);
        // Asked by itself, it leaves the field free.
        busy(asked);
        take('', fresh.value, true, ++turn);
    };

    window.askPassword = (mode, hasDevice, taken) => {
        take = taken;
        form.reset();
        form.dataset.mode = mode;
        say(null);
        busy(false);
        find('password-forgot-text').hidden = true;
        find('password-erase').hidden = false;
        find('password-erase-sure').hidden = true;
        const asksNew = mode === 'new' || mode === 'change';
        current.hidden = mode === 'new';
        fresh.hidden = again.hidden = !asksNew;
        const words = document.documentElement.lang === 'ru'
            ? ['Пароль', 'Текущий пароль', 'Новый пароль', 'Новый пароль ещё раз'] : ['Password', 'Current password', 'New password', 'New password again'];
        current.placeholder = current.ariaLabel = words[mode === 'open' ? 0 : 1];
        fresh.placeholder = fresh.ariaLabel = words[2];
        again.placeholder = again.ariaLabel = words[3];
        for (const part of form.querySelectorAll('[data-in]')) part.hidden = !part.dataset.in.split(' ').includes(mode);
        find('app').inert = true;
        find('splash')?.remove();
        form.hidden = false;
        find('password-device').hidden = !hasDevice || mode === 'new' || mode === 'device';
        (mode === 'new' ? fresh : current).focus();
        if (mode === 'open' && hasDevice) {
            const first = () => {
                if (document.visibilityState !== 'visible' || !take) return;
                document.removeEventListener('visibilitychange', first);
                askDevice(false);
            };
            document.addEventListener('visibilitychange', first);
            first();
        }
    };

    window.passwordAnswer = (problem, number) => {
        if (number && number !== turn) return;
        busy(false);
        if (!problem) return close();
        if (quiet && problem === 'cancelled') return;
        say(problem);
        const field = current.hidden ? fresh : current;
        field.focus();
        field.select();
    };

    // Whether the new password, where one is asked for, will do.
    const isNewRight = () => {
        if (fresh.hidden) return true;
        const length = [...fresh.value].length;
        const problem = length < 8 ? 'short' : length < 12 && /^\d+$/.test(fresh.value) ? 'digits' : fresh.value !== again.value ? 'differ' : null;
        if (problem) { say(problem); (problem === 'differ' ? again : fresh).focus(); }
        return !problem;
    };

    form.onsubmit = event => {
        event.preventDefault();
        if (!take || find('password-go').disabled) return;
        if (!current.hidden && !current.value) return current.focus();
        if (!isNewRight()) return;
        stopDevice();
        if (form.dataset.mode === 'device') window.passkeyStop = new AbortController();
        quiet = false;
        say(null);
        busy(true);
        take(current.value, fresh.value, false, ++turn);
    };
    find('password-device').onclick = () => { if (take && isNewRight()) askDevice(true); };
    find('password-cancel').onclick = close;
    // The browser's «back» (WebBack.kt): whether the form took it. While a try goes on, it stays.
    window.passwordBack = () => {
        if (form.hidden) return false;
        if (form.dataset.mode !== 'open' && !find('password-go').disabled) close();
        return true;
    };
    form.onkeydown = event => {
        if (event.key === 'Escape' && form.dataset.mode !== 'open' && !find('password-go').disabled) close();
        event.stopPropagation();
    };
    find('password-erase').onclick = () => { find('password-erase').hidden = true; find('password-erase-sure').hidden = false; };
    find('password-forgot').onclick = () => { find('password-forgot-text').hidden = false; };
})();
