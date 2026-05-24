# LUMÉ · Peptide Dashboard

Personal peptide wellness PWA — schedules, dosing, inventory, and progress tracking. Data stays on-device via `localStorage`.

## Production layout

```
├── index.html              # App entry
├── peptide-tracker.html    # Legacy redirect → /
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── pwa.js                  # Install prompt & offline UI
├── offline.html            # Offline fallback
├── package.json
├── netlify.toml            # Netlify deploy config
├── css/                    # Styles
├── js/                     # Application modules
├── icons/                  # PWA icons
└── components/             # HTML source partials (dev only)
```

## Local development

```bash
npm start
```

Open http://localhost:3000/

## Deploy to Netlify

1. Push this repo to GitHub.
2. In [Netlify](https://app.netlify.com): **Add new site** → **Import from Git**.
3. Build settings (auto-detected from `netlify.toml`):
   - **Publish directory:** `.` (root)
   - **Build command:** `npm run verify`
4. Deploy. The site must be served over **HTTPS** for PWA install and service workers.

### Manual deploy

```bash
npm run verify
npx netlify deploy --prod --dir=.
```

## PWA features

- Install to home screen (iOS Safari: Share → Add to Home Screen)
- Offline caching of app shell, CSS, JS, icons
- `localStorage` persistence (`lume_v2`, `lume_onboarded`)

See `docs/PWA-SETUP.md` for device testing notes.
