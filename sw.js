const CHANNEL = "dev";
const APP_VERSION = "dev-20270102-144706-s25";
const CACHE_PREFIX = "wimmelbuch-pwa-dev-";
const SHELL_CACHE = CACHE_PREFIX + APP_VERSION;
const MEDIA_CACHE = "wimmelbuch-media-dev-v2";
const NOTIFY_STATE_CACHE = "wimmelbuch-notify-state-dev-v1";
const LAST_NOTIFIED_KEY = './__last_notified_version';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css",
  "./storage.js",
  "./utils/html.js",
  "./audio.js",
  "./fullscreen.js",
  "./overlay-manager.js",
  "./confirm-modal.js",
  "./settings-actions.js",
  "./settings-backup-ui.js",
  "./hub3d-controller.js",
  "./boss-controller.js",
  "./updates.js",
  "./progression.js",
  "./intro-comic.js",
  "./story-intro.js",
  "./season2-mechanics.js",
  "./tutorial-coach.js",
  "./apartment-3d.js",
  "./apartment-3d-env.js",
  "./apartment-bookshelf-3d.js",
  "./apartment-collectibles-3d.js",
  "./trophy-inspector-3d.js",
  "./collectibles-ui.js",
  "./hub3d-options-ui.js",
  "./vendor/three/addons/controls/OrbitControls.js",
  "./vendor/three/addons/environments/RoomEnvironment.js",
  "./vendor/three/addons/loaders/GLTFLoader.js",
  "./vendor/three/addons/utils/BufferGeometryUtils.js",
  "./vendor/three/addons/utils/SkeletonUtils.js",
  "./vendor/three/three.core.js",
  "./vendor/three/three.module.js",
  "./qa-mode.js",
  "./viewer-3d.js",
  "./nav-history.js",
  "./bookshelf-ui.js",
  "./book-reader-ui.js",
  "./room-tour.js",
  "./boss-logic.js",
  "./boss-mode.js",
  "./app.js",
  "./viewer.js",
  "./static-mode.json",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./assets/intro/panel-1.webp",
  "./assets/intro/voice-1.mp3",
  "./assets/intro/panel-2.webp",
  "./assets/intro/voice-2.mp3",
  "./assets/intro/panel-3.webp",
  "./assets/intro/voice-3.mp3",
  "./assets/intro/panel-4.webp",
  "./assets/intro/voice-4.mp3",
  "./assets/shelf/apartment-bg.webp",
  "./assets/shelf/apartment-bg-mobile.webp",
  "./assets/shelf/season1-spines.webp",
  "./assets/shelf/season2-spines.webp",
  "./assets/room-tour/door-poster-mobile.webp",
  "./assets/room-tour/door-poster-desktop.webp",
  "./assets/room-tour/sit-bg-desktop.webp",
  "./assets/room-tour/sit-bg-mobile.webp",
  "./assets/trophies/s1/akte-00.webp?v=e892db1da7a1",
  "./assets/trophies/s1/akte-01.webp?v=f7ccbda21cb5",
  "./assets/trophies/s1/akte-02.webp?v=d193f49f2d8c",
  "./assets/trophies/s1/mecha-taube.webp?v=b2ee6a953120",
  "./assets/trophies/s2/dlc-staubsauger-pack.webp?v=653609d6be48",
  "./assets/trophies/s2/ehren-bohnen.webp?v=28e182c1a953",
  "./assets/trophies/s2/gacha-fangball-defekt.webp?v=858bf1a25505",
  "./assets/trophies/s2/glatzen-peruecke.webp?v=9becde525577",
  "./assets/trophies/s2/kronkorken-quittung.webp?v=a728ee40e22a",
  "./assets/trophies/s2/pfeil-fuers-knie.webp?v=75d30b47d873",
  "./assets/trophies/s2/quassel-kopf.webp?v=e36822f446a7",
  "./assets/trophies/s2/sternen-tuev.webp?v=d2a6df42d6fe",
  "./books/herr-niemand-tutorial/book.config.json",
  "./books/herr-niemand-tutorial/assets/cover.webp",
  "./books/herr-niemand-tutorial/assets/characters/niemand-avatar.webp",
  "./books/herr-niemand-tutorial/assets/characters/taube-avatar.webp",
  "./books/herr-niemand-tutorial/assets/characters/thermos-avatar.webp",
  "./books/herr-niemand-tutorial/assets/scenes/01-tag-1-treppenhaus/thumb.webp",
  "./books/herr-niemand-tutorial/assets/scenes/01-tag-1-treppenhaus/speaker-kehrwoche.webp",
  "./books/herr-niemand/book.config.json",
  "./books/herr-niemand/assets/cover.webp",
  "./books/herr-niemand/assets/characters/niemand-avatar.webp",
  "./books/herr-niemand/assets/characters/taube-avatar.webp",
  "./books/herr-niemand/assets/characters/thermos-avatar.webp",
  "./books/herr-niemand/assets/scenes/01-flohmarkt/thumb.webp",
  "./books/herr-niemand/assets/scenes/01-flohmarkt/speaker-flohmarkt.webp",
  "./books/herr-niemand/assets/scenes/02-bahnhof-delay/thumb.webp",
  "./books/herr-niemand/assets/scenes/02-bahnhof-delay/speaker-schaffner.webp",
  "./books/herr-niemand/assets/scenes/03-all-inclusive-strand/thumb.webp",
  "./books/herr-niemand/assets/scenes/03-all-inclusive-strand/speaker-urlauber.webp",
  "./books/herr-niemand/assets/scenes/04-openair-festival/thumb.webp",
  "./books/herr-niemand/assets/scenes/04-openair-festival/speaker-festival.webp",
  "./books/herr-niemand/assets/scenes/05-mittelalter-messe/thumb.webp",
  "./books/herr-niemand/assets/scenes/05-mittelalter-messe/speaker-tuersteher.webp",
  "./books/herr-niemand/assets/scenes/06-piraten-steueroase/thumb.webp",
  "./books/herr-niemand/assets/scenes/06-piraten-steueroase/speaker-hai.webp",
  "./books/herr-niemand/assets/scenes/07-drachen-schwarzmarkt/thumb.webp",
  "./books/herr-niemand/assets/scenes/07-drachen-schwarzmarkt/speaker-tuev.webp",
  "./books/herr-niemand-weltreise/book.config.json",
  "./books/herr-niemand-weltreise/assets/cover.webp",
  "./books/herr-niemand-weltreise/assets/characters/niemand-avatar.webp",
  "./books/herr-niemand-weltreise/assets/characters/taube-avatar.webp",
  "./books/herr-niemand-weltreise/assets/characters/thermos-avatar.webp",
  "./books/herr-niemand-weltreise/assets/scenes/01-rom-streitwagen-stau/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/01-rom-streitwagen-stau/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/01-rom-streitwagen-stau/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/01-rom-streitwagen-stau/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/01-rom-streitwagen-stau/speaker-senator.webp",
  "./books/herr-niemand-weltreise/assets/scenes/02-wikinger-moebelhaus/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/02-wikinger-moebelhaus/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/02-wikinger-moebelhaus/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/02-wikinger-moebelhaus/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/02-wikinger-moebelhaus/speaker-wikinger.webp",
  "./books/herr-niemand-weltreise/assets/scenes/03-80er-freibad/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/03-80er-freibad/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/03-80er-freibad/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/03-80er-freibad/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/03-80er-freibad/speaker-bademeister.webp",
  "./books/herr-niemand-weltreise/assets/scenes/04-steampunk-bahnhof/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/04-steampunk-bahnhof/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/04-steampunk-bahnhof/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/04-steampunk-bahnhof/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/04-steampunk-bahnhof/speaker-steampunk.webp",
  "./books/herr-niemand-weltreise/assets/scenes/05-zauberschule-pruefung/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/05-zauberschule-pruefung/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/05-zauberschule-pruefung/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/05-zauberschule-pruefung/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/05-zauberschule-pruefung/speaker-zauberin.webp",
  "./books/herr-niemand-weltreise/assets/scenes/06-dino-freizeitpark/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/06-dino-freizeitpark/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/06-dino-freizeitpark/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/06-dino-freizeitpark/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/06-dino-freizeitpark/speaker-ranger.webp",
  "./books/herr-niemand-weltreise/assets/scenes/07-mondbasis-urlaub/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/07-mondbasis-urlaub/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/07-mondbasis-urlaub/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/07-mondbasis-urlaub/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/07-mondbasis-urlaub/speaker-mond.webp",
  "./books/herr-niemand-weltreise/assets/scenes/08-cyberpunk-amt/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/08-cyberpunk-amt/avatar-niemand.webp",
  "./books/herr-niemand-weltreise/assets/scenes/08-cyberpunk-amt/avatar-taube.webp",
  "./books/herr-niemand-weltreise/assets/scenes/08-cyberpunk-amt/avatar-thermos.webp",
  "./books/herr-niemand-weltreise/assets/scenes/08-cyberpunk-amt/speaker-cyberamt.webp",
  "./books/herr-niemand-weltreise/assets/scenes/09-mecha-taube-bosskampf/thumb.webp",
  "./books/herr-niemand-weltreise/assets/scenes/09-mecha-taube-bosskampf/reveal.webp",
  "./books/herr-niemand-weltreise/assets/scenes/09-mecha-taube-bosskampf/speaker-mecha-taube.webp",
  "./books/herr-niemand-gaming-1/book.config.json",
  "./books/herr-niemand-gaming-1/assets/cover.webp",
  "./books/herr-niemand-gaming-1/assets/characters/niemand-avatar.webp",
  "./books/herr-niemand-gaming-1/assets/characters/navibot-avatar.webp",
  "./books/herr-niemand-gaming-1/assets/characters/thermos-avatar.webp",
  "./books/herr-niemand-gaming-1/assets/characters/lootbox-avatar.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/01-pilzkoenigreich-kart-stau/speaker-toad.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/02-atom-oedland-bunker-buerokratie/speaker-bureaucrat.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/03-pool-ohne-leiter-kuechenbrand/speaker-swimmer.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/04-taschenmonster-arena-zucht-skandal/speaker-foreman.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/05-drachenschrei-taverne-glitch-berg/speaker-innkeeper.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/06-wildwest-saloon-zugueberfall/speaker-bartender.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/07-luxus-modenschau-unfaelle/speaker-fashion-host.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/thumb.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/avatar-niemand.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/avatar-thermos.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/avatar-lootbox.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/avatar-navibot.webp",
  "./books/herr-niemand-gaming-1/assets/scenes/08-goetter-pruegelei-weltenbaum/speaker-dwarf-smith.webp",
  "./books/herr-niemand-3d-prototyp/book.config.json",
  "./books/herr-niemand-3d-prototyp/assets/cover.webp",
  "./books/herr-niemand-3d-prototyp/assets/characters/niemand-avatar.webp",
  "./books/herr-niemand-3d-prototyp/assets/characters/navibot-avatar.webp",
  "./books/herr-niemand-3d-prototyp/assets/characters/thermos-avatar.webp",
  "./books/herr-niemand-3d-prototyp/assets/characters/lootbox-avatar.webp",
  "./books/herr-niemand-3d-prototyp/assets/scenes/01-pilzkoenigreich-kart-stau/thumb.webp",
  "./books/herr-niemand-3d-prototyp/assets/scenes/01-pilzkoenigreich-kart-stau/speaker-toad.webp"
];
const INSTALL_BATCH_SIZE = 8;

function isNetworkFirstRequest(req, url) {
  if (req.mode === 'navigate') return true;
  const p = url.pathname.toLowerCase();
  return (
    p.endsWith('.html') ||
    p.endsWith('.js') ||
    p.endsWith('.css') ||
    p.endsWith('/static-mode.json') ||
    p.endsWith('/book.config.json') ||
    p.endsWith('/manifest.webmanifest')
  );
}

async function fetchWithRetry(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (res && res.status === 200) return res;
    } catch {
      // Kurz warten und 1× wiederholen
    }
    if (attempt === 0) {
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  return null;
}

async function precacheInBatches(cache, urls) {
  const failed = [];
  for (let i = 0; i < urls.length; i += INSTALL_BATCH_SIZE) {
    const batch = urls.slice(i, i + INSTALL_BATCH_SIZE);
    await Promise.all(
      batch.map(async (url) => {
        const res = await fetchWithRetry(url);
        if (res) {
          await cache.put(url, res);
        } else {
          failed.push(url);
        }
      })
    );
  }
  if (failed.length > 0) {
    throw new Error('Precache fehlgeschlagen für ' + failed.length + ' Datei(en): ' + failed.slice(0, 5).join(', '));
  }
}

async function checkRemoteUpdateInBackground() {
  try {
    const res = await fetch('./version.json?ts=' + Date.now(), { cache: 'no-store' });
    if (!res || !res.ok) return;
    const remote = await res.json();
    if (!remote || !remote.version || remote.version === APP_VERSION) return;

    const stateCache = await caches.open(NOTIFY_STATE_CACHE);
    const prevHit = await stateCache.match(LAST_NOTIFIED_KEY);
    const prevVersion = prevHit ? await prevHit.text() : '';
    if (prevVersion === remote.version) return;

    await stateCache.put(LAST_NOTIFIED_KEY, new Response(remote.version));

    const total = Number(remote.totalScenes) > 0 ? ' (' + remote.totalScenes + ' Welten)' : '';
    await self.registration.showNotification("Wimmelbuch Studio DEV · Update" + total, {
      body: 'Neue Inhalte im Wimmelbuch verfügbar – jetzt entdecken!',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: "wimmelbuch-update-dev",
      data: { url: './', version: remote.version }
    });
    if (self.navigator && typeof self.navigator.setAppBadge === 'function') {
      await self.navigator.setAppBadge(1).catch(() => {});
    }
  } catch {
    // Offline oder fehlende Benachrichtigungsberechtigung still ignorieren
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => precacheInBatches(cache, PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('wimmelbuch-pwa-dev-') && k !== SHELL_CACHE) || (k.startsWith('wimmelbuch-media-dev-') && k !== MEDIA_CACHE)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data && event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION, channel: CHANNEL });
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'wimmelbuch-version-check') {
    event.waitUntil(checkRemoteUpdateInBackground());
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    (async () => {
      if (self.navigator && typeof self.navigator.clearAppBadge === 'function') {
        await self.navigator.clearAppBadge().catch(() => {});
      }
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of list) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })()
  );
});

function pruneStaleVersionedMedia(media, url) {
  if (!url.searchParams.has('v')) return Promise.resolve();
  return media.keys().then((keys) =>
    Promise.all(
      keys
        .filter((k) => {
          const ku = new URL(k.url);
          return ku.origin === url.origin && ku.pathname === url.pathname && ku.search !== url.search;
        })
        .map((k) => media.delete(k))
    )
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/preview/')) return;

  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  if (isNetworkFirstRequest(req, url)) {
    const cacheKey = req.mode === 'navigate' ? './index.html' : req;
    event.respondWith(
      fetch(new Request(req, { cache: 'no-cache' }))
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            const store = caches.open(SHELL_CACHE).then((c) => c.put(cacheKey, copy));
            event.waitUntil(store);
          }
          return res;
        })
        .catch(() =>
          caches.open(SHELL_CACHE).then((c) => c.match(req)).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
        )
    );
    return;
  }

  event.respondWith(
    caches.open(SHELL_CACHE)
      .then((shell) => shell.match(req))
      .then((shellHit) => {
        if (shellHit) return shellHit;
        return caches.open(MEDIA_CACHE).then((media) =>
          media.match(req).then((mediaHit) => {
            if (mediaHit) return mediaHit;
            return fetch(req).then((res) => {
              if (res && res.status === 200) {
                const copy = res.clone();
                const store = media.put(req, copy).then(() => pruneStaleVersionedMedia(media, url));
                event.waitUntil(store);
              }
              return res;
            });
          })
        );
      })
  );
});
