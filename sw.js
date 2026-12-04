// אולפן הכיתה – service worker (עבודה בלי אינטרנט)
const CACHE = 'studio-mic-2';
const FILES = [
 "./",
 "ear/",
 "sim/",
 "lab/",
 "ear/index.html",
 "ear/mix/bv1.mp3",
 "ear/mix/bv2.mp3",
 "ear/mix/chamber.mp3",
 "ear/mix/floor.mp3",
 "ear/mix/gtr1.mp3",
 "ear/mix/gtr2.mp3",
 "ear/mix/kick_in.mp3",
 "ear/mix/kick_out.mp3",
 "ear/mix/lead.mp3",
 "ear/mix/mix.json",
 "ear/mix/oh.mp3",
 "ear/mix/organ.mp3",
 "ear/mix/rack.mp3",
 "ear/mix/reference.mp3",
 "ear/mix/room.mp3",
 "ear/mix/snare_bot.mp3",
 "ear/mix/snare_top.mp3",
 "ear/mix/wurli.mp3",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "index.html",
 "lab/index.html",
 "manifest.webmanifest",
 "sim/index.html",
 "sim/sounds/acoustic.mp3",
 "sim/sounds/bass.mp3",
 "sim/sounds/dj.mp3",
 "sim/sounds/guitar.mp3",
 "sim/sounds/keys.mp3",
 "sim/sounds/pc.mp3",
 "sim/sounds/voice.mp3",
 "speaker/",
 "mic/",
 "mic/index.html",
 "speaker/index.html",
 "speaker/three.min.js"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(r => r || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error())));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => {
      const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => r);
      return r || net;
    })));
  }
});
