# JavaScript modules

All app logic uses the `window.Lume` namespace. Inline `onclick` handlers work via `js/99-globals.js`, which mirrors `Lume.*` functions onto `window`.

## Load order (see `index.html`)

| Module | Responsibility |
|--------|----------------|
| `config/peptides.js` | `PEPTIDE_INFO`, constants, syringe helpers, `LOG_INSPIRATION` |
| `state.js` | `appData`, calendar/chart UI state |
| `storage.js` | `localStorage` save/load |
| `scheduling.js` | Dose schedule generation & dashboard calendar |
| `utils/helpers.js` | Dates, streaks, weight/mood aggregates |
| `charts.js` | Chart.js progress charts |
| `ui/*.js` | Page renderers, forms, modals, theme |
| `app.js` | Boot: `loadData()`, onboarding check |
| `/pwa.js` (project root) | Service worker registration & install prompt |

## Conventions

- Shared mutable state → `Lume.appData`, `Lume.chartInstances`, etc.  
- New handlers used in HTML → assign `Lume.fn = fn` and add name to `99-globals.js` list (or export via `Lume.fn = fn` at bottom of file; globals script picks up `Lume.* =`).
