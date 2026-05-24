# Project structure (production)

```
/
├── index.html              # App entry — deploy this
├── peptide-tracker.html    # 301-style redirect to /
├── manifest.json
├── sw.js
├── pwa.js
├── offline.html
├── package.json
├── netlify.toml
├── .netlifyignore
├── css/
│   ├── variables.css
│   ├── main.css
│   ├── animations.css
│   └── pwa.css
├── js/
│   ├── config/peptides.js
│   ├── state.js
│   ├── storage.js
│   ├── scheduling.js
│   ├── charts.js
│   ├── utils/helpers.js
│   ├── ui/*.js
│   ├── app.js
│   └── 99-globals.js
├── icons/                  # PWA icons (PNG)
└── components/             # HTML source (not loaded at runtime; excluded from Netlify)
```

`index.html` is the built bundle of `components/*.html`. To change markup, edit components and rebuild, or edit `index.html` directly.
