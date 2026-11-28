# JB HUB — Complete Project Briefing for AI Assistants

**Purpose of this file:** give any AI (or developer) everything needed to understand JB HUB and to upgrade it safely. Read it fully before changing anything.
**Owner:** Johan Biju (brand: JB YT GAMER). **Live site:** https://hub.jbnet.dpdns.org/
**Document date:** 25 Nov 2026. Line numbers are not given because they change; function and element names are.

> **How to trust this document.** Items marked **[verified]** were read directly in the code or rules. Items marked **[check]** were inferred or were not inspected in detail — look at the code before relying on them. Nothing described here was tested in a live browser by the author of this file unless it says so.

---

## 0. Rules for an AI working on this project

1. **Read the code first.** Do not assume. `index.html` is ~10,400 lines; search it (`grep`) for the function names below.
2. **Never remove a security control to "make something work".** Find why it fails (usually the database rules, the CSP, or the token) and fix that.
3. **Every change that touches data must be checked against `database.rules.json`.** The rules are the real security; the page is only a user interface.
4. **Keep it a single static site.** There is no server of your own. Do not introduce a build step or backend unless the owner asks (see "Upgrade roadmap").
5. **Tell the owner clearly** what you changed, what you did not test, and which Firebase-console steps they must do (publish rules, App Check, etc.).
6. **Never put secrets in the page.** The Firebase `apiKey`, App Check site key and project IDs are public by design; private keys / service accounts are not allowed anywhere in the files.
7. **Do not promise what the code does not do.** Texts shown to users (terms, labels, messages) must stay true (for example, never say "encrypted" unless it is).
8. **Preserve existing behaviour** unless the owner asks otherwise. The owner is not a professional developer; explain in plain language.
9. After editing `index.html`, at minimum run a JavaScript syntax check of every inline `<script>` and validate `database.rules.json` as JSON.

---

## 1. What JB HUB is

A free, ad-free web platform: an **account-based cloud workspace** plus a **"Cyber Arcade"** with global leaderboards and community features, in a dark neon glassmorphism design (purple/pink/blue). It runs entirely in the browser; **Firebase** provides login and the database.

Main things users can do:

| Area | What it does |
|---|---|
| Accounts | Sign up with email verification, log in with username or email, Google sign-in, forgot password, saved accounts on a device |
| Notes | Private cloud notes (owner + admins only) |
| Global Chat | Public chat for signed-in users (messages normally vanish after ~24 h) |
| Cyber Arcade | 11 browser games, each with a global leaderboard |
| Bug & Suggest | Users send bug reports / suggestions; admins reply and set status |
| Leaderboard | Top scores per game |
| Tools | Links that open JB TV (free live TV) and JB GUARD (account-security helper) in new tabs |
| Admin Message ("rules" tab) | Text set by admins (rules / announcements) |
| Account | Change username/email/password, delete account, sign out |
| About | Dynamic About Us, rules, Special Thanks, links |
| Admin Panel | Moderation and site control (admins only) |
| JB AI | Small offline assistant (button in the corner) that answers questions about the site |

---

## 2. Files and deployment

| File | Role |
|---|---|
| `index.html` | **The whole app** (HTML + CSS + JavaScript, ~10k lines, single file) |
| `about_us.html` | Static About page for visitors/search engines (has its own CSP and keywords) |
| `jb-ai.js` | JB AI assistant (offline knowledge base + fuzzy matching, no network). `jb-ai_1.js` is an identical copy and is not used |
| `database.rules.json` | Firebase Realtime Database security rules — **published manually in the Firebase console** |
| `favicon/site.webmanifest` | PWA manifest (needs `web-app-manifest-192x192.png` and `512x512.png` in `/favicon/`) |
| `sitemap.xml`, `robots.txt` | SEO |
| `_headers` | Real HTTP security headers; works only on Cloudflare Pages / Netlify (ignored by GitHub Pages) |
| `.well-known/security.txt` | Where to report vulnerabilities (**contact line still needs the owner's real email**) |
| `README.md` | Public project description |
| `SECURITY_AUDIT_RESULT.md` | Result of the security audit with findings F-01 … F-18 |
| `logo.png`, `og-banner.png`, other icons | Assets (some must be supplied by the owner) |

**Hosting:** a static host on the domain `hub.jbnet.dpdns.org` (exact host **[check]**). Subdomains `tv.jbhub.ryzn.pro` (JB TV) and `guard.jbhub.ryzn.pro` (JB GUARD) are separate sites that are *only opened in new tabs*.

**Firebase project (public IDs):** project `jb-hub-93d7a`, Realtime Database `https://jb-hub-93d7a-default-rtdb.firebaseio.com`, auth domain `jb-hub-93d7a.firebaseapp.com`. Services used: **Authentication** (email/password + Google), **Realtime Database**, **App Check** (reCAPTCHA; enforcement is an owner console setting), Analytics ID present. Firebase **compat** SDK (global `firebase`, `auth`, `db`).

**Deploying a change:** upload files → publish `database.rules.json` in Firebase console if it changed → hard refresh (Ctrl+F5) → open browser console and check for red "Content Security Policy" or `PERMISSION_DENIED` errors.

---

## 3. Architecture of `index.html`

- **No framework, no bundler.** Plain JS in several inline `<script>` blocks, global functions and many `window.xxx = function` handlers called from inline `onclick`.
- **Styling:** Tailwind via the **runtime CDN** (`cdn.tailwindcss.com`; this is why the CSP needs `'unsafe-eval'`) plus a large custom `<style>` block. Icons: Font Awesome 6.4 (cdnjs). Fonts: Google Fonts (Inter, Orbitron).
- **Two main views:** `#auth-view` (login/signup/forgot/Google-signup/saved accounts) and `#dashboard-view` (after login). Inside the dashboard, `#side-menu` navigation switches tabs via `switchTab(tab)`, which calls `renderCurrentTabContent()` and fills `#tab-content`.
- **Tabs** (`TAB_TITLES`): `notes`, `chat`, `arcade`, `bugs`, `leaderboard`, `tools`, `rules` (shown as "Admin Message"), `account`, `about`, `admin`. Section renderers: `renderNotesTab`, `renderChatTab`, `renderArcadeTab` / `renderArcadeGameArea`, `renderBugReportsTab`, `renderLeaderboardTab`, `renderToolsTab`, `renderRulesTab`, `renderAccountTab`, `renderAboutTab`, `renderAdminTab`.
- **Overlays:** `#shutdown-screen` (whole-site shutdown), `renderMaintenanceScreen` (per-section maintenance), generic modal `openModal(title, desc, inputsHtml, onConfirm)` / `closeModal()`, toast `showToast(msg, type)`, terms pop-up `openTermsModal(checkboxId)`.
- **Graphics modes:** four graphics levels, low-graphics/animation switches, particle background (`startBackground`, `#canvas-bg`), reduced-motion CSS support. Startup splash with tips and a "problem solver" (`finishStartup`, `renderStartupProblems`).
- **State** is held in global variables, e.g. `currentUser`, `currentTab`, `notesData`, `chatData`, `bugReportsData`, `usersData`, `leaderboardData`, `globalSettings`, `presenceMap`, `adminUidMap`, `bansByUid`, `deletionsData`, `isSignupMode`. On logout these private caches are cleared.
- **Production logging guard:** on any host except localhost, `console.log/info/debug` are disabled. `jbLogErr(tag, e)` prints only an error **code** via `console.error`. For debugging use `console.error`, or open the site on `localhost`.
- **Leave-page warning:** a `beforeunload` prompt appears **only while a user is logged in**.

---

## 4. Features in detail

### 4.1 Accounts and sign-in
- **Email signup** — `startSignupWithEmailVerification` creates the Firebase Auth user, sends the verification email, and **does not create the database profile yet**. When the email is verified (button "I've verified my email" or automatic polling), `finishSignupAfterVerification` **refreshes the ID token, then writes `users/<username>`** (with retries on `PERMISSION_DENIED`). If a previous signup left an unfinished verified Firebase account, signing up again with the same email+password finishes it immediately.
- **Required fields:** username (3–20 chars; letters, digits, space, `_`, `-` **[check exact rule in `usernameRuleError`]**; stored lower-cased as the key), email, password (**minimum 8 for new passwords**; strength indicator; confirm field), date of birth, gender (Male/Female), a **captcha** (mixed-case, case-sensitive), and a **required tick for the Terms & Conditions** (shown in a pop-up; `TERMS_HTML`, `TERMS_VERSION`; **the agreement is not stored in the database by the owner's choice**).
- **Login** — `handleAuth()` (login branch): accepts **username or email**. For a username, `fetchLoginEmail(username)` reads `users/<name>/authEmail` (public read — see security issue F-01) and signs in with that email. Unverified emails are signed out. Legacy accounts are matched by `findOwnRecords`.
- **Google sign-in** — popup flow; a Google user without a profile gets the "create your account" form (username, DOB, gender, terms tick) — `finishGoogleSignup`. Google accounts have no password.
- **Forgot password** — Firebase reset email (`sendPasswordResetEmail`), with a captcha and throttling (`jbThrottle`); does not reveal whether the email exists.
- **Saved accounts on this device** — optional tick. Stores username (and email for Google) in `localStorage`; if the user also ticks "Also save my login", the **password is stored encrypted (AES-GCM) with a non-extractable key in IndexedDB** (`encryptPassword`, `decryptPassword`, `getDeviceKey`, `setSavedPassword`); one tap on the account logs in through the normal `handleAuth` (all locks still apply). A saved password that stops working is deleted. **Risk:** any script running on the site origin could use that key — this is why the tick is opt-in and the text warns about shared devices.
- **Single device session** — `users/<name>/activeSession` is set at login and a listener signs the older device out. This is **advisory only** (not enforced by rules; see F-09).
- **Bans** — `bans/<uid>`; banned users are signed out and shown a status; temporary bans can be cleared by the user once `unbanAt` has passed.
- **Rename** (`Account` tab) moves the user node and leaderboard scores to the new key and **also updates the `username` on the user's own chat messages**. **Delete account** removes: chat messages, notes, bug reports, leaderboard scores, presence, the `users/<name>` profile, and the Firebase Auth user (re-authentication required). Admin deletion also removes that user's chat messages.

### 4.2 Notes
Private (owner + admins). Title ≤100 chars, text ≤5000. Creation is rate-limited by `rate/<uid>/note` (2.5 s). Rendered through `renderNotesList` with escaping.

### 4.3 Global Chat
Messages `globalChat/<id>` with fields `id, userId, text (1–500), createdAt, username, ownerUid` (+ optional `isAdmin:false`). Posting is rate-limited by `rate/<uid>/chat` (4 s). Owners and admins can delete; **anyone may delete messages older than 24 h** (this is how old messages are pruned). Owner can only change `username` of an existing message (used by rename).

### 4.4 Cyber Arcade and leaderboards
Eleven games. Built-in keys: `snake`, `memory`, `flappy`, `glitch`, `breakout`, `2048`, `neonDodger`, `spaceInvaders`; extra games in `EXTRA_GAMES`: `cyberRunner`, `stackTower`, `neonRacer`. Scores go to `leaderboards/<gameKey>/<username>` = `{username, score, v:2}`; a score may only go up. **Adding a game requires adding its key to the whitelist regex in the `leaderboards` rule**, otherwise saving fails. Scores are produced by client code (see security issue F-05).

### 4.5 Bug & Suggest
`bugReports/<id>` with `title ≤120`, `description ≤3000`, `status` (`Pending` on creation; only admins change it), `reply` (admins). Rate limit `rate/<uid>/bug` (25 s).

### 4.6 Tools, Admin Message, About
Tools tab lists JB TV and JB GUARD (open in new tabs). The "rules" tab shows `settings/rulesText`. About tab shows `settings/aboutText` and `settings/specialThanks`. Rich text from admins is sanitized and CSS is scoped to a `.jb-rich` wrapper (`scopeRichCss`, `safeUrl`).

### 4.7 Admin Panel (`renderAdminTab`)
Admins only (`/admins/<uid> === true`, checked by rules). Functions include: user list and edits, ban/unban (temporary/permanent), delete users (with their data), send password-reset emails (`adminSendPasswordReset`), notes/bug-report management, leaderboard management, clear chat, edit About/rules/Special Thanks, **per-section maintenance** (`settings/maintenance/<section>` for `notes, chat, arcade, bugs, leaderboard, tools`), **whole-site shutdown** (`settings/shutdown`: enabled, message, media type + URL, `customHtml`, `websiteUrl`) and a live broadcast message (`liveNotification`). The shutdown custom HTML runs in a **sandboxed iframe (`srcdoc`)**; an "external website" shutdown screen embeds any https URL in a sandboxed iframe.

### 4.8 JB AI (`jb-ai.js`)
Self-contained: a `KNOWLEDGE` array of question/answer entries, a tokenizer with spell-correction (`fixQuery`, `correctWord`), scoring (`rank`, `MIN_SCORE`), small-talk handlers, and a floating button + panel. **No network calls.** User text is escaped (`escapeHtml`) and only the bot's own formatted text uses `format()`. **When adding features to the site, add matching entries to `KNOWLEDGE` so JB AI can explain them.**

---

## 5. Data model (Realtime Database) and who may access it

| Path | Contents | Read | Write |
|---|---|---|---|
| `admins/<uid>` | `true` for admins | admins; each uid its own | admins |
| `bans/<uid>` | `{isBanned,type,reason,unbanAt,bannedAt,bannedBy}` | admins; own uid | admins; user may remove own **expired temporary** ban |
| `deletions/<uid>` | `{at,email?,by?}` record of deleted accounts | admins; own uid | admins or own uid |
| `settings` | about/rules text, thanks, maintenance, shutdown | **public** | admins |
| `liveNotification` | broadcast banner | **public** | admins |
| `users/<username>` | profile: `username, authUid, authEmail, email, dob, gender, id, activeSession, googleAccount, emailVerified, isOnline, lastLogin, …` | admins; the owner (and query by own `authUid`); **`username`, `authEmail`, `email` are public per key** | admins; owner (verified, not banned) |
| `presence/<username>/<sessionId>` | server timestamp while online | admins; owner | admins; owner |
| `leaderboards/<game>/<username>` | score | any signed-in user | owner (verified, not banned) or admin |
| `notes/<id>` | `ownerUid, userId, title, text, …` | admins; owner via `orderByChild('ownerUid').equalTo(uid)` | owner (rate-limited create) / admin |
| `bugReports/<id>` | as above | same as notes | same as notes; status/reply admin-only |
| `globalChat/<id>` | messages | any signed-in user | create: verified, not banned, rate-limited; delete: owner/admin/anyone if >24 h |
| `rate/<uid>/{chat,note,bug}` | last-action timestamps (spam limiter) | own uid | own uid, `value === now`, minimum gap |
| `loginLocks/<sha256(ip)>` | `{fails,until,exp,t}` network lock | by key | by anyone (validated increments); delete when expired |
| `accountLocks/<email, lower-case, "." → ",">` | `{fails,locked,exp,t}` account lock | by key; admins list | anyone (validated); delete by owner (same verified email), admin, or after expiry |

Important rule details: `users/$u` key must match `^[a-z0-9_ -]{3,40}$` and contain `username` + `authUid`; `isAdmin`, `ban`, `password` cannot be written at all; writes need `auth.token.email_verified === true` and no active ban; `ownerUid` of notes/bug reports cannot be changed to another uid; leaderboard games are whitelisted; chat messages must be complete and cannot contain unknown fields (`id`, `userId` allowed).

---

## 6. Security model (layers)

1. **Database rules** (the real enforcement) — described above. The page cannot be trusted; anything the page "checks" can be bypassed by calling Firebase directly.
2. **Firebase Authentication** — email verification required; reset by email; Google provider. Password minimum 8 for new passwords (also set a policy in the Firebase console).
3. **App Check** (reCAPTCHA) — SDK loaded; **enforcement must be switched on in the Firebase console** (owner task).
4. **Login protection (three independent locks, all 10 wrong passwords):**
   - **Captcha** after more than 3 wrong logins (mixed-case, case-sensitive, ambiguous characters removed).
   - **Device lock** — counts wrong passwords in this browser (`localStorage`: `jb_login_fails_total`, `jb_device_suspended_until`), blocks 1 day. Easy to clear; convenience only.
   - **Network (IP) lock** — `loginLocks/<SHA-256 of the IP>`; blocks that network for 1 hour; record has an expiry and is auto-deleted when read after expiry. IP is looked up via `/cdn-cgi/trace` on the own domain (if behind Cloudflare) or `https://api.ipify.org`; only the hash is stored. Constants: `IP_LOCK_AFTER`, `IP_LOCK_MS`, `IP_WINDOW_MS`. MAC addresses cannot be read by a web page.
   - **Account lock** — `accountLocks/<email key>`: at 10 wrong passwords for an account the login page refuses it until the owner uses the Firebase reset email and then logs in (the owner's successful login deletes the lock; the rules allow only the same verified email to delete it). Auto-expires after 30 days; counts <10 forgotten after 1 hour. Constants `ACCOUNT_LOCK_AFTER`, `ACCOUNT_WINDOW_MS`, `ACCOUNT_LOCK_KEEP_MS`. The "I already reset my password" button is honour-based (10-minute window).
   - Diagnostics: type `__jbLockDiag` in the browser console to see why a lock record was or was not saved.
   - **These locks protect only logins that go through the page.** A person calling the Firebase login API directly is limited only by Firebase's own throttling + App Check. True server enforcement needs Cloud Functions / Identity Platform blocking functions.
5. **Spam limiting** — `rate/<uid>/…` timestamps enforced inside the rules (server side).
6. **Output safety (XSS)** — user text goes through `escapeHtml`; values placed in inline handlers go through `jsArg`; modal title/description use `innerText`; admin rich text is sanitized and its CSS scoped; shutdown HTML/website in sandboxed iframes; `safeUrl` allows only http(s). A heuristic scan found no unescaped user text in HTML templates **(pattern scan, not proof)**.
7. **Content-Security-Policy** (meta tag in `index.html` and `about_us.html`) — allow-lists of hosts for scripts, styles, fonts, images, connections (`*.googleapis.com`, `*.firebaseio.com`, `*.firebasedatabase.app`, `api.ipify.org`, Google/reCAPTCHA hosts), frames `'self' https:` (needed for the admin "external website" shutdown screen), `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`. Still contains `'unsafe-inline'` and `'unsafe-eval'` (inline scripts + runtime Tailwind). `frame-ancestors` cannot be set in a meta tag — it is in `_headers`.
8. **Headers** (`_headers`, only on Cloudflare Pages/Netlify): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `HSTS` (`includeSubDomains` also covers `tv.` and `guard.` — they must serve valid HTTPS), `frame-ancestors 'self'`.
9. **Privacy by design** — DOB and gender are readable only by the owner and admins; leaderboards show only username + score; passwords are never written to the database; the IP is only stored as a hash and expires; chat messages disappear after ~24 h; account deletion removes the user's data.

---

## 7. Critical invariants — do NOT break these

1. **Token refresh before first write after email verification.** The ID token keeps `email_verified:false` until refreshed; the rules require true. Always `await user.getIdToken(true)` after detecting verification and before the first write (already done in `finishSignupAfterVerification`; repeat this pattern anywhere a write follows a fresh verification).
2. **Multi-path writes for rate-limited actions.** Chat/note/bug creation must write `rate/<uid>/<kind> = firebase.database.ServerValue.TIMESTAMP` **in the same `update()`** as the data. A separate write will be rejected.
3. **Data shape must match the rules.** Adding a field to chat messages, notes, bug reports, users, leaderboards or locks means updating the rules too (chat and leaderboard entries reject unknown fields).
4. **New game → add its key to the leaderboard whitelist** in the rules and to the lists in the code (`EXTRA_GAMES`, delete/rename helpers).
5. **Usernames are lower-cased keys** (`users/<username>`), must match the key regex in the rules, and chat/leaderboard `username` must equal the key (lower-cased). Spaces are allowed.
6. **Lock records use the server clock** (`.info/serverTimeOffset`, `ServerValue.TIMESTAMP`) because the rules compare against `now`; do not use the device clock for validated values.
7. **Never use `innerHTML` with unescaped user data.** Use `escapeHtml` / `jsArg` / `innerText`.
8. **New external host (script, font, image, API) → update the CSP** (and check the console). New iframe sources need `frame-src`.
9. **Rules for `accountLocks` rely on the lock key being `email.toLowerCase().replace('.', ',')`** and on `auth.token.email`. Changing the key format breaks owner unlocking.
10. **Keep user-visible claims truthful** (terms, saved-password text, security messages).
11. **Admin rights live only in `/admins`.** `isAdmin` in `users` cannot be written (rule `validate:false`); the page reads admin status from `/admins/<uid>`.
12. **Do not store the Terms agreement, passwords, or raw IPs in the database** (owner's decisions / privacy).

---

## 8. Known issues and open risks (from the security audit)

| ID | Severity | Status | Summary |
|---|---|---|---|
| F-01 | High | **Open** | `users/<name>/email` and `authEmail` are publicly readable (needed for login-by-username). Fix needs a server function (Cloud Function) that resolves username → login without revealing the email; then restrict the read. |
| F-02 | High | Rules fixed (needs test) | Signup checks (captcha, verification) are client-side; rules now require `email_verified`. |
| F-04 | High | Re-enabled by owner | Saved passwords on device (opt-in, encrypted, but usable by any script in the origin). |
| F-05 | Medium | Partly | Leaderboard scores are client-produced; only game names are whitelisted. Needs per-game max scores or server validation. |
| F-06 | Medium | Partly | One account can still create several usernames. Needs a `userByUid/<uid>` index enforced in rules. |
| F-09 | Medium | **Open** | "Signed out on other device" is advisory (flag + listener), not token revocation. |
| F-10 | Medium | Partly | CSP still has `unsafe-inline`/`unsafe-eval`; Tailwind CDN used in production. |
| F-11 | Medium | **Open** | Any admin can create/remove admins. Option: `superAdmins` node (console-managed) required for `admins/$uid` writes. |
| F-13 | Low–Med | **Open** | Device lock is client-only; IP/account locks are bypassable by direct API calls. |
| F-14 | Low–Med | **Open** | No Subresource Integrity on CDN files. |
| F-17 | Low | **Open** | Age gate only requires "older than 1 year". |
| — | Info | Open | `loginLocks` / `accountLocks` are writable without login (needed before login) → possible junk records or lock-out of someone whose email is known; mitigated by App Check, expiry and the reset-email unlock. |
| — | Info | Open | Old `rate/<uid>` entries of deleted accounts are not removed. |
| — | Info | Owner | JB TV: confirm the streams are legally usable. Privacy notice/terms are a plain-language template, **not legal advice**. |

---

## 9. Owner tasks that cannot be done in the files

1. Publish `database.rules.json` (Firebase console → Realtime Database → Rules). **Always publish rules together with the matching `index.html`.**
2. Turn on **App Check enforcement** (Database + Authentication) once real users pass it.
3. Restrict the Firebase **API key** to the domain (Google Cloud console); set the Authentication **password policy**; review authorized domains; enable email-enumeration protection.
4. Set budget/usage alerts; consider scheduled backups.
5. Provide missing assets (`web-app-manifest-192x192.png`, `512x512.png`, `og-banner.png`, icons) and a real contact in `security.txt`.
6. Run external scanners (Mozilla Observatory, SSL Labs, SecurityHeaders, Safe Browsing) and fix findings.
7. Confirm HTTPS on `tv.` and `guard.` before keeping HSTS `includeSubDomains`.

---

## 10. How to make a change safely (checklist)

1. Locate the feature (`grep` the function/element name). Read the surrounding code and the matching rule.
2. Write the smallest change. Keep existing function names and IDs (inline `onclick` handlers depend on them).
3. If data shape/paths change → update `database.rules.json` (validate JSON) and explain the console step.
4. If a new host/embed is used → update the CSP (`index.html` and, if relevant, `about_us.html`).
5. Update JB AI knowledge (`jb-ai.js`), the README and, if relevant, the terms text.
6. Syntax-check all inline scripts; open the site; watch the console for CSP and `PERMISSION_DENIED`.
7. Run the test matrix below with **two** ordinary test accounts and **one** admin account.

**Regression test matrix**
- Signup (email): wrong/right captcha, unticked terms (must stop), verify email, profile saved, auto login.
- Signup (Google), login by username and by email, Google login, logout, saved account list and one-tap login, forgot password.
- 10 wrong passwords: account-lock popup, reset email, unlock by login; IP/device lock messages; `__jbLockDiag`.
- Notes: create/edit/delete; another user cannot read them. Chat: send, rate limit, delete own, rename updates messages, account delete removes messages.
- Each of the 11 games: score saves, appears on the leaderboard, score cannot decrease.
- Bug report: create, admin reply/status.
- Rename username, change email, change password, delete account.
- Admin: ban/unban, delete user, maintenance per section, shutdown screen (custom HTML and external website), live notification, add another admin.
- Mobile browser and desktop; install as app; no red console errors.

---

## 11. Upgrade roadmap (suggested order)

**Security first**
1. Cloud Function (or equivalent) for username → login; then make `email`/`authEmail` owner-only (closes F-01).
2. Server-side validation of leaderboard scores or per-game caps; `userByUid` index for one username per account.
3. Real session revocation / blocking function for account lock; `superAdmins` for admin creation.
4. Replace Tailwind CDN with a compiled stylesheet; move scripts to files with nonces/hashes; add SRI; remove `unsafe-inline`/`unsafe-eval`.

**Quality and structure**
5. Split `index.html` into modules/files (auth, notes, chat, arcade, admin) once a build step is acceptable.
6. Service worker for offline shell and faster loads (be careful with caching old `index.html`).
7. Automated tests with the Firebase Emulator for the rules (users, chat, notes, locks, leaderboards).

**Product**
8. Chat reports/blocks and moderation tools; per-user data export; privacy page and terms as separate URLs.
9. More games, achievements, profile pages, notifications; localisation; accessibility pass (labels, focus order, contrast).
10. Show terms once to existing users if the owner wants consent from them.

---

## 12. Glossary

- **authUid / uid** — Firebase Authentication's permanent user ID; stored in `users/<name>/authUid` and used as `ownerUid`.
- **Rules `now`** — the database server's time in milliseconds when a write arrives.
- **App Check** — Firebase feature that rejects requests not coming from the genuine app/site.
- **CSP** — Content-Security-Policy: browser allow-list of what the page may load or run.
- **SRI** — Subresource Integrity: a hash proving a CDN file was not changed.
- **Token refresh** — `user.getIdToken(true)`: fetches a fresh login token with up-to-date claims such as `email_verified`.
- **Presence** — the "online" markers in `presence/`.
- **Device / IP / account lock** — the three wrong-password protections described in section 6.
