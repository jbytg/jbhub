/* JB HUB extras: small quality-of-life helpers shared by the login page, the dashboard and the About page.
   Nothing here touches your data or the Firebase connection; every part is optional and fails silently.
     1. "You are offline / back online" banner
     2. "Install app" button (Android / desktop) and an Add-to-Home-Screen hint (iPhone / iPad)
     3. Caps Lock warning on the dashboard's password boxes (the login page has its own)
     4. Keyboard shortcuts on the dashboard (press ? for the list)
     5. Reading progress bar + back-to-top button on the About page
     6. Accessibility helper: names for icon-only buttons and unlabeled boxes, hides decorative icons from screen readers
   Loaded with:  <script src="jb-extras.js"></script>                                                          */
(function () {
  'use strict';
  if (window.__jbExtras) return;
  window.__jbExtras = true;

  var doc = document;
  var reduce = false;
  try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function mk(tag, id, cls, text) {
    var n = doc.createElement(tag);
    if (id) n.id = id; if (cls) n.className = cls; if (text) n.textContent = text;
    return n;
  }
  function add(n) { (doc.body || doc.documentElement).appendChild(n); return n; }

  // ---------- look ----------
  var css = [
    '.jbx-net{position:fixed;top:0;left:0;right:0;z-index:9400;padding:8px 14px;text-align:center;font:600 13px/1.3 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#fff;background:#b91c1c;box-shadow:0 4px 18px rgba(0,0,0,.4);transform:translateY(-110%);transition:transform .25s ease}',
    '.jbx-net.on{transform:none}.jbx-net.ok{background:#047857}',
    '.jbx-pill{position:fixed;left:12px;bottom:12px;z-index:55;display:flex;align-items:center;gap:8px;max-width:calc(100% - 90px);padding:9px 12px;border-radius:14px;color:#fff;font:600 13px/1.3 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:linear-gradient(90deg,rgba(124,58,237,.92),rgba(37,99,235,.92));border:1px solid rgba(255,255,255,.2);box-shadow:0 10px 30px rgba(0,0,0,.45)}',
    '.jbx-pill button{font:inherit;color:#fff;cursor:pointer;border:0;background:rgba(255,255,255,.18);border-radius:9px;padding:6px 10px}',
    '.jbx-pill button.x{padding:4px 8px;background:transparent;font-size:16px;line-height:1;opacity:.85}',
    '.jbx-caps{position:fixed;z-index:9300;padding:5px 9px;border-radius:8px;background:#f59e0b;color:#1f1300;font:700 12px/1.2 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);pointer-events:none}',
    '.jbx-help{position:fixed;inset:0;z-index:9450;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,2,12,.72)}',
    '.jbx-card{width:100%;max-width:380px;max-height:100%;overflow:auto;padding:20px;border-radius:18px;color:#e5e7eb;font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:rgba(18,12,40,.96);border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 70px rgba(0,0,0,.6)}',
    '.jbx-card h2{margin:0 0 4px;font-size:17px;color:#c4b5fd}.jbx-card p{margin:0 0 12px;font-size:12px;color:#9ca3af}',
    '.jbx-row{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid rgba(255,255,255,.08)}',
    '.jbx-row kbd{font:700 12px ui-monospace,Menlo,Consolas,monospace;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);color:#fff;white-space:nowrap}',
    '.jbx-card button{margin-top:14px;width:100%;padding:10px;border:0;border-radius:11px;color:#fff;font-weight:700;cursor:pointer;background:linear-gradient(90deg,#7c3aed,#2563eb)}',
    '.jbx-bar{position:fixed;top:0;left:0;height:3px;width:0;z-index:9350;background:linear-gradient(90deg,#f472b6,#a78bfa,#60a5fa);pointer-events:none}',
    '.jbx-top{position:fixed;right:20px;bottom:88px;z-index:54;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);color:#fff;font-size:18px;cursor:pointer;background:rgba(18,12,40,.85);box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .2s,transform .2s}',
    '.jbx-top.on{opacity:1;pointer-events:auto;transform:none}',
    '@media (prefers-reduced-motion:reduce){.jbx-net,.jbx-top{transition:none}}'
  ].join('\n');
  var st = mk('style'); st.textContent = css; (doc.head || doc.documentElement).appendChild(st);

  // ---------- 1. offline / online banner ----------
  var net = null, netTimer = null;
  function netShow(text, ok) {
    if (!net) { net = add(mk('div', 'jbx-net', 'jbx-net')); net.setAttribute('role', 'status'); net.setAttribute('aria-live', 'polite'); }
    net.textContent = text; net.className = 'jbx-net on' + (ok ? ' ok' : '');
    if (netTimer) { clearTimeout(netTimer); netTimer = null; }
    if (ok) netTimer = setTimeout(function () { if (net) net.className = 'jbx-net' + ' ok'; }, 2600);
  }
  window.addEventListener('offline', function () { netShow('You are offline. JB HUB will reconnect by itself.', false); });
  window.addEventListener('online', function () { netShow('You are back online.', true); });
  if (navigator.onLine === false) { var t0 = setInterval(function () { if (doc.body) { clearInterval(t0); netShow('You are offline. JB HUB will reconnect by itself.', false); } }, 100); }

  // ---------- 2. install app ----------
  var installEvt = null, pill = null;
  var standalone = false;
  try { standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; } catch (e) {}
  function dismissed() { var t = Number(store('jbx_install_off')) || 0; return t && Date.now() - t < 7 * 86400000; }
  function closePill() { if (pill) { pill.remove(); pill = null; } }
  function pillBase(text) {
    closePill();
    pill = add(mk('div', 'jbx-pill', 'jbx-pill'));
    var s = mk('span', null, null, text); pill.appendChild(s);
    return pill;
  }
  function addClose() {
    var x = mk('button', null, 'x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', 'Hide');
    x.addEventListener('click', function () { store('jbx_install_off', String(Date.now())); closePill(); });
    pill.appendChild(x);
  }
  if (!standalone) {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); installEvt = e;
      if (dismissed()) return;
      pillBase('Install JB HUB as an app');
      var b = mk('button', null, null, 'Install'); b.type = 'button';
      b.addEventListener('click', function () {
        if (!installEvt) return;
        var ev = installEvt; installEvt = null; closePill();
        try { ev.prompt(); if (ev.userChoice && ev.userChoice.then) ev.userChoice.then(function (r) { if (!r || r.outcome !== 'accepted') store('jbx_install_off', String(Date.now())); }); } catch (x) {}
      });
      pill.appendChild(b); addClose();
    });
    window.addEventListener('appinstalled', function () { installEvt = null; closePill(); });
    var ua = String(navigator.userAgent || '');
    if (/iPhone|iPad|iPod/i.test(ua) && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua) && !dismissed() && !/\/status(\.html)?$/i.test(location.pathname)) {
      setTimeout(function () { if (!pill && doc.body) { pillBase('Install: tap Share, then "Add to Home Screen"'); addClose(); } }, 9000);
    }
  }

  // ---------- 3. Caps Lock warning ----------
  var caps = null;
  function capsHide() { if (caps) caps.style.display = 'none'; }
  function capsCheck(e) {
    var t = e.target;
    if (!t || !t.tagName || t.tagName !== 'INPUT' || t.type !== 'password') { capsHide(); return; }
    var on = false;
    try { on = !!(e.getModifierState && e.getModifierState('CapsLock')); } catch (x) {}
    if (!on) { capsHide(); return; }
    if (!caps) caps = add(mk('div', 'jbx-caps', 'jbx-caps', 'Caps Lock is on'));
    var r = t.getBoundingClientRect();
    caps.style.left = Math.max(8, r.left) + 'px'; caps.style.top = (r.bottom + 6) + 'px'; caps.style.display = 'block';
  }
  // The login page already has its own Caps Lock hint, so this one runs only on the dashboard: never two warnings at once.
  if (/dashboard/i.test(location.pathname)) {
    doc.addEventListener('keydown', capsCheck, true);
    doc.addEventListener('keyup', capsCheck, true);
    doc.addEventListener('focusout', capsHide, true);
    window.addEventListener('scroll', capsHide, true);
  }

  // ---------- 4. keyboard shortcuts (dashboard only) ----------
  var KEYS = [['n', 'notes', 'Notes'], ['c', 'chat', 'Global Chat'], ['a', 'arcade', 'Cyber Arcade'], ['b', 'bugs', 'Bug & Suggest'], ['l', 'leaderboard', 'Leaderboard'], ['t', 'tools', 'Tools'], ['r', 'rules', 'Admin Message'], ['u', 'account', 'Account'], ['i', 'about', 'About Us']];
  function onDashboard() { return !!doc.getElementById('tab-content') && typeof window.switchTab === 'function'; }
  function typing(t) {
    if (!t || !t.tagName) return false;
    var n = t.tagName;
    return n === 'INPUT' || n === 'TEXTAREA' || n === 'SELECT' || t.isContentEditable === true;
  }
  var help = null, gAt = 0;
  function helpClose() { if (help) { help.remove(); help = null; } }
  function helpOpen() {
    helpClose();
    help = add(mk('div', 'jbx-help', 'jbx-help'));
    var c = mk('div', null, 'jbx-card'); c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Keyboard shortcuts');
    c.appendChild(mk('h2', null, null, 'Keyboard shortcuts'));
    c.appendChild(mk('p', null, null, 'Press G, then a letter. Not active while you type or play a game.'));
    KEYS.forEach(function (k) {
      var row = mk('div', null, 'jbx-row'); row.appendChild(mk('span', null, null, k[2]));
      row.appendChild(mk('kbd', null, null, 'G ' + k[0].toUpperCase())); c.appendChild(row);
    });
    var r2 = mk('div', null, 'jbx-row'); r2.appendChild(mk('span', null, null, 'This list')); r2.appendChild(mk('kbd', null, null, '?')); c.appendChild(r2);
    var b = mk('button', null, null, 'Close'); b.type = 'button'; b.addEventListener('click', helpClose); c.appendChild(b);
    help.appendChild(c);
    help.addEventListener('click', function (e) { if (e.target === help) helpClose(); });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Escape' && help) { helpClose(); return; }
    if (!onDashboard() || typing(e.target)) return;
    if (typeof currentUser !== 'undefined' && !currentUser) return;
    if (typeof currentTab !== 'undefined' && currentTab === 'arcade') return;     // keys belong to the games there
    var k = String(e.key || '');
    if (k === '?') { e.preventDefault(); if (help) helpClose(); else helpOpen(); return; }
    var now = Date.now();
    if (k.toLowerCase() === 'g') { gAt = now; return; }
    if (gAt && now - gAt < 1500) {
      gAt = 0;
      for (var i = 0; i < KEYS.length; i++) {
        if (KEYS[i][0] === k.toLowerCase()) { e.preventDefault(); helpClose(); try { window.switchTab(KEYS[i][1]); } catch (x) {} return; }
      }
    }
  });

  // ---------- 5. About page: progress bar + back to top ----------
  if (/about_us/i.test(location.pathname)) {
    var bar = add(mk('div', 'jbx-bar', 'jbx-bar'));
    var up = mk('button', 'jbx-top', 'jbx-top', '\u2191'); up.type = 'button'; up.setAttribute('aria-label', 'Back to top'); add(up);
    up.addEventListener('click', function () { try { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); } });
    var tick = false;
    var upd = function () {
      tick = false;
      var h = doc.documentElement, max = Math.max(1, (h.scrollHeight || 1) - (window.innerHeight || 1)), y = window.pageYOffset || h.scrollTop || 0;
      bar.style.width = Math.min(100, Math.max(0, y / max * 100)) + '%';
      up.className = 'jbx-top' + (y > 700 ? ' on' : '');
    };
    window.addEventListener('scroll', function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(upd); } }, { passive: true });
    window.addEventListener('resize', upd); upd();
  }

  // ---------- 6. accessibility helper ----------
  // Gives screen readers a name for icon-only buttons / links and for boxes that only have a placeholder,
  // hides purely decorative Font Awesome icons, and marks the pop-up window as a dialog. Attributes only: nothing visible changes.
  var ICONS = {
    'fa-xmark': 'Close', 'fa-times': 'Close', 'fa-close': 'Close', 'fa-circle-xmark': 'Close', 'fa-trash': 'Delete', 'fa-trash-can': 'Delete', 'fa-trash-alt': 'Delete',
    'fa-pen': 'Edit', 'fa-pencil': 'Edit', 'fa-edit': 'Edit', 'fa-pen-to-square': 'Edit', 'fa-paper-plane': 'Send', 'fa-eye': 'Show password', 'fa-eye-slash': 'Hide password',
    'fa-bars': 'Menu', 'fa-ellipsis-vertical': 'More options', 'fa-ellipsis': 'More options', 'fa-copy': 'Copy', 'fa-clipboard': 'Copy', 'fa-gear': 'Settings', 'fa-cog': 'Settings',
    'fa-bell': 'Notifications', 'fa-share': 'Share', 'fa-share-nodes': 'Share', 'fa-arrow-up': 'Back to top', 'fa-arrow-left': 'Back', 'fa-chevron-left': 'Previous', 'fa-chevron-right': 'Next',
    'fa-plus': 'Add', 'fa-download': 'Download', 'fa-expand': 'Full screen', 'fa-play': 'Play', 'fa-pause': 'Pause', 'fa-rotate-right': 'Restart', 'fa-rotate': 'Restart',
    'fa-volume-high': 'Sound', 'fa-magnifying-glass': 'Search', 'fa-robot': 'JB AI assistant', 'fa-thumbtack': 'Pin', 'fa-star': 'Favourite', 'fa-moon': 'Night mode', 'fa-sun': 'Day mode',
    'fa-right-from-bracket': 'Log out', 'fa-sign-out-alt': 'Log out', 'fa-user-shield': 'Log out', 'fa-house': 'Home', 'fa-home': 'Home'
  };
  function iconName(el) {
    var list = el.getElementsByTagName ? el.getElementsByTagName('i') : [];
    for (var i = 0; i < list.length; i++) {
      var cls = String(list[i].className || '').split(/\s+/);
      for (var k = 0; k < cls.length; k++) if (ICONS[cls[k]]) return ICONS[cls[k]];
    }
    return '';
  }
  function hasName(el) {
    if (String(el.textContent || '').replace(/\s+/g, '') ) return true;
    if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title')) return true;
    var imgs = el.getElementsByTagName ? el.getElementsByTagName('img') : [];
    for (var i = 0; i < imgs.length; i++) if (imgs[i].getAttribute('alt')) return true;
    return false;
  }
  function patchOne(el) {
    var t = el.tagName;
    if (!t) return;
    if (t === 'BUTTON' || t === 'A' || el.getAttribute('role') === 'button') {
      if (!hasName(el)) { var n = iconName(el); if (n) el.setAttribute('aria-label', n); }
    } else if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') {
      var ty = String(el.type || '').toLowerCase();
      if (ty === 'hidden' || ty === 'submit' || ty === 'button' || ty === 'reset' || ty === 'image') return;
      if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return;
      var id = el.id;
      try { if (id && doc.querySelector('label[for="' + id + '"]')) return; if (el.closest && el.closest('label')) return; } catch (e) {}
      var nm = el.getAttribute('placeholder') || el.getAttribute('title') || el.getAttribute('name');
      if (nm) el.setAttribute('aria-label', String(nm).slice(0, 80));
    } else if (t === 'I') {
      if (!el.getAttribute('aria-hidden') && /\bfa-/.test(String(el.className || ''))) el.setAttribute('aria-hidden', 'true');
    }
  }
  function patchTree(root) {
    if (!root || root.nodeType !== 1) return;
    patchOne(root);
    var list = root.querySelectorAll ? root.querySelectorAll('button,a,[role="button"],input,textarea,select,i') : [];
    for (var i = 0; i < list.length; i++) patchOne(list[i]);
  }
  function patchDialog() {
    var m = doc.getElementById('custom-modal');
    if (m && !m.getAttribute('role')) { m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'JB HUB message'); }
  }
  window.__jbExtras = { a11y: { patchOne: patchOne, iconName: iconName } };
  var q = [], qOn = false;
  function flushQ() { qOn = false; var list = q; q = []; for (var i = 0; i < list.length; i++) patchTree(list[i]); patchDialog(); }
  function startA11y() {
    try { patchTree(doc.documentElement); patchDialog(); } catch (e) {}
    if (typeof MutationObserver !== 'function') return;
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) { var add = muts[i].addedNodes; for (var k = 0; k < add.length; k++) if (add[k].nodeType === 1) q.push(add[k]); }
        if (q.length && !qOn) { qOn = true; setTimeout(function () { try { flushQ(); } catch (e) { qOn = false; } }, 150); }
      }).observe(doc.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', startA11y); else startA11y();
})();
