/**
 * LUMÉ PWA — service worker registration, install prompt, offline UI.
 * Data persists via localStorage in js/storage.js.
 */
(function () {
  'use strict';

  const INSTALL_DISMISS_KEY = 'lume_pwa_install_dismissed';
  const INSTALL_DISMISS_DAYS = 14;

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((reg) => {
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateToast();
              }
            });
          });
        })
        .catch((err) => console.warn('[PWA] Service worker registration failed:', err));
    });
  }

  function showUpdateToast() {
    document.getElementById('pwa-update-toast')?.classList.add('visible');
  }

  window.lumePwaApplyUpdate = function () {
    if (!navigator.serviceWorker) return;
    navigator.serviceWorker.ready.then((reg) => {
      if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  };

  function isStandalone() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    return (
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    );
  }

  function shouldShowInstallBanner() {
    if (isStandalone()) return false;
    const dismissed = localStorage.getItem(INSTALL_DISMISS_KEY);
    if (dismissed) {
      const t = parseInt(dismissed, 10);
      if (Date.now() - t < INSTALL_DISMISS_DAYS * 86400000) return false;
    }
    return true;
  }

  function dismissInstallBanner() {
    localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
    hideInstallBanner();
  }

  function hideInstallBanner() {
    document.getElementById('pwa-install-banner')?.classList.remove('visible');
  }

  function showInstallBanner(mode) {
    const banner = document.getElementById('pwa-install-banner');
    if (!banner || !shouldShowInstallBanner()) return;

    const iosBlock = banner.querySelector('.pwa-install-ios');
    const androidBlock = banner.querySelector('.pwa-install-chrome');
    const installBtn = banner.querySelector('[data-pwa-install]');

    if (mode === 'ios') {
      iosBlock?.classList.remove('hidden');
      androidBlock?.classList.add('hidden');
      installBtn?.classList.add('hidden');
    } else if (mode === 'native') {
      iosBlock?.classList.add('hidden');
      androidBlock?.classList.remove('hidden');
      installBtn?.classList.remove('hidden');
    } else {
      iosBlock?.classList.add('hidden');
      androidBlock?.classList.remove('hidden');
      installBtn?.classList.add('hidden');
    }

    requestAnimationFrame(() => banner.classList.add('visible'));
  }

  let deferredInstallPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    showInstallBanner('native');
  });

  window.lumePwaInstall = async function () {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (outcome === 'accepted') hideInstallBanner();
  };

  function bindConnectivity() {
    const badge = document.getElementById('pwa-offline-badge');
    if (!badge) return;

    function update() {
      const offline = !navigator.onLine;
      badge.classList.toggle('visible', offline);
      document.documentElement.classList.toggle('is-offline', offline);
    }

    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    update();
  }

  function maybeShowIOSInstallHint() {
    if (!isIOS() || isStandalone()) return;
    if (!shouldShowInstallBanner()) return;
    setTimeout(() => {
      if (!deferredInstallPrompt) showInstallBanner('ios');
    }, 2500);
  }

  document.addEventListener('DOMContentLoaded', () => {
    registerServiceWorker();
    bindConnectivity();
    maybeShowIOSInstallHint();

    document.querySelector('[data-pwa-dismiss]')?.addEventListener('click', dismissInstallBanner);
    document.querySelector('[data-pwa-install]')?.addEventListener('click', () => window.lumePwaInstall());
    document.querySelector('[data-pwa-update]')?.addEventListener('click', () => window.lumePwaApplyUpdate());

    if (isStandalone()) {
      document.documentElement.classList.add('pwa-standalone');
    }
  });
})();
