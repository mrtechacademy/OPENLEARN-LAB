/* Cache only the chess page and its public assets. Room requests always use the network. */
const version = 'openlearn-chess-v7';
const page = new URL('./chess.html', self.location.href);
const assets = [
  './chess.html',
  './css/chess.css?v=elo-1',
  './css/module-icons.css?v=20261112-icons',
  './assets/module-icons.svg?v=20261112-icons-2',
  './js/features/games/chess-play.js?v=20261114-vercel',
  './js/features/games/chess-online.js?v=1',
  './js/features/games/chess-bot.js?v=elo-1',
  './js/features/games/chess-engine.js?v=elo-1',
  './js/features/games/chess-game-rules.mjs?v=1',
  './js/vendor/chess-1.4.0.mjs',
  './js/vendor/stockfish-19.0.1/stockfish-19-lite-single.js',
  './js/vendor/stockfish-19.0.1/stockfish-19-lite-single.wasm',
  './js/vendor/stockfish-19.0.1/COPYING.txt',
].map((path) => new URL(path, self.location.href).href);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(version)
      .then((cache) => cache.addAll(assets))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('openlearn-chess-') && key !== version)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate' && url.origin === page.origin && url.pathname === page.pathname) {
    event.respondWith(
      fetch(request).catch(async () => (await caches.open(version)).match(page.href)),
    );
  } else if (assets.includes(url.href)) {
    event.respondWith(
      caches.open(version).then(async (cache) => (await cache.match(request)) || fetch(request)),
    );
  }
});
