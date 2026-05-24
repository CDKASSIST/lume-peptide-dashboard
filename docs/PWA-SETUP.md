# LUMÉ PWA Setup

This dashboard is a **Progressive Web App** installable on iPhone Safari and Android Chrome.

## Quick start (local testing)

PWAs require **HTTPS** or **localhost**. Do not open `peptide-tracker.html` as a `file://` URL — the service worker will not register.

```bash
npm start
# or: python3 -m http.server 3000
```

Open **http://localhost:3000/index.html** (not `file://` — service workers require HTTP).

## Install on iPhone (Safari)

1. Serve over HTTPS (or use localhost on a Mac and open on the phone via LAN IP — still needs HTTPS for SW on device; use [ngrok](https://ngrok.com) or deploy to Netlify/Vercel for real device tests).
2. Open the app in **Safari** (not Chrome iOS for first install).
3. Tap **Share** → **Add to Home Screen**.
4. Launch from the home screen icon — runs **standalone** with no Safari UI.

## Install on Android / desktop Chrome

1. Visit the hosted URL.
2. Use the in-app **Install** banner, or the browser menu → **Install app**.

## Files added

| File | Purpose |
|------|---------|
| `manifest.json` | App name, colors, icons, `display: standalone` |
| `sw.js` | Offline caching for HTML, CDN CSS/JS/fonts, icons |
| `js/pwa.js` | Registers SW, install banner, offline badge, update toast |
| `offline.html` | Fallback when navigation fails offline |
| `icons/` | Placeholder PNGs — replace before production |
| `index.html` | Redirect entry point |

## Data storage

All tracker data uses **`localStorage`** (`lume_v2`, `lume_onboarded`) in `peptide-tracker.html`. The service worker does **not** store app data — only static assets. Your data survives offline and reinstall only if the browser keeps local storage (same origin).

## Production checklist

- [ ] Replace icons in `/icons` (see `icons/README.md`)
- [ ] Host on HTTPS with correct `Content-Type` for `manifest.json` and `sw.js`
- [ ] Bump `CACHE_VERSION` in `sw.js` after asset changes
- [ ] Optional: add device-specific `apple-touch-startup-image` splash PNGs
- [ ] Test install + offline mode on a real iPhone

## Troubleshooting

| Issue | Fix |
|-------|-----|
| No install prompt | Use HTTPS/localhost; manifest + SW must register without errors |
| iOS no banner | Expected — use Share → Add to Home Screen; iOS banner shows after 2.5s |
| Stale UI after deploy | Bump `CACHE_VERSION` in `sw.js`; user taps Refresh on update toast |
| CDN fonts missing offline | Open app online once so SW caches Google Fonts / Font Awesome |
