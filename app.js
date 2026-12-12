/* JB HUB - app.js (shared code)
   Loaded by BOTH index.html (login) and dashboard.html (workspace): Firebase + App Check, helpers, graphics, startup check, toasts/modals, security helpers.
   Generated from the single-file version of JB HUB. */
        // ===== Device hints (used to size the animated background so phones stay smooth) =====
        const BG_IS_MOBILE = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
        const BG_LOW_END = BG_IS_MOBILE && ((navigator.deviceMemory && navigator.deviceMemory <= 3) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
        const BG_REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        // ===== Graphics modes: low | medium (default for everyone) | high | ultra =====
        const GFX_MODES = {
            low:    { label: 'Low',    icon: 'fa-leaf',        tag: 'Fastest',  desc: 'Static background, no blur, no animations. Best for slow phones.' },
            medium: { label: 'Medium', icon: 'fa-gauge-high',  tag: 'Default',  desc: 'Light animated background. Smooth and battery friendly.' },
            high:   { label: 'High',   icon: 'fa-wand-magic-sparkles', tag: 'Pretty', desc: 'Glass blur, glowing text and buttons.' },
            ultra:  { label: 'Ultra',  icon: 'fa-fire',        tag: 'Max',      desc: BG_IS_MOBILE ? 'Sharper background with extra glow. On phones the particle count is tuned to your screen so it stays smooth.' : 'Sharper, denser background and extra glow. Needs a strong device.' }
        };
        const GFX_DEFAULT = 'medium';

        function loadGfxMode() {
            let m = null, legacy = false;
            try {
                m = localStorage.getItem('gfx_mode');
                legacy = localStorage.getItem('perf_disableBg') === 'true' || localStorage.getItem('perf_disableAnim') === 'true';
            } catch (e) {}
            if (GFX_MODES[m]) return m;
            // Nothing saved yet: people who had switched the old "disable" options on keep a light look (Low);
            // everybody else - including every brand-new user - starts on Medium.
            return legacy ? 'low' : GFX_DEFAULT;
        }

        let gfxMode = loadGfxMode();
        // kept so older code that reads perfSettings keeps working
        let perfSettings = { disableBg: gfxMode === 'low', disableAnim: gfxMode === 'low' };
        // Tracks whether the open custom-modal is specifically the settings
        // panel, so closeModal() knows when to spin the gear icon shut.
        let settingsModalOpen = false;

        function applyPerformanceSettings() {
            const b = document.body;
            Object.keys(GFX_MODES).forEach(m => b.classList.toggle('gfx-' + m, m === gfxMode));
            b.classList.toggle('perf-low-graphics', gfxMode === 'low');
            b.classList.toggle('perf-disable-animations', gfxMode === 'low');
            perfSettings.disableBg = perfSettings.disableAnim = (gfxMode === 'low');
            if (typeof window.updateBackgroundQuality === 'function') window.updateBackgroundQuality();
        }
        applyPerformanceSettings();

        window.openPerformanceSettingsModal = function() {
            settingsModalOpen = true;
            let pending = gfxMode;
            const osReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const cardHtml = (key) => {
                const m = GFX_MODES[key];
                const on = key === pending;
                return `
                    <button type="button" data-gfx="${key}" aria-pressed="${on}" class="gfx-card text-left p-3 rounded-xl border transition ${on ? 'border-purple-400 bg-purple-500/20' : 'border-white/10 bg-white/5 hover:bg-white/10'}">
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-sm font-bold text-gray-100"><i class="fa ${m.icon} mr-1.5 text-purple-300"></i>${m.label}</span>
                            <i class="fa fa-circle-check text-purple-300 gfx-check ${on ? '' : 'hidden'}"></i>
                        </div>
                        <span class="inline-block text-[10px] px-1.5 py-0.5 rounded-full ${key === GFX_DEFAULT ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-gray-400'} mb-1">${m.tag}</span>
                        <p class="text-[11px] leading-snug text-gray-400">${m.desc}</p>
                    </button>`;
            };

            const inputsHtml = `
                <div class="space-y-3 text-left">
                    <div class="grid grid-cols-2 gap-2" id="gfx-grid">
                        ${Object.keys(GFX_MODES).map(cardHtml).join('')}
                    </div>
                    <p class="text-[11px] text-gray-500">New users start on <b class="text-gray-300">Medium</b>. If the site lags, choose <b class="text-gray-300">Low</b>. Your choice is saved on this device.</p>
                    <div class="p-2.5 rounded-lg border ${osReducedMotion ? 'border-amber-500/40 bg-amber-500/10' : 'border-white/10 bg-white/5'} text-[11px] leading-relaxed">
                        <p class="${osReducedMotion ? 'text-amber-300' : 'text-gray-400'} font-semibold mb-0.5">
                            <i class="fa fa-${osReducedMotion ? 'triangle-exclamation' : 'circle-check'} mr-1"></i>
                            This browser/OS's "Reduce Motion" setting: ${osReducedMotion ? 'ON' : 'off'}
                        </p>
                        <p class="text-gray-500">${osReducedMotion ? "This is a setting on this device (not this site) — it's why fades, spins, and other motion look disabled here even though the app supports them. Turn it off in your OS/browser accessibility settings if you want to see them." : "Motion is not being suppressed by your device."}</p>
                    </div>
                </div>
            `;

            openModal("Graphics & Performance", "Pick a graphics mode. Lower modes run smoother on slow devices.", inputsHtml, () => {
                gfxMode = pending;
                try { localStorage.setItem('gfx_mode', gfxMode); } catch (e) {}
                applyPerformanceSettings();
                showToast("Graphics set to " + GFX_MODES[gfxMode].label + "!");
            });

            // clicking a card only selects it; Confirm saves and applies
            document.querySelectorAll('#gfx-grid .gfx-card').forEach(btn => {
                btn.addEventListener('click', () => {
                    pending = btn.getAttribute('data-gfx');
                    document.querySelectorAll('#gfx-grid .gfx-card').forEach(c => {
                        const on = c.getAttribute('data-gfx') === pending;
                        c.setAttribute('aria-pressed', on);
                        c.classList.toggle('border-purple-400', on);
                        c.classList.toggle('bg-purple-500/20', on);
                        c.classList.toggle('border-white/10', !on);
                        c.classList.toggle('bg-white/5', !on);
                        c.querySelector('.gfx-check').classList.toggle('hidden', !on);
                    });
                });
            });
        }

        // Smooth Per-Letter Wave Effect Helper
        function applyWaveEffect(el, text) {
            if (!el) return;
            const content = text !== undefined ? text : el.textContent;
            el.innerHTML = '';
            let idx = 0;
            for (let char of content) {
                const span = document.createElement('span');
                span.className = 'wave-char';
                span.style.setProperty('--i', idx);
                span.textContent = char;
                el.appendChild(span);
                idx++;
            }
        }

        function initAllWaveLogos() {
            document.querySelectorAll('.glowing-logo').forEach(el => {
                if (!el.querySelector('.wave-char')) {
                    applyWaveEffect(el);
                }
            });
        }

        // Set when JB HUB itself sends the person away (shutdown, ban, other-device logout, logout): no browser popup then.
        let jbLeavingForced = false;
        // Web Refresh / Page Exit Confirmation Notice
        window.addEventListener('beforeunload', function (e) {
            if (jbLeavingForced) return;                                      // JB HUB is moving the person on purpose
            if (typeof currentUser === 'undefined' || !currentUser) return;   // login screen / visitors / search crawlers: leave without a popup
            const message = 'Refreshing or leaving this page will end your JB HUB session (you will have to log in again) and reset temporary workspace progress to protect system security.';
            e.preventDefault();
            e.returnValue = message;
            return message;
        });

        // ===== Production logging guard: no debug output on the live site =====
        const JB_IS_DEV = ['localhost', '127.0.0.1'].includes(location.hostname);
        if (!JB_IS_DEV) { ['log', 'info', 'debug'].forEach(k => { console[k] = function () {}; }); }
        function jbLogErr(tag, e) { try { console.error(tag, JB_IS_DEV ? e : (e && e.code ? e.code : 'error')); } catch (x) {} }

        const firebaseConfig = {
            apiKey: "AIzaSyDz9tvaSzzsp0mMUY0-oIaBR0hSPObPDdQ",
            authDomain: "jb-hub-93d7a.firebaseapp.com",
            databaseURL: "https://jb-hub-93d7a-default-rtdb.firebaseio.com",
            projectId: "jb-hub-93d7a",
            storageBucket: "jb-hub-93d7a.firebasestorage.app",
            messagingSenderId: "110994910947",
            appId: "1:110994910947:web:264def00932f82407b9fd6",
            measurementId: "G-7WHNLQ2P9Q"
        };

        firebase.initializeApp(firebaseConfig);

        // ===== Firebase App Check (reCAPTCHA Enterprise / Fraud Defense) =====
        // Lets Firebase's servers verify that database and sign-in requests come from the real JB HUB website in a real
        // browser. The site key is public by design (it is safe to keep in this file). Until you switch enforcement on in
        // the Firebase console this only collects verification data and blocks nothing.
        let appCheckActive = false;
        const APP_CHECK_SITE_KEY = '6LdQb_MtAAAAAOa8xgHezQVX1NEZ5HdaoiPYAQ2t';
        try {
            if (APP_CHECK_SITE_KEY && firebase.appCheck && firebase.appCheck.ReCaptchaEnterpriseProvider) {
                // On localhost / a test copy, set  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true  in the console to get a debug token.
                firebase.appCheck().activate(new firebase.appCheck.ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY), true);
                appCheckActive = true;
                try { firebase.appCheck().getToken().catch(() => {}); } catch (e) {} // fetch the token now so the first request does not wait for it
            } else {
                console.warn('App Check is not available in this browser build; continuing without it.');
            }
        } catch (appCheckErr) {
            console.warn('App Check could not start; continuing without it:', appCheckErr);
        }

        const db = firebase.database();
        let compatModeOn = false;
        try { // a device that needed the compatible connection before skips the failed first try (remembered for 7 days)
            const nm = JSON.parse(localStorage.getItem('jb_net_mode') || 'null');
            if (nm && nm.m === 'compat' && Date.now() - nm.t < 7 * 864e5 && firebase.database.INTERNAL && typeof firebase.database.INTERNAL.forceLongPolling === 'function') {
                firebase.database.INTERNAL.forceLongPolling();
                compatModeOn = true;
            }
        } catch (e) {}
        const auth = firebase.auth();

        let currentUser = null;
        let globalSettings = { 
            aboutText: "Welcome to JB HUB cloud-powered secure platform.", 
            rulesText: "Welcome! Please follow the platform guidelines and keep your account secure.",
            specialThanks: "JB YT GAMER",
            maintenance: {},
            shutdown: { enabled: false, mediaType: 'none', mediaUrl: '', customHtml: '', websiteUrl: '', message: 'The server is currently shut down for maintenance. Please check back later.' }
        };
        let isSignupMode = false;
        let toastTimeout = null;
        let humanTestPassed = false;

        let isFirebaseConnected = true;

        // Renders "Special Thanks" names as centered, highlighted badges.
        // Accepts names separated by newlines and/or commas so it scales
        // to any number of names instead of a single line of plain text.
        function renderSpecialThanksHtml(raw) {
            if (!raw) return '';
            const names = raw.split(/\r?\n|,/).map(s => s.trim()).filter(Boolean);
            if (names.length === 0) return '';
            const colors = ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#eab308', '#f43f5e', '#6366f1', '#14b8a6'];
            return names.map((name, i) => {
                const color = colors[i % colors.length];
                return `<span class="inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-bold border" style="color:${color}; border-color:${color}66; background:${color}1a; text-shadow:0 0 8px ${color}80;">${escapeHtml(name)}</span>`;
            }).join('');
        }

        // --- Single Device Login Enforcement ---
        let mySessionId = null;

        // Monitor Network & Firebase Connection State
        window.addEventListener('offline', () => {
            showToast("No Internet", "error");
        });

        window.addEventListener('online', () => {
            showToast("Internet connection restored");
        });

        // ===== Notification state =====
        // Declared EARLY on purpose: the login page code runs while the script loads and already touches these
        // (stopLiveNotifications), and a `let` used before its declaration stops the whole script.
        let liveNoteRef = null, liveNoteCb = null, liveNoteTimer = null, liveNoteOffset = 0, liveNoteToken = 0, liveNoteStarting = false;
        let liveNoteRaf = null, liveNoteTick = null;
        let shownLiveNoteId = null;
        const dismissedLiveNotes = new Set();
        const serverNow = () => Date.now() + liveNoteOffset; // Firebase server clock, so wrong phone clocks do not matter

        // The long "verifying" screen is for the FIRST visit in a browser tab. After that (login -> dashboard -> logout ...) the same checks
        // still run, silently in the background, and the screen only comes back if something is wrong.
        const JB_STARTUP_KEY = 'jb_startup_ok';
        let jbQuickMode = document.documentElement.classList.contains('jb-quick');
        let startupDone = false, dropToastTimer = null, dropToastShown = false;
        db.ref('.info/connected').on('value', (snap) => {
            isFirebaseConnected = snap.val() === true;
            clearTimeout(dropToastTimer);
            if (isFirebaseConnected) {
                if (dropToastShown) { dropToastShown = false; showToast("Connected to server again"); }
                return;
            }
            // While the startup screen is up it explains the problem itself; afterwards only warn if it stays disconnected
            if (!startupDone || !navigator.onLine) return;
            dropToastTimer = setTimeout(() => {
                if (!isFirebaseConnected && navigator.onLine) { dropToastShown = true; showToast("Connection lost. Reconnecting…", "error"); }
            }, 4000);
        });

        // ===== Startup screen: connect to the server BEFORE showing the saved accounts / login page =====
        // The page opens on a "Connecting to server..." screen. As soon as the server really answers, it disappears and the
        // visitor sees their saved accounts (if any) or the login page. If the server cannot be reached for a long time, the
        // screen explains the likely problems with a solution for each and keeps retrying by itself.
        const STARTUP_SLOW_MS = 8000;         // "taking longer than usual" + Retry button
        const STARTUP_FAIL_MS = 12000;        // each attempt (normal, then compatibility mode) gives up after this: show problems + solutions
        const STARTUP_AUTO_RETRY_MS = 10000;  // then try again by itself every 10 s
        const OWNER_EMAIL = 'johanbiju15@gmail.com';
        const IN_APP_BROWSER = /(FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|Snapchat|TikTok|Telegram|WhatsApp|Line\/)/i.test((navigator.userAgent || ''));
        let startupRun = 0, startupTicker = null, startupRetryTimer = null, startupDiag = null, startupFailed = false;
        window.__bootAlive = true;            // the page script is running (see the failsafe in the <head> script)

        const STARTUP_PROBLEMS = [
            { id: 'offline',  icon: 'fa-wifi',           title: 'Your internet is off or very weak', fix: 'Turn Wi-Fi or mobile data on, move closer to the router, or switch between Wi-Fi and mobile data.' },
            { id: 'inapp',    icon: 'fa-up-right-from-square', title: 'JB HUB is open inside another app (Facebook, Instagram, WhatsApp, Telegram…)', fix: 'Those built-in browsers often block parts of the site. Tap the ⋮ or Share button and choose “Open in Chrome” or “Open in Safari”.' },
            { id: 'security', icon: 'fa-shield-halved',  title: 'The security check could not verify your browser', fix: 'Wait a few seconds and press Retry. Make sure Google reCAPTCHA is not blocked, update your browser, then try again.' },
            { id: 'blocker',  icon: 'fa-ban',            title: 'An ad-blocker, VPN or privacy tool is blocking the connection', fix: 'Turn it off for this website, or open the site in a private/incognito window or another browser.' },
            { id: 'network',  icon: 'fa-building',       title: 'School, office or public Wi-Fi is blocking it', fix: 'Try mobile data or another network.' },
            { id: 'clock',    icon: 'fa-clock',          title: 'The date and time on your device are wrong', fix: 'Turn on automatic date & time in your device settings, then press Retry.' },
            { id: 'cache',    icon: 'fa-rotate',         title: 'An old copy of the site is stored in your browser', fix: 'Reload with Ctrl+Shift+R (on a phone: clear this site\'s data in your browser settings), then try again.' },
            { id: 'server',   icon: 'fa-server',         title: 'The server is busy or under maintenance', fix: 'Wait a few minutes and press Retry. If it keeps happening, email ' + OWNER_EMAIL + '.' }
        ];

        function likelyProblemIds(d) {
            if (d && d.inApp) return ['inapp', 'blocker'];
            if (!d || !d.online) return ['offline'];
            if (d.appCheck === 'failed') return ['security', 'blocker'];
            return ['server', 'blocker', 'network'];
        }

        // Compatibility mode = Firebase long-polling instead of WebSockets (some networks, proxies and phones block WebSockets).
        function canForceLongPolling() {
            return !!(firebase.database && firebase.database.INTERNAL && typeof firebase.database.INTERNAL.forceLongPolling === 'function');
        }
        function enableCompatMode() {
            if (compatModeOn || !canForceLongPolling()) return false;
            try {
                firebase.database.INTERNAL.forceLongPolling();
                db.goOffline(); db.goOnline();           // reconnect using only long-polling
                compatModeOn = true;
                return true;
            } catch (e) { return false; }
        }
        function rememberCompatMode() { try { localStorage.setItem('jb_net_mode', JSON.stringify({ m: 'compat', t: Date.now() })); } catch (e) {} }

        // Resolves {ok:true} when the server is connected AND answers a real read; otherwise {ok:false, reason}
        function probeServer(timeoutMs) {
            return new Promise(resolve => {
                let finished = false, connected = false;
                const connRef = db.ref('.info/connected');
                let cb = null;
                const done = (r) => {
                    if (finished) return;
                    finished = true; clearTimeout(timer);
                    try { if (cb) connRef.off('value', cb); } catch (e) {}
                    resolve(r);
                };
                const timer = setTimeout(() => done({ ok: false, reason: connected ? 'no-answer' : 'timeout' }), timeoutMs);
                cb = connRef.on('value', async snap => {
                    connected = snap.val() === true;
                    if (!connected || finished) return;
                    if (window.sxSetStage) window.sxSetStage(3);   // server reached + encrypted tunnel open
                    try { await db.ref('settings').once('value'); if (window.sxSetStage) window.sxSetStage(4); done({ ok: true }); }
                    catch (e) { done({ ok: false, reason: 'denied', error: e }); }
                });
            });
        }

        async function diagnoseStartup() {
            const d = { online: navigator.onLine, appCheck: appCheckActive ? 'checking' : 'off', inApp: IN_APP_BROWSER, mode: compatModeOn ? 'compatibility' : 'standard' };
            if (appCheckActive) {
                try {
                    const r = await Promise.race([firebase.appCheck().getToken(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))]);
                    d.appCheck = (r && r.token && !r.error) ? 'ok' : 'failed';
                    if (r && r.error) d.appCheckError = String(r.error.code || r.error.message || r.error).slice(0, 90);
                } catch (e) { d.appCheck = 'failed'; d.appCheckError = String((e && (e.code || e.message)) || e).slice(0, 90); }
            }
            return d;
        }

        // Tips shown (one at a time, changing every few seconds) while connecting
        const STARTUP_TIPS = [
            'Tick “Save this account on this device” when you log in, and next time you can pick your account from a list. Changed your username? The list updates by itself.',
            'Feeling lag? Open Settings (⋮ menu) and choose Low graphics mode. On phones, Ultra now uses fewer particles so it stays smooth.',
            'Tap the ⋮ button at the top-left to open the menu: Notes, Global Chat, Cyber Arcade, Leaderboard, Tools and more.',
            'Play 11 arcade games and climb the leaderboard. Every game has a Pause button (or press P).',
            'Cyber Runner, Stack Tower and Neon Racer never end – they just get faster and harder. How long can you last?',
            'Brick Breaker, Space Invaders and 2048 are harder now: tough bricks, aliens that shoot back, and stone blocks in 2048.',
            'Scores are small numbers on purpose, so every point counts: for example 1 point per food in Snake.',
            'Your Notes are saved in the cloud, so you can open them from any device.',
            'Need help? Ask JB AI, the purple button in the corner, about anything on this site.',
            'Found a bug or have an idea? Send it from Bug & Suggest.',
            'Watch 10,000+ free channels on JB TV, and protect your accounts with JB GUARD – both are in the Tools section of the menu.',
            'After 3 wrong password tries a quick security check appears – it keeps accounts safe.',
            'Your password is checked by Firebase Authentication and is never stored in the JB HUB database.'
        ];
        let startupTipTimer = null, startupTipIdx = Math.floor(Math.random() * STARTUP_TIPS.length);
        // LOW graphics: a tiny dot ring and a block bar are stepped by script ~8 times a second (no CSS animation, no layers)
        let lowAnimTimer = null, lowAnimStep = 0;
        function stopLowAnimation() { clearInterval(lowAnimTimer); lowAnimTimer = null; }
        function startLowAnimation() {
            stopLowAnimation();
            if (!(document.body && document.body.classList.contains('gfx-low')) || !document.querySelectorAll) return;
            const dots = Array.from(document.querySelectorAll('#su-lowring i'));
            const blocks = Array.from(document.querySelectorAll('#su-lowbar b'));
            if (!dots.length) return;
            lowAnimTimer = setInterval(() => {
                lowAnimStep++;
                dots.forEach((d, i) => {
                    const dist = (lowAnimStep - i + dots.length * 4) % dots.length;
                    d.classList.toggle('on', dist === 0);
                    d.classList.toggle('trail', dist === 1 || dist === 2);
                });
                const span = blocks.length + 4, head = lowAnimStep % span;
                blocks.forEach((b, i) => b.classList.toggle('on', i <= head && i > head - 3));
            }, 125);
        }
        function stopStartupTips() { clearInterval(startupTipTimer); startupTipTimer = null; }
        function startStartupTips() {
            stopStartupTips();
            const txt = document.getElementById('startup-tip-text');
            if (txt) txt.textContent = STARTUP_TIPS[startupTipIdx];
            startupTipTimer = setInterval(() => {
                const box = document.getElementById('startup-tip'), t = document.getElementById('startup-tip-text');
                if (!box || !t) return;
                box.style.opacity = '0';
                setTimeout(() => { if (!startupTipTimer) { box.style.opacity = '1'; return; } startupTipIdx = (startupTipIdx + 1) % STARTUP_TIPS.length; t.textContent = STARTUP_TIPS[startupTipIdx]; box.style.opacity = '1'; }, 250);
            }, 3600);
        }
        // state of the animation: 'connecting' (purple), 'failed' (amber, slow), 'ok' (green burst)
        function setStartupState(state) {
            const scr = document.getElementById('startup-screen');
            if (scr) { scr.classList.remove('startup-ok', 'startup-fail'); if (state === 'ok') scr.classList.add('startup-ok'); if (state === 'failed') scr.classList.add('startup-fail'); }
            const tip = document.getElementById('startup-tip');
            if (state === 'connecting') { if (tip) tip.classList.remove('hidden'); startStartupTips(); startLowAnimation(); sxStartCipher(); }
            else { stopStartupTips(); stopLowAnimation(); sxStopCipher(); if (tip && state === 'failed') tip.classList.add('hidden'); }
            sxRender();
        }

        function startupEl(id) { return document.getElementById(id); }
        function setStartupText(title, sub) {
            const t = startupEl('startup-title'), s = startupEl('startup-sub');
            if (t) t.textContent = title;
            if (s) s.textContent = sub;
        }

        function renderStartupProblems() {
            const box = startupEl('startup-problems');
            if (!box) return;
            const likely = likelyProblemIds(startupDiag);
            const ordered = STARTUP_PROBLEMS.filter(p => likely.includes(p.id)).concat(STARTUP_PROBLEMS.filter(p => !likely.includes(p.id)));
            box.innerHTML = `
                <p style="font-size:12px;font-weight:700;margin:0 0 8px;color:#d1d5db;">What could be wrong, and how to fix it</p>
                ${ordered.map(p => `
                    <div style="display:flex;gap:10px;padding:10px;margin-bottom:8px;border-radius:12px;border:1px solid ${likely.includes(p.id) ? 'rgba(251,191,36,.55)' : 'rgba(255,255,255,.10)'};background:${likely.includes(p.id) ? 'rgba(251,191,36,.08)' : 'rgba(255,255,255,.04)'};">
                        <span style="width:30px;height:30px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(168,85,247,.2);color:#d8b4fe;"><i class="fa ${p.icon}"></i></span>
                        <span style="min-width:0;">
                            <span style="display:block;font-size:12px;font-weight:700;color:#f3f4f6;">${p.title}${likely.includes(p.id) ? ' <span style="font-size:10px;color:#fbbf24;font-weight:700;">· most likely</span>' : ''}</span>
                            <span style="display:block;font-size:11px;color:#9ca3af;margin-top:2px;">${escapeHtml(p.fix)}</span>
                        </span>
                    </div>`).join('')}
                <p style="font-size:11px;color:#9ca3af;margin-top:4px;">Still stuck? Email <a href="mailto:${OWNER_EMAIL}" style="color:#d8b4fe;text-decoration:underline;">${OWNER_EMAIL}</a> and say what you see on this screen.</p>`;
        }

        // Small notice (instead of the full "connecting" screen) while the server cannot be reached and saved accounts are shown
        function jbShowConnBanner() {
            if (document.getElementById('jb-conn-banner')) return;
            const b = document.createElement('div'); b.id = 'jb-conn-banner'; b.setAttribute('role', 'status');
            b.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9500;max-width:92vw;display:flex;gap:10px;align-items:center;padding:9px 14px;border-radius:12px;background:rgba(60,38,6,.94);border:1px solid rgba(251,191,36,.55);color:#fde68a;font:600 12px/1.3 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.4)';
            const t = document.createElement('span'); t.textContent = "Can't reach the server yet - trying again. Your saved accounts are safe.";
            const bt = document.createElement('button'); bt.type = 'button'; bt.textContent = 'Details';
            bt.style.cssText = 'flex:none;padding:4px 10px;border-radius:8px;border:1px solid rgba(251,191,36,.6);background:rgba(251,191,36,.15);color:#fde68a;font:700 12px system-ui,sans-serif;cursor:pointer';
            bt.onclick = function () {
                jbQuickMode = false; document.documentElement.classList.remove('jb-quick'); b.remove();
                const scr = document.getElementById('startup-screen'); if (scr) { scr.classList.remove('hidden'); scr.style.opacity = ''; scr.style.transition = ''; }
            };
            b.appendChild(t); b.appendChild(bt); document.body.appendChild(b);
        }
        function jbHideConnBanner() { const b = document.getElementById('jb-conn-banner'); if (b) b.remove(); }
        function showStartupProblem(result, waitedMs) {
            startupFailed = true;
            if (jbQuickMode && document.body.classList.contains('jb-has-saved')) {
                jbShowConnBanner();   // saved accounts stay usable: only a small notice, the full diagnostics are one tap away
            } else if (jbQuickMode) {   // the silent check failed: bring the full screen (with the retry button) back
                jbQuickMode = false;
                document.documentElement.classList.remove('jb-quick');
                const scr0 = document.getElementById('startup-screen');
                if (scr0) { scr0.classList.remove('hidden'); scr0.style.opacity = ''; scr0.style.transition = ''; }
            }
            setStartupState('failed');
            setStartupText("Can't connect to server", startupDiag && !startupDiag.online ? 'You seem to be offline. Your account is not affected.' : 'This is a connection problem. Your account is not affected.');
            const act = startupEl('startup-actions'); if (act) act.classList.remove('hidden');
            const pb = startupEl('startup-problems'); if (pb) pb.classList.remove('hidden');
            renderStartupProblems();
            const det = startupEl('startup-details');
            if (det) {
                const d = startupDiag || {};
                det.textContent = 'Internet: ' + (d.online ? 'connected' : 'offline') + ' · Security check: ' + (d.appCheck || 'unknown') + (d.appCheckError ? ' (' + d.appCheckError + ')' : '') + ' · Site: ' + location.hostname +
                    ' · Connection: ' + (d.mode || 'standard') + ' · Reason: ' + (result && result.reason || 'unknown') + ' · Waited ' + Math.round((waitedMs || 0) / 1000) + ' s · Retrying automatically…';
            }
        }

        function tickStartup(run, t0) {
            if (run !== startupRun || startupFailed) return;
            const secs = Math.round((Date.now() - t0) / 1000);
            if (Date.now() - t0 >= STARTUP_SLOW_MS) {
                setStartupText('Still connecting…', 'This is taking longer than usual (' + secs + ' s). You can retry now, or just wait.');
                const act = startupEl('startup-actions'); if (act) act.classList.remove('hidden');
            } else {
                setStartupText('Securing your connection…', SX_SUBS[Math.min(sxStage, 4)]);
            }
        }

        function finishStartup() {
            startupRun++; clearInterval(startupTicker); clearTimeout(startupRetryTimer);
            startupDone = true; startupFailed = false;
            window.__bootReady = true; clearTimeout(window.__bootTimer);
            try { sessionStorage.setItem(JB_STARTUP_KEY, String(Date.now())); } catch (e) {}
            try { sessionStorage.removeItem('jb_repair_done'); } catch (e) {}
            setTimeout(() => { try { jbSweepExpiredLocks(); } catch (e) {} }, 4000);   // tidy up expired network blocks in the background
            jbHideConnBanner();
            const el = startupEl('startup-screen');
            if (el && jbQuickMode) { el.classList.add('hidden'); stopStartupTips(); stopLowAnimation(); sxStopCipher(); }
            else if (el) {
                setStartupText('Securing your session…', 'Finishing the last checks…');
                const extra = sxFinish();   // the remaining checklist steps tick off one by one, then the lock closes
                setTimeout(() => {
                    setStartupText('Secure connection ready', 'Opening JB HUB…');
                    setStartupState('ok');
                    const burst = (document.body && document.body.classList.contains('perf-disable-animations')) ? 120 : 520; // let the lock click shut + ring burst
                    setTimeout(() => {
                        el.style.transition = 'opacity .25s'; el.style.opacity = '0';
                        setTimeout(() => { el.classList.add('hidden'); }, 280);
                    }, burst);
                }, extra);
            }
            if (typeof window['refreshAuthEntry'] === 'function') window['refreshAuthEntry'](); // saved accounts if any, otherwise the login page
            startLiveNotifications();                                                    // admin notifications also reach people on the login page
        }

        async function runStartupCheck(auto) {
            const run = ++startupRun;
            clearInterval(startupTicker); clearTimeout(startupRetryTimer);
            const t0 = Date.now();
            if (!auto) {
                startupFailed = false;
                if (!jbQuickMode) {
                setStartupState('connecting');
                const act = startupEl('startup-actions'); if (act) act.classList.add('hidden');
                const pb = startupEl('startup-problems'); if (pb) pb.classList.add('hidden');
                const det = startupEl('startup-details'); if (det) det.textContent = '';
                sxReset();
                setStartupText('Securing your connection…', SX_SUBS[1]);
                startupTicker = setInterval(() => tickStartup(run, t0), 1000);
                }
            } else {
                const det = startupEl('startup-details'); if (det) det.textContent = 'Trying again…';
            }
            // Some devices/in-app browsers wrongly report "offline", so the server is always tried (shorter wait if they say offline)
            if (!navigator.onLine && !auto) setStartupText('Securing your connection…', 'Your device says it is offline – checking anyway…');
            let result = await probeServer(auto ? 8000 : (navigator.onLine ? STARTUP_FAIL_MS : 6000));
            if (run !== startupRun) return;
            // "Permission denied" while App Check is on usually means an old/invalid cached security token: fetch a fresh one and try again
            if (!result.ok && result.reason === 'denied' && appCheckActive) {
                setStartupText('Still connecting…', 'Refreshing the security check…');
                sxRender();
                try { await Promise.race([firebase.appCheck().getToken(true), new Promise(r => setTimeout(r, 8000))]); } catch (e) {}
                result = await probeServer(STARTUP_FAIL_MS);
                if (run !== startupRun) return;
            }
            // Networks that block WebSockets: switch to the slower but more compatible long-polling connection and try once more
            if (!result.ok && result.reason !== 'denied' && navigator.onLine && enableCompatMode()) {
                setStartupText('Still connecting…', 'Trying a more compatible connection method…');
                sxRender();
                result = await probeServer(STARTUP_FAIL_MS);
                if (run !== startupRun) return;
            }
            clearInterval(startupTicker);
            if (result.ok) { if (compatModeOn) rememberCompatMode(); finishStartup(); return; }
            startupDiag = await diagnoseStartup();
            if (run !== startupRun) return;
            // First failure in this tab and the device is online: clear the old connection data automatically (same as the Repair button), once
            let repairedAlready = true; try { repairedAlready = !!sessionStorage.getItem('jb_repair_done'); } catch (e) {}
            if (!auto && !repairedAlready && navigator.onLine) { window.jbRepairConnection(); return; }
            showStartupProblem(result, Date.now() - t0);
            startupRetryTimer = setTimeout(() => runStartupCheck(true), STARTUP_AUTO_RETRY_MS);
        }

        // ----- Repair connection -----
        // Some browsers keep old connection data (an outdated security-check token, the stored Firebase login, a forced connection mode) that
        // makes the server unreachable until the visitor clears the browser data by hand. This clears ONLY that data, then reloads.
        // Saved accounts and every other JB HUB setting stay untouched.
        window.jbRepairConnection = async function () {
            try { sessionStorage.setItem('jb_repair_done', '1'); } catch (e) {}
            try { setStartupText('Repairing the connection…', 'Clearing old connection data on this device. Your saved accounts stay.'); } catch (e) {}
            try { localStorage.removeItem('jb_net_mode'); } catch (e) {}
            try { Object.keys(localStorage).filter(k => /^firebase[:-]/i.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
            try { Object.keys(sessionStorage).filter(k => /^firebase[:-]/i.test(k)).forEach(k => sessionStorage.removeItem(k)); } catch (e) {}
            try { await Promise.race([firebase.app().delete(), new Promise(r => setTimeout(r, 1500))]); } catch (e) {}   // closes the open connections so the stored data can be removed
            try {
                let names = ['firebaseLocalStorageDb', 'firebase-app-check-database', 'firebase-heartbeat-database', 'firebase-installations-database'];
                if (indexedDB.databases) { const dbs = await indexedDB.databases(); names = names.concat(dbs.map(d => d.name).filter(n => n && /^firebase/i.test(n))); }
                await Promise.all(Array.from(new Set(names)).map(n => new Promise(res => { try { const rq = indexedDB.deleteDatabase(n); rq.onsuccess = rq.onerror = rq.onblocked = () => res(); } catch (e) { res(); } setTimeout(res, 1500); })));
            } catch (e) {}
            try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } } catch (e) {}
            try { if (navigator.serviceWorker) { const regs = await navigator.serviceWorker.getRegistrations(); regs.forEach(r => r.unregister()); } } catch (e) {}
            try { sessionStorage.removeItem(JB_STARTUP_KEY); } catch (e) {}
            window.location.reload();
        };
        window.retryStartup = function () { runStartupCheck(false); };
        window.addEventListener('online', () => { if (!startupDone) runStartupCheck(false); });

        // ===== Secure-connection loader engine =====
        // The checklist follows what really happens: HTTPS channel -> server reached -> encrypted tunnel -> database access check -> workspace sync.
        // The lock only closes (and the screen turns green) once the server has genuinely answered.
        const SX_STEPS = [
            () => location.protocol === 'https:' ? 'Opening secure HTTPS channel' : 'Opening channel (not HTTPS)',
            () => compatModeOn ? 'Contacting server (compatible mode)' : 'Contacting server',
            () => 'Opening encrypted tunnel',
            () => appCheckActive ? 'Verifying app & access (App Check)' : 'Verifying access rules',
            () => 'Syncing your workspace'
        ];
        const SX_SUBS = ['Checking the secure channel…', 'Reaching the JB HUB server…', 'Locking the connection with encryption…', 'Checking that this app may use the database…', 'Loading your workspace…'];
        const SX_LIFT = ['-8px', '-8px', '-6px', '-3px', '-1px', '0px'];
        let sxStage = 1, sxCipherTimer = null, sxFinal = [];
        function sxHex() { return Math.floor(Math.random() * 65536).toString(16).toUpperCase().padStart(4, '0'); }
        function sxNewFinal() { sxFinal = [sxHex(), sxHex(), sxHex(), sxHex(), sxHex()]; }
        function sxCipherDraw() {
            const el = document.getElementById('sx-cipher'); if (!el) return;
            const locked = Math.min(sxStage, 5);
            el.innerHTML = sxFinal.map((g, i) => i < locked ? '<span class="k">' + g + '</span>' : sxHex()).join('<i>·</i>');
        }
        function sxRender() {
            const scr = document.getElementById('startup-screen'); if (!scr) return;
            const failed = scr.classList.contains('startup-fail');
            scr.querySelectorAll('#sx-steps li').forEach((li, i) => {
                li.className = i < sxStage ? 'done' : (i === sxStage ? (failed ? 'fail' : 'active') : '');
                const label = SX_STEPS[i] ? SX_STEPS[i]() : '';
                if (li.textContent !== label) li.textContent = label;
            });
            scr.style.setProperty('--sx-lift', SX_LIFT[Math.min(sxStage, 5)]);   // the lock's shackle comes down as the link gets secured
            scr.classList.toggle('sx-secure', sxStage >= 3);
            // progress arc around the shield, security badges that light up, and the Low-mode lock (open until fully secured)
            const arc = document.getElementById('sx-arc');
            if (arc) arc.style.strokeDashoffset = (496.4 * (1 - Math.min(sxStage, 5) / 5)).toFixed(1);
            scr.querySelectorAll('#sx-badges span').forEach(b => {
                const need = +b.getAttribute('data-s'), https = location.protocol === 'https:';
                b.classList.toggle('on', sxStage >= need && (need !== 1 || https));
            });
            const lowIcon = scr.querySelector('.sx-lowlock i');
            if (lowIcon) lowIcon.className = 'fa ' + ((sxStage >= 5 || scr.classList.contains('startup-ok')) ? 'fa-lock' : 'fa-lock-open');
            const t = document.getElementById('startup-title'), sub = document.getElementById('startup-sub');
            if (t && sub && /^Securing your connection/.test(t.textContent) && !failed) sub.textContent = SX_SUBS[Math.min(sxStage, 4)];
            sxCipherDraw();
        }
        // one ring pings out from the shield every time a security step completes
        function sxPing() {
            const e = document.querySelector('#startup-screen .sx-ping'); if (!e) return;
            e.classList.remove('go'); void e.getBoundingClientRect(); e.classList.add('go');
        }
        window.sxSetStage = function (n) { if (n > sxStage) { sxStage = Math.min(n, 5); sxRender(); sxPing(); } };
        function sxReset() { sxStage = 1; sxNewFinal(); sxRender(); }
        function sxStartCipher() {
            sxStopCipher();
            const b = document.body || {};
            const calm = b.classList && b.classList.contains('perf-disable-animations') || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            const fast = b.classList && (b.classList.contains('gfx-high') || b.classList.contains('gfx-ultra'));
            sxCipherTimer = setInterval(sxCipherDraw, calm ? 500 : (fast ? 90 : 160));
        }
        function sxStopCipher() { clearInterval(sxCipherTimer); sxCipherTimer = null; }
        // finishes the remaining steps one after another; returns how long that takes (ms)
        function sxFinish() {
            const low = document.body && document.body.classList.contains('perf-disable-animations');
            const gap = low ? 0 : 110, left = Math.max(0, 5 - sxStage);
            for (let k = 1; k <= left; k++) {
                if (gap === 0) sxStage = Math.min(5, sxStage + 1);
                else setTimeout(() => { sxStage = Math.min(5, sxStage + 1); sxRender(); sxPing(); }, k * gap);
            }
            if (gap === 0) sxRender();
            return left * gap + 60;
        }
        function sxBuildRain() {
            const r = document.getElementById('sx-rain'); if (!r || r.childElementCount) return;
            const cols = window.innerWidth < 640 ? 9 : 18, ch = '0123456789ABCDEF';
            let h = '';
            for (let i = 0; i < cols; i++) {
                let t = ''; const n = 26 + (i * 7) % 14;
                for (let j = 0; j < n; j++) t += ch[Math.floor(Math.random() * 16)];
                h += '<span style="left:' + ((i + 0.5) / cols * 100).toFixed(1) + '%;animation-duration:' + (7 + (i % 5) * 1.7).toFixed(1) + 's;animation-delay:-' + ((i * 1.3) % 9).toFixed(1) + 's;">' + t + '</span>';
            }
            r.innerHTML = h;
        }
        sxNewFinal(); sxBuildRain(); sxRender(); sxStartCipher();

        // Hover spotlight: the glow on glass cards follows the mouse (High / Ultra only, mouse devices only)
        (function () {
            if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
            let raf = 0, last = null;
            document.addEventListener('pointermove', e => {
                last = e;
                if (raf) return;
                raf = requestAnimationFrame(() => {
                    raf = 0;
                    const b = document.body;
                    if (!last || !b || !(b.classList.contains('gfx-high') || b.classList.contains('gfx-ultra'))) return;
                    const g = last.target && last.target.closest ? last.target.closest('.glass') : null;
                    if (!g) return;
                    const r = g.getBoundingClientRect();
                    g.style.setProperty('--mx', (last.clientX - r.left) + 'px');
                    g.style.setProperty('--my', (last.clientY - r.top) + 'px');
                });
            }, { passive: true });
        })();


        startStartupTips();
        startLowAnimation();
        runStartupCheck(false);


        // Helper: Calculate exact age in years
        function getAgeInYears(dobStr) {
            if (!dobStr) return -1;
            const dob = new Date(dobStr);
            if (isNaN(dob.getTime())) return -1;
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
                age--;
            }
            return age;
        }

        // Fetch pre-login global settings from Firebase
        db.ref('settings').on('value', snap => {
            if (snap.exists()) {
                globalSettings = snap.val();
                if (!globalSettings.maintenance) globalSettings.maintenance = {};
                if (!globalSettings.shutdown) globalSettings.shutdown = { enabled: false, mediaType: 'none', mediaUrl: '', customHtml: '', websiteUrl: '', message: '' };
                const abt = document.getElementById('prelogin-about-text');
                const thx = document.getElementById('prelogin-thanks-text');
                if (abt && globalSettings.aboutText) abt.innerHTML = sanitizeRichHtml(globalSettings.aboutText);
                if (thx && globalSettings.specialThanks) thx.innerHTML = renderSpecialThanksHtml(globalSettings.specialThanks);

                // Keep already-authenticated users on the shutdown lock screen
                // synchronized even though they never enter the dashboard.
                // Firebase pushes every saved shutdown change here, so message,
                // image, audio, video, Custom HTML, and website content can be
                // re-rendered immediately without a manual page refresh.
                if (currentUser && !currentUser.isAdmin) {
                    if (typeof window['syncShutdownLockdown'] === 'function') window['syncShutdownLockdown']();
                }
            }
        });

        window.openModal = function(title, desc, inputsHtml, onConfirm) {
            document.getElementById('modal-title').innerText = title;
            document.getElementById('modal-desc').innerText = desc;
            document.getElementById('modal-inputs').innerHTML = inputsHtml;
            document.getElementById('custom-modal').classList.remove('hidden');
            if (window.bgSetWarp) window.bgSetWarp(true);   // dots stretch into lines while a menu is open
            
            const confirmBtn = document.getElementById('modal-btn-confirm');
            const newConfirmBtn = confirmBtn.cloneNode(true);
            confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
            
            newConfirmBtn.onclick = () => {
                onConfirm();
                closeModal();
            };
        }

        window.closeModal = function() {
            document.getElementById('custom-modal').classList.add('hidden');
            if (window.bgSetWarp) window.bgSetWarp(false);

            if (settingsModalOpen) {
                settingsModalOpen = false;
                const gearIcon = document.getElementById('settings-gear-icon');
                if (gearIcon) {
                    gearIcon.classList.remove('spin-on-close');
                    void gearIcon.offsetWidth; // force reflow so the animation restarts even if triggered twice in a row
                    gearIcon.classList.add('spin-on-close');
                }
            }
        }

        // Canvas Particle Background - quality follows the Graphics mode
        const canvas = document.getElementById('canvas-bg');
        const ctx = canvas.getContext('2d');
        const BG_QUALITY = {
            // scale = canvas resolution vs the screen, fps = frame cap, density = particles per 10,000 px of screen,
            // max / maxMobile = hard caps, glow = glow blur. Phones get lower caps so "Ultra" never floods a small screen.
            medium: { scale: 0.5, fps: 30, density: 0.22, max: 40,  maxMobile: 22, glow: 0 },
            high:   { scale: BG_IS_MOBILE ? 0.75 : 1, fps: BG_IS_MOBILE ? 45 : 60, density: 0.40, max: 80,  maxMobile: 40, glow: 0 },
            ultra:  { scale: Math.min(window.devicePixelRatio || 1, BG_IS_MOBILE ? 1.25 : 2), fps: BG_IS_MOBILE ? 45 : 60, density: 0.70, max: 150, maxMobile: 55, glow: BG_IS_MOBILE ? 3 : 6 }
        };
        let particles = [], step = 0;
        let bgW = window.innerWidth, bgH = window.innerHeight;
        let bgQ = BG_QUALITY.medium, bgRunning = false, bgLast = 0;
        let bgLoad = 1;                       // 1 = full quality; the auto-tuner lowers it if the device cannot keep up
        let bgWarp = 0, bgWarpTarget = 0, bgPulseTimer = null;
        const bgPtr = { x: -9999, y: -9999, t: 0 };

        function bgTargetCount() {
            const cap = (BG_IS_MOBILE ? bgQ.maxMobile : bgQ.max) * (BG_LOW_END ? 0.6 : 1);
            const byArea = (bgW * bgH) / 10000 * bgQ.density * bgLoad;
            return Math.max(10, Math.min(Math.round(cap * bgLoad), Math.round(byArea)));
        }

        // A particle is a glowing dot with a depth (far = small and slow, near = bigger and faster).
        function makeParticle(anywhere) {
            const z = Math.random();
            return {
                x: Math.random() * bgW,
                y: anywhere ? Math.random() * bgH : -12,
                z: z,
                r: 0.7 + z * 1.7,
                bx: (Math.random() - 0.5) * 0.25,        // resting drift
                by: 0.30 + z * 1.0,
                vx: 0, vy: 0,
                op: 0.30 + Math.random() * 0.55,
                tw: Math.random() * 6.28, tws: 0.012 + Math.random() * 0.02
            };
        }

        function sizeBackground() {
            bgQ = BG_QUALITY[gfxMode] || BG_QUALITY.medium;
            bgW = window.innerWidth; bgH = window.innerHeight;
            canvas.width = Math.max(1, Math.round(bgW * bgQ.scale));
            canvas.height = Math.max(1, Math.round(bgH * bgQ.scale));
            ctx.setTransform(bgQ.scale, 0, 0, bgQ.scale, 0, 0); // draw in screen pixels, the canvas just stores fewer/more
            const n = bgTargetCount();
            while (particles.length < n) { const q = makeParticle(true); q.vx = q.bx; q.vy = q.by; particles.push(q); }
            particles.length = n;
        }

        function drawBackgroundFrame(k) {
            step += 0.002 * k;
            const grad = ctx.createLinearGradient(0, 0, bgW, bgH);
            const h1 = (Math.sin(step) * 120) + 120;
            const h2 = (Math.cos(step * 0.7) * 120) + 240;

            grad.addColorStop(0, `hsl(${h1 % 360}, 70%, 12%)`);
            grad.addColorStop(0.5, `hsl(${(h1 + 60) % 360}, 75%, 10%)`);
            grad.addColorStop(1, `hsl(${h2 % 360}, 80%, 14%)`);

            ctx.shadowBlur = 0;
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, bgW, bgH);

            // menu open (or a pulse) -> bgWarpTarget = 1: dots stretch into speed lines, then ease back into dots
            bgWarp += (bgWarpTarget - bgWarp) * Math.min(1, 0.09 * k);
            if (Math.abs(bgWarp - bgWarpTarget) < 0.003) bgWarp = bgWarpTarget;
            const warp = BG_REDUCED ? bgWarp * 0.25 : bgWarp;
            const speedMul = (BG_REDUCED ? 0.4 : 1) * (1 + warp * 4.5);

            const touching = !BG_REDUCED && (performance.now() - bgPtr.t) < 140;   // finger / mouse is moving over the page
            const R = BG_IS_MOBILE ? 75 : 110, R2 = R * R;

            ctx.lineCap = 'round';
            if (bgQ.glow) { ctx.shadowColor = 'rgba(168, 85, 247, 0.9)'; ctx.shadowBlur = bgQ.glow; }
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // push away from the pointer / finger
                if (touching) {
                    const dx = p.x - bgPtr.x, dy = p.y - bgPtr.y, d2 = dx * dx + dy * dy;
                    if (d2 < R2 && d2 > 0.01) {
                        const d = Math.sqrt(d2), f = (1 - d / R) * 1.1 * (0.5 + p.z);
                        p.vx += (dx / d) * f * k; p.vy += (dy / d) * f * k;
                    }
                }
                // spring back to the resting drift (gives the soft, bouncy feel)
                p.vx += (p.bx - p.vx) * 0.045 * k;
                p.vy += (p.by - p.vy) * 0.045 * k;

                p.x += p.vx * k * speedMul;
                p.y += p.vy * k * speedMul;
                if (p.y > bgH + 30) { p.y = -30; p.x = Math.random() * bgW; p.vx = p.bx; p.vy = p.by; }
                if (p.x < -30) p.x = bgW + 30; else if (p.x > bgW + 30) p.x = -30;

                p.tw += p.tws * k;
                const alpha = Math.min(1, Math.max(0.05, p.op * (0.72 + 0.28 * Math.sin(p.tw))));

                // direction of travel; length grows with warp and with how hard the pointer pushed it
                const vxs = p.vx * speedMul, vys = p.vy * speedMul;
                const sp = Math.sqrt(vxs * vxs + vys * vys) || 1;
                const push = Math.hypot(p.vx - p.bx, p.vy - p.by);
                const len = warp * (14 + p.z * 46) + Math.min(24, push * 7) + 0.2;   // 0.2 = a plain dot
                ctx.strokeStyle = `rgba(${p.z > 0.6 ? '233, 213, 255' : '255, 255, 255'}, ${alpha})`;
                ctx.lineWidth = p.r * 1.6;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x - (vxs / sp) * len, p.y - (vys / sp) * len);
                ctx.stroke();
            }
        }

        // menu open / close -> dots become lines, then settle back
        window.bgSetWarp = function (on) { bgWarpTarget = on ? 1 : 0; };
        window.addEventListener('pointermove', e => { bgPtr.x = e.clientX; bgPtr.y = e.clientY; bgPtr.t = performance.now(); }, { passive: true });
        window.addEventListener('pointerdown', e => { bgPtr.x = e.clientX; bgPtr.y = e.clientY; bgPtr.t = performance.now(); }, { passive: true });

        let bgSlow = 0, bgSamples = 0, bgNoTuneUntil = 0;
        function bgFrame(now) {
            if (!bgRunning) return;
            requestAnimationFrame(bgFrame);
            if (document.hidden) { bgLast = now; return; }
            const gap = now - bgLast;
            if (gap < 1000 / bgQ.fps - 2) return;                 // frame-rate cap
            bgLast = now;
            drawBackgroundFrame(Math.min(gap / 16.667, 4));       // same speed at 30 or 60 fps

            // auto-tuner: if frames keep arriving much slower than the cap, quietly use fewer particles
            if (now > bgNoTuneUntil) {
                bgSamples++; if (gap > (1000 / bgQ.fps) * 1.7) bgSlow++;
                if (bgSamples >= 60) {
                    if (bgSlow > 24 && bgLoad > 0.4) { bgLoad = Math.max(0.4, bgLoad * 0.75); sizeBackground(); bgNoTuneUntil = now + 4000; }
                    bgSamples = 0; bgSlow = 0;
                }
            }
        }

        function startBackground() {
            if (bgRunning || gfxMode === 'low') return;
            bgRunning = true;
            bgLast = performance.now();
            requestAnimationFrame(bgFrame);
        }

        // called whenever the Graphics mode changes
        window.updateBackgroundQuality = function () {
            if (gfxMode === 'low') { bgRunning = false; return; } // Low: canvas hidden by CSS, no loop at all
            bgLoad = 1; bgSlow = 0; bgSamples = 0;
            sizeBackground();
            drawBackgroundFrame(0);
            startBackground();
        };

        // First paint gets one cheap static frame; the animation starts once the page has finished loading
        sizeBackground();
        if (gfxMode !== 'low') {
            drawBackgroundFrame(0);
            const beginAnimation = () => startBackground();
            const afterLoad = () => ('requestIdleCallback' in window) ? requestIdleCallback(beginAnimation, { timeout: 3000 }) : setTimeout(beginAnimation, 1500);
            if (document.readyState === 'complete') afterLoad(); else window.addEventListener('load', afterLoad, { once: true });
        }

        // resize: ignore tiny height changes (mobile address bar) so the canvas is not rebuilt constantly
        let bgResizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(bgResizeTimer);
            bgResizeTimer = setTimeout(() => {
                if (gfxMode === 'low') return;
                if (window.innerWidth !== bgW || Math.abs(window.innerHeight - bgH) > 150) sizeBackground();
            }, 200);
        });

        window.showToast = function(msg, type = 'success') {
            const toast = document.getElementById('toast');
            const icon = document.getElementById('toast-icon');
            document.getElementById('toast-msg').innerText = msg;
            
            toast.className = `fixed top-5 z-50 transform translate-y-0 opacity-100 transition-all duration-300 px-6 py-3 rounded-xl shadow-lg font-medium text-sm flex items-center space-x-2 text-white pointer-events-auto ${type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'}`;
            icon.className = `fa ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`;

            if (toastTimeout) clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.remove('translate-y-0', 'opacity-100');
                toast.classList.add('-translate-y-24', 'opacity-0');
            }, 3000);
        }

        window.togglePass = function(id) {
            const input = document.getElementById(id);
            const icon = document.getElementById(`eye-${id}`);
            if (!input) return;
            input.type = input.type === 'password' ? 'text' : 'password';
            if (icon) icon.className = input.type === 'password' ? 'fa fa-eye' : 'fa fa-eye-slash';
        }

        window.checkPasswordStrength = function(inputId = 'password', barId = 'strength-bar', textId = 'strength-text') {
            const input = document.getElementById(inputId);
            const bar = document.getElementById(barId);
            const text = document.getElementById(textId);
            if (!input || !bar || !text) return;

            const pass = input.value;
            let score = 0;
            if (pass.length > 5) score++;
            if (pass.length > 8) score++;
            if (/[A-Z]/.test(pass)) score++;
            if (/[0-9!@#$%^&*]/.test(pass)) score++;

            if (pass.length === 0) { bar.style.width = '0%'; bar.className = 'h-full bg-red-500 transition-all duration-300'; text.innerText = 'Too Weak'; }
            else if (score <= 1) { bar.style.width = '25%'; bar.className = 'h-full bg-red-500 transition-all duration-300'; text.innerText = 'Too Weak'; }
            else if (score === 2) { bar.style.width = '50%'; bar.className = 'h-full bg-yellow-500 transition-all duration-300'; text.innerText = 'Fair'; }
            else if (score === 3) { bar.style.width = '75%'; bar.className = 'h-full bg-blue-500 transition-all duration-300'; text.innerText = 'Strong'; }
            else { bar.style.width = '100%'; bar.className = 'h-full bg-emerald-500 transition-all duration-300'; text.innerText = 'Very Strong'; }
        }
        async function emailTakenByOther(email, ownKey) { return false; }

        // Username rules: at least 3 characters, and none of the characters Firebase keys
        // cannot hold (@ is also blocked because login treats "@" as an email).
        function usernameRuleError(username) {
            const u = String(username || '').trim();
            if (u.length < 3) return 'Username must be at least 3 characters';
            if (u.length > 20) return 'Username can be at most 20 characters';
            if (!/^[A-Za-z0-9_ -]+$/.test(u)) return 'Username can only contain letters, numbers, spaces, _ and -';
            return '';
        }

        // Which part of sign-up is running, so an unexpected error can say WHERE it happened (shown as "Ref: code · step").
        let jbStep = '';

        // ---- one-tap Google login ----
        // Firebase keeps a Google sign-in on the device until it is signed out. For a saved Google account that asked to stay
        // signed in, tapping it uses that session (the server re-checks it) instead of opening the Google pop-up.
        let authReadyPromise = null;
        function waitForAuthReady() {
            if (!authReadyPromise) authReadyPromise = new Promise(resolve => {
                let done = false;
                const finish = (u) => { if (!done) { done = true; resolve(u || null); } };
                try { const unsub = auth.onAuthStateChanged(u => { try { unsub(); } catch (e) {} finish(u); }); } catch (e) { finish(null); }
                setTimeout(() => finish(auth.currentUser), 4000);
            });
            return authReadyPromise;
        }
        const SAVED_ACCOUNTS_KEY = 'jb_saved_accounts';
        const MAX_SAVED_ACCOUNTS = 5; // username of the account being signed in with a saved password (one tap)

        function getSavedAccounts() {
            try {
                const list = JSON.parse(localStorage.getItem(SAVED_ACCOUNTS_KEY) || '[]');
                return Array.isArray(list) ? list.filter(a => a && typeof a.u === 'string' && a.u) : [];
            } catch (e) { return []; }
        }
        function setSavedAccounts(list) {
            try {
                if (list.length) localStorage.setItem(SAVED_ACCOUNTS_KEY, JSON.stringify(list.slice(0, MAX_SAVED_ACCOUNTS)));
                else localStorage.removeItem(SAVED_ACCOUNTS_KEY);
            } catch (e) {}
        }
        function rememberAccountOnThisDevice(user) {
            if (!user || !user.username) return;
            const k = user.username.toLowerCase();
            const all = getSavedAccounts();
            const prev = all.find(a => a.u.toLowerCase() === k);
            const rest = all.filter(a => a.u.toLowerCase() !== k);
            const entry = { u: user.username, g: user.googleAccount === true, e: String(user.authEmail || user.email || '').toLowerCase(), t: Date.now() };
            if (prev && prev.pw) entry.pw = prev.pw;      // keep an already saved (encrypted) password
            if (prev && prev.gs) entry.gs = true;         // keep "stay signed in with Google"
            rest.unshift(entry);
            setSavedAccounts(rest);
        }

        // ---- encryption helpers (AES-GCM, key can never be exported from the browser) ----
        function idbRequest(req) {
            return new Promise((resolve, reject) => { req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
        }
        function idbOpen() {
            const open = indexedDB.open('jb_secure', 1);
            open.onupgradeneeded = () => open.result.createObjectStore('keys');
            return idbRequest(open);
        }
        async function getDeviceKey(createIfMissing) {
            const idb = await idbOpen();
            let key = await idbRequest(idb.transaction('keys', 'readonly').objectStore('keys').get('device'));
            if (!key && createIfMissing) {
                key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
                await idbRequest(idb.transaction('keys', 'readwrite').objectStore('keys').put(key, 'device'));
            }
            return key || null;
        }
        async function deleteDeviceKey() {
            try { const idb = await idbOpen(); await idbRequest(idb.transaction('keys', 'readwrite').objectStore('keys').delete('device')); } catch (e) {}
        }
        const toB64 = buf => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
        const fromB64 = str => Uint8Array.from(atob(str), c => c.charCodeAt(0));
        const aad = username => new TextEncoder().encode(String(username).toLowerCase()); // ties the secret to its account

        async function encryptPassword(username, password) {
            const key = await getDeviceKey(true);
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(username) }, key, new TextEncoder().encode(password));
            return { iv: toB64(iv), ct: toB64(ct) };
        }
        async function decryptPassword(username, blob) {
            try {
                const key = await getDeviceKey(false);
                if (!key || !blob) return null;
                const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(blob.iv), additionalData: aad(username) }, key, fromB64(blob.ct));
                return new TextDecoder().decode(plain);
            } catch (e) { return null; }
        }

        // set (or with null, delete) the encrypted password of a saved account
        async function setSavedPassword(username, passwordOrNull) {
            const k = String(username || '').toLowerCase();
            let blob = null;
            if (passwordOrNull) { try { blob = await encryptPassword(username, passwordOrNull); } catch (e) { return false; } }
            const list = getSavedAccounts();
            const entry = list.find(a => a.u.toLowerCase() === k);
            if (!entry) return false;
            if (blob) entry.pw = blob; else delete entry.pw;
            setSavedAccounts(list);
            if (!list.some(a => a.pw)) deleteDeviceKey();   // no encrypted passwords left: drop the key too
            return true;
        }

        // ===== Device suspension: 10 wrong passwords in a row = login blocked on this device for 1 day =====
        const LOGIN_SUSPEND_AFTER = 10;                       // wrong attempts in a row (counted until a correct login)
        const LOGIN_SUSPEND_MS = 24 * 60 * 60 * 1000;         // 1 day
        let totalFailsMem = 0, suspendedUntilMem = 0;         // fallback if localStorage is unavailable

        // ===== Shared login lock (stored in the database, per network) =====
        // Wrong passwords are also counted in  loginLocks/<SHA-256 of the visitor's IP>  so clearing the browser data or using
        // another browser on the same network does not reset the counter. The raw IP is never stored. Every record has an
        // expiry time (exp) and is deleted automatically once it has expired. (A MAC address cannot be read by a web page.)
        const IP_LOCK_AFTER = 10;                 // wrong passwords from one network inside the window
        const IP_LOCK_MS = 60 * 60 * 1000;        // lock length: 1 hour       (database rules allow at most about 1 hour)
        const IP_WINDOW_MS = 60 * 60 * 1000;      // failures older than 1 hour are forgotten and the record is deleted
        let ipLockUntilMem = 0;                   // lock end, in this device's clock
        let ipKeyPromise = null, ipKeyFailedAt = 0, lastIpFailPromise = null;
        // What happened the last time the shared locks were used. In the browser console type:  __jbLockDiag
        const lockDiag = { ipKey: 'not used yet', ipSave: 'not used yet', accountSave: 'not used yet', ipRecord: null, accountRecord: null };
        function lockErr(e) { return String((e && (e.code || e.message)) || e || 'error'); }
        // which lock is blocking: this browser ("device"), this network/IP ("network") or both
        function suspendKind() {
            let t = suspendedUntilMem;
            try { const v = parseInt(localStorage.getItem('jb_device_suspended_until') || '0', 10); if (v > t) t = v; } catch (e) {}
            const dev = t > Date.now(), net = ipLockUntilMem > Date.now();
            return dev && net ? 'both' : (net ? 'network' : 'device');
        }
        function suspendMessage() {
            const k = suspendKind(), left = suspendLeftText();
            if (k === 'network') return 'Too many wrong passwords from this network (IP address). Login is blocked for ' + left + '.';
            if (k === 'both') return 'Too many wrong passwords on this device and this network. Login is blocked for ' + left + '.';
            return 'Too many wrong passwords on this device. Login is blocked for ' + left + '.';
        }
        function getIpKey() {
            if (!ipKeyPromise && Date.now() - ipKeyFailedAt < 60000) return Promise.resolve('');   // lookup just failed (blocked/offline): do not slow every login down
            if (!ipKeyPromise) {
                ipKeyPromise = (async () => {
                    let ip = '';
                    const sources = [
                        ['/cdn-cgi/trace', t => (String(t).match(/^ip=(.+)$/m) || [])[1]],                                  // own domain (works when the site is behind Cloudflare)
                        ['https://api.ipify.org?format=json', t => { try { return JSON.parse(t).ip; } catch (e) { return ''; } }]  // fallback
                    ];
                    for (const [url, parse] of sources) {
                        try {
                            const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 4000);
                            const r = await fetch(url, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctrl.signal });
                            clearTimeout(to);
                            if (!r.ok) continue;
                            const v = String(parse(await r.text()) || '').trim();
                            if (/^[0-9a-fA-F:.]{3,45}$/.test(v)) { ip = v; break; }
                        } catch (e) {}
                    }
                    if (!ip || !(window.crypto && crypto.subtle)) return '';
                    if (ip.indexOf(':') !== -1) ip = ip.split(':').slice(0, 4).join(':');   // IPv6: use the network part (one user owns a whole /64)
                    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('jbhub-login-lock|' + ip));
                    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
                })().then(k => { if (!k) { ipKeyPromise = null; ipKeyFailedAt = Date.now(); } return k; }).catch(() => { ipKeyPromise = null; ipKeyFailedAt = Date.now(); return ''; });
            }
            return ipKeyPromise;
        }
        // ----- Automatic clean-up of EXPIRED network (IP) blocks -----
        // A block record normally disappears when the blocked network visits again. Records of networks that never come back used to stay
        // forever. Now ANY visitor's browser (any IP address, logged in or not) removes records that have been expired for more than a minute.
        // It can only ask for expired records (the database rules refuse any other question) and can only delete expired ones.
        // At most once every 10 minutes per tab, 25 records per round, 4 rounds, and it stays silent if anything is not allowed.
        async function jbSweepExpiredLocks() {
            try {
                if (!navigator.onLine || typeof db === 'undefined') return 0;
                let last = 0; try { last = Number(sessionStorage.getItem('jb_sweep_at')) || 0; } catch (e) {}
                if (Date.now() - last < 10 * 60 * 1000) return 0;
                try { sessionStorage.setItem('jb_sweep_at', String(Date.now())); } catch (e) {}
                const cutoff = Date.now() + (await getServerOffset()) - 60000;
                let removed = 0;
                for (let round = 0; round < 4; round++) {
                    const snap = await db.ref('loginLocks').orderByChild('exp').endAt(cutoff).limitToFirst(25).once('value');
                    const keys = [];
                    snap.forEach(ch => { const v = ch.val(); if (v && typeof v.exp === 'number' && v.exp < cutoff) keys.push(ch.key); });
                    if (!keys.length) break;
                    const res = await Promise.allSettled(keys.map(k => db.ref('loginLocks/' + k).remove()));
                    removed += res.filter(r => r.status === 'fulfilled').length;
                    if (keys.length < 25) break;
                }
                return removed;
            } catch (e) { return 0; }   // not allowed yet / offline: nothing to do
        }
        async function getServerOffset() {
            try { const o = await db.ref('.info/serverTimeOffset').once('value'); return Number(o.val()) || 0; } catch (e) { return 0; }
        }
        // counts one wrong password for this network
        async function recordIpFailure() {
            try {
                const key = await getIpKey();
                if (!key) { lockDiag.ipKey = 'FAILED: could not read the IP address (blocked or offline)'; lockDiag.ipSave = 'skipped'; return; }
                lockDiag.ipKey = 'ok';
                const off = await getServerOffset();
                const res = await db.ref('loginLocks/' + key).transaction(cur => {
                    const now = Date.now() + off;
                    const live = !!(cur && typeof cur.exp === 'number' && cur.exp >= now);
                    const fails = live ? (Number(cur.fails) || 0) + 1 : 1;
                    if (fails > 50) return;                                         // already locked: stop counting
                    let until = live ? (Number(cur.until) || 0) : 0;
                    if (fails >= IP_LOCK_AFTER) until = Math.max(until, now + IP_LOCK_MS);
                    const exp = until > now ? until + 5 * 60 * 1000 : now + IP_WINDOW_MS;
                    return { fails: fails, until: until, exp: exp, t: firebase.database.ServerValue.TIMESTAMP };
                }, undefined, false);
                const v = res && res.snapshot && res.snapshot.val();
                lockDiag.ipSave = (res && res.committed) ? 'saved (fails=' + (v && v.fails) + ')' : 'NOT saved (aborted)';
                if (v && typeof v.until === 'number' && v.until > Date.now() + off) {
                    ipLockUntilMem = v.until - off;
                    try { updateLoginSuspendUI(); } catch (e) {}
                }
            } catch (e) { lockDiag.ipSave = 'ERROR: ' + lockErr(e); jbLogErr('ip lock save', e); }
        }

        function getTotalLoginFails() {
            let n = totalFailsMem;
            try { const v = parseInt(localStorage.getItem('jb_login_fails_total') || '0', 10); if (v > n) n = v; } catch (e) {}
            return n;
        }
        function setTotalLoginFails(n) {
            totalFailsMem = n;
            try { if (n > 0) localStorage.setItem('jb_login_fails_total', String(n)); else localStorage.removeItem('jb_login_fails_total'); } catch (e) {}
        }
        function getSuspendedUntil() {
            let t = suspendedUntilMem;
            try { const v = parseInt(localStorage.getItem('jb_device_suspended_until') || '0', 10); if (v > t) t = v; } catch (e) {}
            if (t && Date.now() >= t) {                        // local suspension is over
                suspendedUntilMem = 0; t = 0;
                try { localStorage.removeItem('jb_device_suspended_until'); } catch (e) {}
            }
            if (ipLockUntilMem && Date.now() >= ipLockUntilMem) ipLockUntilMem = 0;   // shared lock is over
            return Math.max(t, ipLockUntilMem);
        }
        function isDeviceSuspended() { return getSuspendedUntil() > Date.now(); }
        function suspendLeftText() {
            const mins = Math.max(1, Math.ceil((getSuspendedUntil() - Date.now()) / 60000));
            const h = Math.floor(mins / 60), m = mins % 60;
            return h > 0 ? (h + 'h ' + m + 'm') : (m + 'm');
        }
        function suspendDevice() {
            suspendedUntilMem = Date.now() + LOGIN_SUSPEND_MS;
            try { localStorage.setItem('jb_device_suspended_until', String(suspendedUntilMem)); } catch (e) {}
            setTotalLoginFails(0);
            setLoginFails(0);
        }
        function updateLoginSuspendUI() {
            const box = document.getElementById('login-suspend-box');
            if (!box) return;
            const show = !isSignupMode && isDeviceSuspended();
            box.classList.toggle('hidden', !show);
            if (show) {
                const t = document.getElementById('login-suspend-text');
                if (t) t.textContent = suspendMessage() + ' Try again later.';
            }
        }

        // ===== Login captcha: required after more than 3 wrong login attempts =====
        const LOGIN_FAIL_LIMIT = 3;                    // after this many wrong attempts the captcha appears
        const LOGIN_FAIL_RESET_MS = 30 * 60 * 1000;    // old failures are forgotten after 30 minutes
        let loginCaptchaCode = '';
        let loginFailsMem = { c: 0, t: 0 };            // fallback if localStorage is unavailable

        function getLoginFails() {
            let o = loginFailsMem;
            try {
                const saved = JSON.parse(localStorage.getItem('jb_login_fails') || 'null');
                if (saved && typeof saved.c === 'number' && saved.c > o.c) o = saved;
            } catch (e) {}
            return (o.c > 0 && Date.now() - o.t <= LOGIN_FAIL_RESET_MS) ? o.c : 0;
        }
        function setLoginFails(n) {
            loginFailsMem = { c: n, t: Date.now() };
            try {
                if (n > 0) localStorage.setItem('jb_login_fails', JSON.stringify(loginFailsMem));
                else localStorage.removeItem('jb_login_fails');
            } catch (e) {}
        }
        function loginCaptchaNeeded() { return getLoginFails() >= LOGIN_FAIL_LIMIT; }

        function makeCaptchaCode(len) {
            // Capitals + small letters + digits. Left out on purpose: 0 O 1 I l (look alike) and the small versions of
            // c k o p s u v w x z (they look the same as their capitals, so people could not tell which case is meant).
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabdefghijmnqrty23456789';
            const hasUpper = c => /[A-Z]/.test(c), hasLower = c => /[a-z]/.test(c);
            for (let attempt = 0; attempt < 50; attempt++) {
                const buf = new Uint32Array(len);
                if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
                else for (let i = 0; i < len; i++) buf[i] = Math.floor(Math.random() * 4294967295);
                let out = '';
                for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
                if (hasUpper(out) && hasLower(out)) return out;     // every captcha contains at least one capital AND one small letter
            }
            return 'Ab3dK';
        }

        // Draws a distorted captcha on the given canvas and returns the characters shown
        function drawCaptchaOn(cv) {
            if (!cv) return '';
            const g = cv.getContext('2d');
            const W = cv.width, H = cv.height;
            const rnd = (a, b) => a + Math.random() * (b - a);
            const code = makeCaptchaCode(5);

            const bg = g.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, '#1b1030'); bg.addColorStop(1, '#10203a');
            g.fillStyle = bg; g.fillRect(0, 0, W, H);

            for (let i = 0; i < 80; i++) {                    // speckle noise
                g.fillStyle = `rgba(${rnd(120, 255) | 0}, ${rnd(120, 255) | 0}, ${rnd(120, 255) | 0}, ${rnd(0.2, 0.6)})`;
                g.fillRect(rnd(0, W), rnd(0, H), 2, 2);
            }
            const step = W / (code.length + 1);
            for (let i = 0; i < code.length; i++) { // wobbly, rotated characters
                g.save();
                g.translate(step * (i + 1), H / 2 + rnd(-6, 6));
                g.rotate(rnd(-0.45, 0.45));
                g.font = `bold ${rnd(26, 34) | 0}px Arial, sans-serif`;
                g.textAlign = 'center'; g.textBaseline = 'middle';
                g.fillStyle = `hsl(${rnd(0, 360) | 0}, 85%, 75%)`;
                g.fillText(code[i], 0, 0);
                g.restore();
            }
            for (let i = 0; i < 4; i++) {                       // lines drawn over the text
                g.strokeStyle = `rgba(${rnd(150, 255) | 0}, ${rnd(150, 255) | 0}, ${rnd(150, 255) | 0}, 0.55)`;
                g.lineWidth = 1.5;
                g.beginPath();
                g.moveTo(rnd(0, W * 0.3), rnd(0, H));
                g.bezierCurveTo(rnd(0, W), rnd(0, H), rnd(0, W), rnd(0, H), rnd(W * 0.7, W), rnd(0, H));
                g.stroke();
            }
            return code;
        }

        function drawLoginCaptcha() {
            loginCaptchaCode = drawCaptchaOn(document.getElementById('login-captcha-canvas')) || loginCaptchaCode;
        }

        // shows/hides the captcha box (only on the Login form, never on Sign Up which has its own human check)
        function updateLoginCaptchaUI() {
            const box = document.getElementById('login-captcha-box');
            if (!box) return;
            const show = !isSignupMode && loginCaptchaNeeded();
            const wasHidden = box.classList.contains('hidden');
            box.classList.toggle('hidden', !show);
            if (show && (wasHidden || !loginCaptchaCode)) drawLoginCaptcha();
        }

        function resetLoginCaptcha() {
            setLoginFails(0);
            setTotalLoginFails(0);
            loginCaptchaCode = '';
            const input = document.getElementById('login-captcha-input');
            if (input) input.value = '';
            updateLoginCaptchaUI();
        }

        // called after every wrong username/email/password; returns how many wrong attempts so far
        function registerLoginFailure() {
            const n = getLoginFails() + 1;
            setLoginFails(n);
            const total = getTotalLoginFails() + 1;
            setTotalLoginFails(total);
            if (total >= LOGIN_SUSPEND_AFTER) suspendDevice();   // 10 wrong passwords in a row: 1-day suspension
            lastIpFailPromise = recordIpFailure();                // the same failure is counted for this network (auto-expiring record)
            const input = document.getElementById('login-captcha-input');
            if (input) input.value = '';
            const box = document.getElementById('login-captcha-box');
            if (box && !box.classList.contains('hidden')) drawLoginCaptcha(); // fresh code after each failed attempt
            else updateLoginCaptchaUI();
            return n;
        }

        // ===== Same protection inside the app: Google account creation, Account tab, Delete account =====
        // Uses the same counters as the login page: captcha after 3 wrong passwords, 1-day device suspension after 10.
        const accountCaptchaCodes = {};
        function drawAccountCaptcha(prefix) {
            accountCaptchaCodes[prefix] = drawCaptchaOn(document.getElementById(prefix + '-canvas')) || '';
            const i = document.getElementById(prefix + '-input');
            if (i) i.value = '';
        }
        window.refreshAccountCaptcha = function (prefix) {
            drawAccountCaptcha(prefix);
            const i = document.getElementById(prefix + '-input');
            if (i) i.focus();
        };

        function getAgeCategory(dobStr) {
            if (!dobStr) return "Adult (26–39 years)";
            const age = getAgeInYears(dobStr);
            if (age < 0) return "Adult (26–39 years)";

            if (age <= 1) return "Infant (0–1 year)";
            if (age <= 3) return "Toddler (1–3 years)";
            if (age <= 5) return "Preschooler (3–5 years)";
            if (age <= 9) return "Child (6–9 years)";
            if (age <= 12) return "Pre-Teen / Tween (10–12 years)";
            if (age <= 17) return "Teenager / Adolescent (13–17 years)";
            if (age <= 25) return "Young Adult (18–25 years)";
            if (age <= 39) return "Adult (26–39 years)";
            if (age <= 59) return "Middle-Aged Adult (40–59 years)";
            if (age <= 64) return "Mature Adult (60–64 years)";
            if (age <= 74) return "Senior / Senior Adult (65–74 years)";
            if (age <= 84) return "Elderly (75–84 years)";
            if (age <= 99) return "Very Elderly (85–99 years)";
            if (age <= 109) return "Centenarian (100–109 years)";
            return "Supercentenarian (110+ years)";
        }

        // Plays the .screen-fade-out animation on a full-screen overlay, then
        // hides it (and runs an optional callback) once the fade finishes —
        // used so welcome/ban/other-device/dashboard transitions fade out
        // instead of snapping away via the instant 'hidden' class. The delay
        // is deliberately a bit longer than the CSS animation (0.4s) so the
        // fade is never cut off a frame early.
        function fadeOutAndHide(element, callback) {
            if (!element) { if (callback) callback(); return; }
            element.classList.add('screen-fade-out');
            setTimeout(() => {
                element.classList.add('hidden');
                element.classList.remove('screen-fade-out');
                if (callback) callback();
            }, 430);
        }

        // ===== Temporary admin notifications =====
        // An admin writes one short message to  liveNotification  with an expiry time. Every member who is logged in
        // (online) sees it as a banner right away and it disappears by itself. Nobody who comes online after it expired sees it.
        // (state variables for these notifications are declared near the top of the script, before the page first uses them)

        // The bar and the "12 s left" label are updated by script (not by a CSS transition), so they also work in Low graphics
        // mode, where all CSS animations are switched off, and they start from the right size even right after the banner appears.
        function stopLiveCountdown() {
            if (liveNoteRaf) { cancelAnimationFrame(liveNoteRaf); liveNoteRaf = null; }
            clearInterval(liveNoteTick); liveNoteTick = null;
        }
        function runLiveCountdown(n) {
            stopLiveCountdown();
            const bar = document.getElementById('live-notification-bar');
            const label = document.getElementById('live-notification-time');
            const first = n.expiresAt - serverNow();
            let total = n.createdAt ? n.expiresAt - n.createdAt : first;
            if (!(total >= first && total <= 600000)) total = Math.max(first, 1000);
            const paint = () => {
                const left = Math.max(0, n.expiresAt - serverNow());
                if (bar) bar.style.width = Math.max(0, Math.min(100, left / total * 100)) + '%';
                if (label) label.textContent = left >= 60000 ? '· ' + Math.ceil(left / 60000) + ' min left' : '· ' + Math.ceil(left / 1000) + ' s left';
                return left;
            };
            paint();
            const low = document.body && document.body.classList.contains('perf-disable-animations');
            if (low) liveNoteTick = setInterval(paint, 250);
            else { const loop = () => { if (paint() > 0) liveNoteRaf = requestAnimationFrame(loop); }; liveNoteRaf = requestAnimationFrame(loop); }
        }

        function hideLiveNotification() {
            stopLiveCountdown();
            clearTimeout(liveNoteTimer); liveNoteTimer = null; shownLiveNoteId = null;
            const box = document.getElementById('live-notification');
            if (box) box.classList.add('hidden');
        }

        window.dismissLiveNotification = function () {
            if (shownLiveNoteId) dismissedLiveNotes.add(shownLiveNoteId);
            hideLiveNotification();
        };

        function showLiveNotification(n) {
            const remaining = n.expiresAt - serverNow();
            if (remaining <= 0) { hideLiveNotification(); return; }
            const box = document.getElementById('live-notification');
            const text = document.getElementById('live-notification-text');
            if (!box || !text) return;
            text.textContent = n.text;                      // textContent: a message can never inject HTML
            box.classList.remove('hidden');                 // show first, so the bar is laid out before it is measured
            runLiveCountdown(n);
            shownLiveNoteId = n.id;
            clearTimeout(liveNoteTimer);
            liveNoteTimer = setTimeout(hideLiveNotification, remaining + 50);
        }

        function handleLiveNotificationSnapshot(snap) {
            const n = snap.val();
            if (!n || typeof n.text !== 'string' || !n.expiresAt || !n.id) { hideLiveNotification(); return; }
            if (dismissedLiveNotes.has(n.id) || n.id === shownLiveNoteId) return;
            if (n.expiresAt <= serverNow()) { hideLiveNotification(); return; }
            showLiveNotification(n);
        }

        // Starts once (right after the startup screen connects) and then keeps running: it covers the login page AND the logged-in app
        async function startLiveNotifications() {
            if (liveNoteRef || liveNoteStarting) return;
            liveNoteStarting = true;
            const token = ++liveNoteToken;
            try {
                const off = await db.ref('.info/serverTimeOffset').once('value');
                if (token !== liveNoteToken) return;
                liveNoteOffset = Number(off.val()) || 0;
                liveNoteRef = db.ref('liveNotification');
                liveNoteCb = liveNoteRef.on('value', handleLiveNotificationSnapshot);
            } catch (e) { console.warn('Notifications unavailable:', e); }
            finally { liveNoteStarting = false; }
        }

        function stopLiveNotifications() {
            liveNoteToken++;
            try { if (liveNoteRef && liveNoteCb) liveNoteRef.off('value', liveNoteCb); } catch (e) {}
            liveNoteRef = null; liveNoteCb = null;
            hideLiveNotification();
        }

        // ===== Account / admin / ban helpers (admin rights live in /admins, bans in /bans, keyed by Firebase uid) =====
        async function loadIsAdmin(uid) { try { return (await db.ref('admins/' + uid).once('value')).val() === true; } catch (e) { return false; } }
        async function readMyBan() { try { const u = auth.currentUser; if (!u) return null; return (await db.ref('bans/' + u.uid).once('value')).val(); } catch (e) { return null; } }
        function myBanRef() { const u = auth.currentUser; return u ? db.ref('bans/' + u.uid) : db.ref('bans/_none'); }
        async function findOwnRecords(uid) {
            const snap = await db.ref('users').orderByChild('authUid').equalTo(uid).once('value');
            const out = []; snap.forEach(c => { out.push({ key: c.key, val: c.val() }); }); return out;
        }

        // ===== Three-dots side menu =====
        function indexMenuItems() {
            // Number the visible items so they can animate in/out one after another.
            const items = Array.from(document.querySelectorAll('#side-menu .menu-item')).filter(el => el.offsetParent !== null);
            items.forEach((el, i) => { el.style.setProperty('--i', i); el.style.setProperty('--n', items.length); });
        }
        window.openSideMenu = function() {
            const dv = document.getElementById('dashboard-view');
            const loggedIn = !!currentUser && !!dv && !dv.classList.contains('hidden');
            // Before login only "Settings" is shown; everything else appears once signed in.
            document.getElementById('menu-app-items').classList.toggle('hidden', !loggedIn);
            indexMenuItems();
            const btn = document.getElementById('side-menu-toggle');
            btn.classList.remove('menu-closing');
            btn.classList.add('menu-open');
            btn.setAttribute('aria-expanded', 'true');
            document.getElementById('side-menu').classList.add('open');
            document.getElementById('side-menu').setAttribute('aria-hidden', 'false');
            document.getElementById('side-menu-overlay').classList.add('open');
        };
        let _menuClosingTimer = null;
        window.closeSideMenu = function() {
            const menu = document.getElementById('side-menu');
            if (!menu.classList.contains('open')) return;
            menu.classList.remove('open');
            menu.setAttribute('aria-hidden', 'true');
            document.getElementById('side-menu-overlay').classList.remove('open');
            const btn = document.getElementById('side-menu-toggle');
            btn.classList.remove('menu-open');
            btn.setAttribute('aria-expanded', 'false');
            // replay the bounce/spin on the dots button as the menu closes
            btn.classList.remove('menu-closing');
            void btn.offsetWidth;
            btn.classList.add('menu-closing');
            clearTimeout(_menuClosingTimer);
            _menuClosingTimer = setTimeout(() => btn.classList.remove('menu-closing'), 600);
        };
        window.toggleSideMenu = function() {
            try { if (navigator.vibrate && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) navigator.vibrate(8); } catch (e) {}
            document.getElementById('side-menu').classList.contains('open') ? closeSideMenu() : openSideMenu();
        };
        window.menuGoTo = function(tab) {
            closeSideMenu();
            if (!currentUser) return;
            if (typeof window['switchTab'] === 'function') window['switchTab'](tab);
        };
        window.menuOpenSettings = function() {
            closeSideMenu();
            openPerformanceSettingsModal();
        };
        window.menuLogout = function() {
            closeSideMenu();
            // asks first, so a mis-tap in the menu does not log you out
            openModal("Log out safely?", "You will be signed out on this device. Your notes and progress stay saved.", "", () => { if (typeof window['logout'] === 'function') window['logout'](); });
        };
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeSideMenu();
        });
        function authErrorMessage(err) {
            if (err && err.userSafe) return err.message;
            const code = err && err.code ? err.code : '';
            if (code === 'auth/weak-password') return 'Firebase Authentication requires a password of at least 6 characters. Change your JB HUB password to 6+ characters, then try again.';
            if (code === 'auth/email-already-in-use') return 'This email is already attached to another Firebase Authentication account. Ask an administrator to resolve the account link.';
            if (code === 'auth/wrong-password' || code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials' || code === 'auth/invalid-login-credential' || code === 'auth/user-not-found') return 'Could not connect this JB HUB account to Firebase Authentication. Check the email and current password.';
            if (code === 'auth/operation-not-allowed') return 'Enable Email/Password in Firebase Console → Authentication → Sign-in method.';
            if (code === 'auth/unauthorized-continue-uri' || code === 'auth/unauthorized-domain') return 'Add your website domain to Firebase Console → Authentication → Settings → Authorized domains.';
            if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a few minutes and try again.';
            if (code === 'auth/invalid-email') return 'That email address is not valid.';
            if (code === 'auth/requires-recent-login') return 'Please sign in again, then retry this action.';
            if (code === 'auth/network-request-failed') return 'Network problem. Check your internet connection (or turn off a VPN / ad blocker for this site) and try again.';
            if (code === 'auth/admin-restricted-operation') return 'Creating new accounts is switched off right now. Please try again later.';
            if (code === 'auth/quota-exceeded') return 'The email service is busy right now. Please try again in a little while.';
            // Messages written by this app (new Error('...')) are shown; raw Firebase / database errors are not.
            if (err && ((err.code && /^(auth\/|app-check|appCheck|database\/|PERMISSION)/i.test(err.code)) || /permission_denied|firebase|googleapis|https?:\/\//i.test(String(err.message || '')))) return genericErrorMessage(err);
            return (err && err.message) || genericErrorMessage(err);
        }
        // Raw server errors stay hidden, but a short reference (the error code + the step) is shown so the real cause can be found.
        function genericErrorMessage(err) {
            const code = err && (err.code || err.name) ? String(err.code || err.name).replace(/[^A-Za-z0-9_\/.-]/g, '').slice(0, 60) : 'error';
            return 'Something went wrong. Please try again. (Ref: ' + code + (jbStep ? ' · ' + jbStep : '') + ')';
        }   // { email, pw, started, timer, busy, tries }
        const EMAIL_PENDING_KEY = 'jb_pending_email';
        function clearPendingEmailMarker() { try { localStorage.removeItem(EMAIL_PENDING_KEY); } catch (e) {} }
        // Emails this account has been signed in with on THIS device (kept so a username login still finds the right one when the
        // profile and Firebase disagree, for example after the "undo this change" link in the old inbox was used).
        const EMAIL_KNOWN_KEY = 'jb_known_emails';
        function rememberKnownEmail(usernameKey, email) {
            try {
                const m = String(email || '').trim().toLowerCase(); if (!m || !usernameKey) return;
                const all = JSON.parse(localStorage.getItem(EMAIL_KNOWN_KEY) || '{}') || {};
                const list = (all[usernameKey] || []).filter(x => x !== m); list.unshift(m);
                all[usernameKey] = list.slice(0, 4);
                localStorage.setItem(EMAIL_KNOWN_KEY, JSON.stringify(all));
            } catch (e) {}
        }
        // Copies the verified Firebase email into the profile (email + authEmail + emailVerified). Returns true when something changed.
        async function syncProfileEmailWithAuth(au, key, rec) {
            const mail = String((au && au.email) || '').trim().toLowerCase();
            if (!mail || !au.emailVerified || !rec || !key) return false;
            if (rec.authUid && rec.authUid !== au.uid) return false;   // never point an account at a different login
            const inSync = String(rec.email || '').toLowerCase() === mail && String(rec.authEmail || '').toLowerCase() === mail && rec.emailVerified === true && rec.authUid === au.uid;
            if (inSync) return false;
            const upd = { email: mail, authEmail: mail, emailVerified: true, authUid: au.uid };
            [rec.authEmail, rec.email].forEach(prev => { if (prev && String(prev).toLowerCase() !== mail) rememberKnownEmail(key, prev); });   // keep the old address on this device
            rememberKnownEmail(key, mail);
            await db.ref('users/' + key).update(upd);
            Object.assign(rec, upd);
            return true;
        }
        function escapeHtml(str) {
            return String(str == null ? '' : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/`/g, "&#96;");
        }
        // Only http(s) links may be used for media / iframe sources
        function safeUrl(u) {
            try { const x = new URL(String(u || ''), location.href); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : ''; } catch (e) { return ''; }
        }
        // Makes an admin's <style> block safe: every rule is limited to the .jb-rich wrapper (so it cannot restyle the rest of the app),
        // downloads (url(), @import, fonts) and fixed-position overlays are dropped, and @keyframes names get a prefix.
        let _jbRichSeq = 0;
        function scopeRichCss(css, scopeClass) {
            const SCOPE = '.' + scopeClass, BAD = /url\s*\(|expression|javascript:|behavior|binding|@import|image-set/i;
            let sheet = null;
            try { sheet = new CSSStyleSheet(); sheet.replaceSync(String(css)); }
            catch (e) {
                try { const d = document.implementation.createHTMLDocument(''); const st = d.createElement('style'); st.textContent = String(css); d.head.appendChild(st); sheet = st.sheet; } catch (e2) { sheet = null; }
            }
            if (!sheet) return '';
            const splitTop = sel => { const out = []; let depth = 0, cur = ''; for (const ch of sel) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
            const scopeSel = sel => splitTop(sel).map(x => x.trim()).filter(Boolean).map(x => { x = x.replace(/^(html|body|:root)\b/i, SCOPE); return x.indexOf(SCOPE) === 0 ? x : SCOPE + ' ' + x; }).join(', ');
            const decls = st => {
                const a = [];
                for (let i = 0; i < st.length; i++) {
                    const prop = st[i]; let val = st.getPropertyValue(prop);
                    if (BAD.test(val)) continue;
                    if (prop === 'position' && /fixed|sticky/i.test(val)) continue;
                    if (prop === 'animation-name') val = val.split(',').map(n => { n = n.trim(); return (n === 'none' || !n) ? n : 'jbr-' + n.replace(/[^A-Za-z0-9_-]/g, ''); }).join(', ');
                    a.push(prop + ': ' + val + (st.getPropertyPriority(prop) ? ' !important' : ''));
                }
                return a.join('; ');
            };
            const walkRules = (rules, depth) => {
                let t = '';
                for (const r of Array.from(rules)) {
                    if (r.type === 1) { const d = decls(r.style); if (d) t += scopeSel(r.selectorText) + '{' + d + '}\n'; }
                    else if (r.type === 7) {
                        let kf = ''; for (const k of Array.from(r.cssRules)) { const d = decls(k.style); if (d) kf += k.keyText + '{' + d + '}'; }
                        if (kf) t += '@keyframes jbr-' + String(r.name).replace(/[^A-Za-z0-9_-]/g, '') + '{' + kf + '}\n';
                    }
                    else if (r.type === 4 && depth < 2) { const inner = walkRules(r.cssRules, depth + 1); if (inner) t += '@media ' + r.media.mediaText + '{' + inner + '}\n'; }
                }
                return t;
            };
            try { return walkRules(sheet.cssRules, 0); } catch (e) { return ''; }
        }

        // Turns what an admin typed as a link ("https://x.com", "www.x.com", "x.com/page") into a safe http(s) URL, or '' if it is not one.
        function normalizeRichUrl(u) {
            u = String(u == null ? '' : u).trim();
            if (!u) return '';
            if (/^https?:\/\//i.test(u)) return u;
            if (/^\/\//.test(u)) return 'https:' + u;
            if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';                       // any other scheme (javascript:, data:, ...) is refused
            if (/^(\/(?!\/)|\.{1,2}\/)[^\s<>"'`]*$/.test(u)) return u;                                      // same-site page: /about_us.html, ./page.html, ../x.html
            if (/^[\w.%-]+\.(html?|php|pdf|txt)([?#][^\s<>"'`]*)?$/i.test(u) && !/^www\./i.test(u)) return u; // bare file name: about_us.html
            if (/^(www\.|[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#]|$))/i.test(u)) return 'https://' + u;
            return '';
        }
        // Finds the web address a button was meant to open, from the many ways people write it:
        // window.open('url'), window.open("url", "_blank", "noopener"), location.href = "url", window.location = 'url', location.assign('url') ...
        function extractRichClickUrl(code) {
            const c = String(code || '');
            if (!/^\s*(?:window\.open|(?:window\.|document\.|top\.|self\.)?location(?:\.href|\.assign|\.replace)?)\s*[=(]/i.test(c)) return '';
            const m = c.match(/(['"`])\s*([^'"`<>\s]+)\s*\1/);
            return m ? normalizeRichUrl(m[2]) : '';
        }
        // Buttons made by sanitizeRichHtml carry a data-jb-url instead of a raw onclick; this opens it (only ever http/https).
        document.addEventListener('click', function(e) {
            const el = e.target && e.target.closest ? e.target.closest('[data-jb-url]') : null;
            if (!el) return;
            const u = safeUrl(el.getAttribute('data-jb-url'));
            if (u) { e.preventDefault(); window.open(u, '_blank', 'noopener,noreferrer'); }
        });

        // Sanitizer for admin-written About / Rules content. Keeps normal formatting, CSS classes, inline styles,
        // <style> blocks (scoped, see above), images, links and buttons; removes scripts, frames, forms, event handlers and javascript: links.
        function sanitizeRichHtml(html) {
            const TAGS = 'B STRONG I EM U S DEL INS MARK SMALL SUB SUP BR HR P DIV SPAN UL OL LI DL DT DD H1 H2 H3 H4 H5 H6 A BUTTON IMG FONT CENTER PRE CODE BLOCKQUOTE TABLE THEAD TBODY TFOOT TR TD TH SECTION ARTICLE HEADER FOOTER FIGURE FIGCAPTION LABEL';
            const ALLOWED = {}; TAGS.split(' ').forEach(t => { ALLOWED[t] = 1; });
            const ATTRS = { class:1, style:1, title:1, width:1, height:1, align:1, colspan:1, rowspan:1, alt:1, color:1, size:1, face:1 };
            // buttons may only run a few harmless, known actions
            const SAFE_CLICK = /^\s*(window\.open\(\s*'https?:\/\/[^'"<>\s]*'(\s*,\s*'_blank')?\s*\)|(window\.)?location\.href\s*=\s*'https?:\/\/[^'"<>\s]*'|switchTab\(\s*'[A-Za-z0-9_-]{1,30}'\s*\))\s*;?\s*$/;
            const scopeClass = 'jb-rich-' + (++_jbRichSeq);   // every rendered block gets its own scope, so one text can never restyle another
            const doc = new DOMParser().parseFromString('<body>' + String(html == null ? '' : html) + '</body>', 'text/html');
            const cleanStyle = v => String(v).split(';').map(x => x.trim()).filter(x => x && !/url\s*\(|expression|javascript|behavior|@import|binding|position\s*:\s*(fixed|sticky)/i.test(x)).join('; ');
            (function walk(node) {
                Array.from(node.childNodes).forEach(ch => {
                    if (ch.nodeType === 3) {
                        // spaces/newlines between tags would show up as blank lines in the pre-wrap boxes
                        if (!ch.nodeValue.trim() && /\n/.test(ch.nodeValue)) node.removeChild(ch);
                        return;
                    }
                    if (ch.nodeType !== 1) { node.removeChild(ch); return; }
                    if (ch.tagName === 'STYLE') {
                        const css = scopeRichCss(ch.textContent, scopeClass);
                        if (css) { const st = doc.createElement('style'); st.textContent = css; node.replaceChild(st, ch); } else node.removeChild(ch);
                        return;
                    }
                    if (!ALLOWED[ch.tagName]) {
                        if (/^(SCRIPT|IFRAME|FRAME|OBJECT|EMBED|NOSCRIPT|TEMPLATE|SVG|MATH|FORM|INPUT|TEXTAREA|SELECT|LINK|META|BASE)$/.test(ch.tagName)) { node.removeChild(ch); return; }
                        walk(ch);
                        while (ch.firstChild) node.insertBefore(ch.firstChild, ch);
                        node.removeChild(ch);
                        return;
                    }
                    Array.from(ch.attributes).forEach(a => {
                        const n = a.name.toLowerCase(), v = String(a.value);
                        if (n === 'style') { const c = cleanStyle(v); if (c) ch.setAttribute('style', c); else ch.removeAttribute('style'); }
                        else if (n === 'href' && ch.tagName === 'A') { if (!/^\s*(https?:|mailto:|tel:|#)/i.test(v)) { const fixed = normalizeRichUrl(v); if (fixed) ch.setAttribute('href', fixed); else ch.removeAttribute('href'); } }
                        else if (n === 'src' && ch.tagName === 'IMG') { if (!/^\s*(https?:\/\/|data:image\/(png|jpe?g|gif|webp);)/i.test(v)) ch.removeAttribute('src'); }
                        else if (n === 'onclick' && ch.tagName === 'BUTTON') {
                            const tabM = v.match(/^\s*switchTab\(\s*['"]([A-Za-z0-9_-]{1,30})['"]\s*\)\s*;?\s*$/);
                            const link = tabM ? '' : extractRichClickUrl(v);
                            if (tabM) ch.setAttribute('onclick', "switchTab('" + tabM[1] + "')");
                            else if (link) { ch.removeAttribute('onclick'); ch.setAttribute('data-jb-url', link); }
                            else ch.removeAttribute('onclick');
                        }
                        else if (n === 'class') { const c = v.split(/\s+/).filter(t => t && !/(^|:)(fixed|sticky)$/.test(t)).join(' '); if (c) ch.setAttribute('class', c); else ch.removeAttribute('class'); }   // no full-screen overlays (fixed / sticky), like the style filter
                        else if (n === 'target' || n === 'rel') { /* set below for links */ }
                        else if (!ATTRS[n]) ch.removeAttribute(a.name);
                    });
                    if (ch.tagName === 'A' && ch.getAttribute('href') && !/^\s*#/.test(ch.getAttribute('href'))) { ch.setAttribute('target', '_blank'); ch.setAttribute('rel', 'noopener noreferrer'); }
                    else { ch.removeAttribute('target'); ch.removeAttribute('rel'); }
                    if (ch.tagName === 'BUTTON') ch.setAttribute('type', 'button');
                    walk(ch);
                });
            })(doc.body);
            return '<div class="jb-rich ' + scopeClass + '">' + doc.body.innerHTML + '</div>';
        }
        // Client-side throttle for costly actions (the server-side limit still belongs in the database rules)
        const _jbThrottle = {};
        function jbThrottle(key, ms, msg) {
            const now = Date.now();
            if (_jbThrottle[key] && now - _jbThrottle[key] < ms) { showToast(msg || 'Please slow down a little.', 'error'); return false; }
            _jbThrottle[key] = now; return true;
        }

        // Setup Enter key navigation for form inputs across all views
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const target = e.target;
                if (target.tagName === 'INPUT' && target.type !== 'button' && target.type !== 'submit') {
                    const form = target.closest('form') || target.closest('#auth-form') || target.closest('.glass');
                    if (form) {
                        const inputs = Array.from(form.querySelectorAll('input:not([type="hidden"]):not([disabled]):not([type="checkbox"])')).filter(i => {
                            return i.offsetWidth > 0 || i.offsetHeight > 0 || i.getClientRects().length > 0;
                        });
                        const currentIndex = inputs.indexOf(target);
                        if (currentIndex !== -1 && currentIndex < inputs.length - 1) {
                            e.preventDefault();
                            inputs[currentIndex + 1].focus();
                        } else if (currentIndex === inputs.length - 1) {
                            if (form.id === 'auth-form' || form.closest('#auth-view')) {
                                e.preventDefault();
                                if (typeof window['handleAuth'] === 'function') window['handleAuth']();
                            }
                        }
                    }
                }
            }
        });

        document.addEventListener('DOMContentLoaded', initAllWaveLogos);
        initAllWaveLogos();

        // ===== Page hand-over: login page -> dashboard page =====
        const JB_TICKET_KEY = 'jb_dash_ticket';
        const JB_FLASH_KEY = 'jb_flash';
        const JB_TICKET_MAX_AGE_MS = 5 * 60 * 1000;
        // The login page leaves ONE pass for the dashboard page (kept only in this browser tab, never shared with other tabs or sites).
        function jbSaveDashboardTicket(usernameKey) {
            try {
                // n / c are only for the welcome screen (shown at once on the dashboard page); the dashboard re-checks everything itself
                const cu = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
                sessionStorage.setItem(JB_TICKET_KEY, JSON.stringify({ k: String(usernameKey), sid: mySessionId, t: Date.now(), u: (typeof auth !== 'undefined' && auth.currentUser && auth.currentUser.uid) || '', n: cu && cu.username ? String(cu.username).slice(0, 40) : '', c: cu && cu.dob ? String(getAgeCategory(cu.dob)).slice(0, 40) : '' }));
                return true;
            } catch (e) { return false; }
        }
        // Reading the pass also DELETES it, so a refresh, a bookmark, a copied link or a second tab can never reuse it.
        function jbTakeDashboardTicket() {
            try {
                const raw = sessionStorage.getItem(JB_TICKET_KEY);
                sessionStorage.removeItem(JB_TICKET_KEY);
                if (!raw) return null;
                const t = JSON.parse(raw);
                if (!t || typeof t.k !== 'string' || typeof t.sid !== 'string' || !t.k || !t.sid) return null;
                if (!(Date.now() - Number(t.t) < JB_TICKET_MAX_AGE_MS)) return null;
                return t;
            } catch (e) { return null; }
        }
        // Leaves the dashboard page for the login page; "flash" tells the login page what to show (ban notice, other device, ...).
        // These events go to the separate notice page (status.html). The address is built ONLY from this fixed list,
        // never from anything typed, stored or received, so it can not be turned into an open redirect.
        const JB_STATUS_PAGES = { ban: 'banned', otherdevice: 'otherdevice', removed: 'removed', shutdown: 'shutdown' };
        // true while the admin's shutdown is on (and its optional "ends at" time has not passed yet)
        function jbShutdownActive(cfg) {
            if (!cfg || cfg.enabled !== true) return false;
            const ends = Number(cfg.endsAt);
            return !(isFinite(ends) && ends > 0 && serverNow() >= ends);
        }
        function jbGoToLogin(flash) {
            jbLeavingForced = true;                                           // never show "Leave site? Changes may not be saved" here
            try { sessionStorage.removeItem(JB_TICKET_KEY); if (flash) sessionStorage.setItem(JB_FLASH_KEY, JSON.stringify(flash)); } catch (e) {}
            const t = flash && typeof flash.type === 'string' && Object.prototype.hasOwnProperty.call(JB_STATUS_PAGES, flash.type) ? JB_STATUS_PAGES[flash.type] : '';
            window.location.replace(t ? 'status.html#' + t : 'index.html');
        }