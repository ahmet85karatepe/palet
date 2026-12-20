// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.26';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d", "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7", "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31", "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2"];
const SIZES = {"./": 328189, "./index.html": 328189, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d": 41751, "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7": 56762, "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31": 69902, "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2": 72000}; // dosya → bayt (ilerleme yüzdesi için)
// Büyük resim şablonları: güncellemede indirilmez, ilk açılışta iner ve saklanır (değişmemişse eski sürümden kopyalanır).
const LAZY = ["./hayvan-bahcedeki-kopek.svg?h=de483658be", "./hayvan-kelebekli-kopek.svg?h=ed984c82bf"];
const LAZY_BYTES = 4068704;

// İndirme ilerlemesi: açık uygulama pencerelerine "%42 · 7,1 / 17 MB" bilgisini gönderir.
// done/total YALNIZCA gerçekten indirilecek dosyaları sayar (0'dan başlar); eski sürümden kopyalanan
// değişmemiş dosyalar sayaca girmez. all = uygulamanın toplam boyutu (ekranın altında gösterilir).
const DOWNLOAD_BYTES = Object.values(SIZES).reduce((a, b) => a + b, 0);
const ALL_BYTES = DOWNLOAD_BYTES + LAZY_BYTES;
const progress = { type: 'sw-progress', done: 0, total: DOWNLOAD_BYTES, all: ALL_BYTES, reused: 0, version: VERSION };
const copied = new Set();
let lastSent = 0;
async function report(force) {
  const now = Date.now(); if (!force && now - lastSent < 150) return; lastSent = now;
  const list = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const c of list) c.postMessage({ ...progress });
}
async function fromOld(url) {
  for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('palet-')) {
    const c = await caches.open(k), hit = (await c.match(url)) || (await c.match(url.split('?')[0])); // eski sürümler özetsiz adla saklıyordu
    if (hit) return hit;
  }
  return null;
}
async function fetchInto(cache, url, required) {
  const size = SIZES[url] || 0;
  if (copied.has(url)) return;
  try {
    const res = await fetch(new Request(url, { cache: 'reload' }));
    if (!res.ok) throw new Error(url + ' ' + res.status);
    let got = 0;
    if (res.body && res.body.getReader) {
      const reader = res.body.getReader(), chunks = [];
      for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; progress.done += value.length; report(); }
      if (size > got) progress.done += size - got; // sıkıştırma farkı: yüzde %100'e ulaşsın
      await cache.put(url, new Response(new Blob(chunks), { headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream' } }));
    } else { await cache.put(url, res); progress.done += size; }
    report();
  } catch (e) { if (required) throw e; progress.done += size; }
}

self.addEventListener('install', event => {
  // Yeni sürüm indirilir ama kullanıcı "Güncelle"ye basana kadar beklemede kalır.
  event.waitUntil(caches.open(CACHE).then(async cache => {
    // 1) Değişmemiş dosyaları (adresteki ?h= özeti aynı) önceki sürümden sessizce kopyala.
    let kept = 0;
    for (const u of OPTIONAL) if (u.includes('?h=')) { const old = await fromOld(u); if (old) { await cache.put(u, old); copied.add(u); kept += SIZES[u] || 0; } }
    // 2) Sayaç bundan sonra yalnızca indirilecek miktarı 0'dan sayar.
    progress.total = Math.max(0, DOWNLOAD_BYTES - kept); progress.done = 0; await report(true);
    // Daha önce açılmış resimler: aynı içerik (aynı ?h= özeti) eski sürümde varsa kopyala; yoksa ilk açılışta iner.
    for (const u of LAZY) for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('palet-')) {
      const hit = await (await caches.open(k)).match(u); if (hit) { await cache.put(u, hit); break; } }
    await Promise.all(ASSETS.map(u => fetchInto(cache, u, true)));
    for (let i = 0; i < OPTIONAL.length; i += 3) await Promise.all(OPTIONAL.slice(i, i + 3).map(u => fetchInto(cache, u, false)));
    progress.done = progress.total; await report(true);
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('palet-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data === 'PROGRESS?') report(true);
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Sürüm bilgisi her zaman ağdan (yoksa boş yanıt; uygulama internetsiz devam eder)
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() =>
      new Response('{}', { headers: { 'Content-Type': 'application/json' } })));
    return;
  }

  // Uygulama dosyaları: önce önbellek (anında açılış, internetsiz), yoksa ağ
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        return fetch(req).then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
      })
    )
  );
});
