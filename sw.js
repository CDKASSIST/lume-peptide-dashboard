/**
 * LUMÉ Service Worker — offline caching for production deploy.
 * Bump CACHE_VERSION when shipping asset changes.
 */

const CACHE_VERSION = 'lume-v3';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const LOCAL_ASSETS = [
  '/',
  '/index.html',
  '/peptide-tracker.html',
  '/offline.html',
  '/manifest.json',
  '/pwa.js',
  '/sw.js',
  '/css/variables.css',
  '/css/main.css',
  '/css/animations.css',
  '/css/pwa.css',
  '/js/00-namespace.js',
  '/js/99-globals.js',
  '/js/app.js',
  '/js/state.js',
  '/js/storage.js',
  '/js/scheduling.js',
  '/js/charts.js',
  '/js/config/peptides.js',
  '/js/utils/helpers.js',
  '/js/ui/onboarding.js',
  '/js/ui/init.js',
  '/js/ui/navigation.js',
  '/js/ui/dashboard.js',
  '/js/ui/logging.js',
  '/js/ui/calendar.js',
  '/js/ui/history.js',
  '/js/ui/inventory.js',
  '/js/ui/dosing-guide.js',
  '/js/ui/peptide-cards.js',
  '/js/ui/weight.js',
  '/js/ui/metrics.js',
  '/js/ui/protocol.js',
  '/js/ui/calculators.js',
  '/js/ui/modal.js',
  '/js/ui/toast.js',
  '/js/ui/confetti.js',
  '/js/ui/quick-mood.js',
  '/js/ui/theme.js',
  '/js/ui/search.js',
  '/js/ui/data-transfer.js',
  '/js/ui/warnings.js',
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-128x128.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-167x167.png',
  '/icons/icon-180x180.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-512x512.png',
];

const CDN_ASSETS = [
  'https://cdn.tailwindcss.com/',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-regular-400.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-brands-400.woff2',
  'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap',
  'https://fonts.gstatic.com/s/dmsans/v15/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhTg.ttf',
  'https://fonts.gstatic.com/s/playfairdisplay/v36/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgA.woff2',
];

const OFFLINE_URL = '/offline.html';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) =>
        Promise.allSettled(
          [...LOCAL_ASSETS, ...CDN_ASSETS].map((url) =>
            cache.add(url).catch((e) => console.warn('[SW] skip precache:', url, e))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('lume-') && key !== STATIC_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches
            .match(request)
            .then((cached) => cached || caches.match('/index.html') || caches.match(OFFLINE_URL))
        )
    );
    return;
  }

  const isStatic =
    /\.(html|css|js|json|png|woff2?|ttf)$/i.test(url.pathname) ||
    url.hostname.includes('cdn.') ||
    url.hostname.includes('fonts.') ||
    url.hostname.includes('jsdelivr') ||
    url.hostname.includes('tailwindcss');

  if (isStatic) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response?.status === 200 && response.type !== 'opaque') {
              const copy = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => (request.destination === 'document' ? caches.match(OFFLINE_URL) : undefined));
      })
    );
  }
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
