# LUMÉ App Icons

Placeholder PNG icons for the Progressive Web App. **Replace these with your final brand artwork** before publishing.

## Current files

| File | Use |
|------|-----|
| `icon-72x72.png` … `icon-512x512.png` | `manifest.json`, Android Chrome, general PWA |
| `icon-maskable-512x512.png` | Android adaptive icon (safe zone ~80% center) |
| `icon-180x180.png` | **Required** for iPhone home screen (`apple-touch-icon`) |
| `icon-167x167.png` | iPad Pro |
| `icon-152x152.png` | iPad |
| `icon-144x144.png` | Windows tiles |

## Replacing placeholders

1. Export a **1024×1024** master from Figma/Sketch (no transparency for iOS if you want a solid icon).
2. Use [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator) or `npx @pwa/asset-generator logo.png ./icons` to produce all sizes.
3. Keep filenames the same so `manifest.json` and `peptide-tracker.html` links stay valid.
4. Bump `CACHE_VERSION` in `/sw.js` after replacing icons so installed apps refresh the cache.

## Splash screens (iOS)

iOS does not read splash images from the manifest. `peptide-tracker.html` includes `apple-touch-startup-image` links pointing at `icon-512x512.png` as a simple placeholder. For production, generate device-specific splash PNGs (e.g. 1290×2796 for iPhone 15 Pro Max) and add `<link rel="apple-touch-startup-image" …>` tags per [Apple’s HIG](https://developer.apple.com/design/human-interface-guidelines/app-icons).

## Design notes (wellness app look)

- Background: `#0a0a0f`
- Accent gradient: `#ff4fd8` → `#d633ff`
- Keep important logo content inside the center **80%** for maskable icons.
