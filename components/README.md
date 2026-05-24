# HTML Components

UI fragments loaded into `index.html` in this order:

1. `pwa-shell.html` — install banner, offline badge, update toast  
2. `shell-chrome.html` — aurora, toast/confetti containers  
3. `onboarding.html` — first-run wizard  
4. `sidebar.html` — desktop navigation  
5. `mobile-nav.html` — bottom tab bar  
6. `main-content.html` — all pages (dashboard, log, calendar, …)  
7. `fab-modals.html` — FAB button and modals  

Edit a component file to change markup for that region. Styles live in `/css`; behavior in `/js`.
