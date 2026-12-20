// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.31';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./k-doga-denizalti-macerasi.jpg?h=5a82ced36c", "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8", "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329", "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d", "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b", "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd", "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7", "./k-hayvan-savan-golu.jpg?h=c97d896ff3", "./k-mimari-firin-sokagi.jpg?h=7381193c8e", "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e", "./k-ozel-anka-kusu.jpg?h=4a4417cb7d", "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8", "./k-ozel-dalga-sorfu.jpg?h=2523b000b2", "./k-ozel-gol-macerasi.jpg?h=872feadb05", "./k-ozel-havuz-basinda.jpg?h=3a2a228e04", "./k-ozel-iskelede-yaz.jpg?h=c339e2482a", "./k-ozel-kamp-atesi.jpg?h=90d31935d3", "./k-ozel-kupali-futbolcu.jpg?h=089975049c", "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc", "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96", "./k-ozel-sahil-keyfi.jpg?h=a050ac6280", "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953", "./k-ozel-supurgeli-mac.jpg?h=aca3821988", "./k-uzay-roket-firlatma.jpg?h=8c380039ca", "./o-doga-denizalti-macerasi.jpg?h=670fe0d282", "./o-doga-kuzey-isiklari-kampi.jpg?h=9b336af67a", "./o-hayvan-ay-isiginda-geyik.jpg?h=fc94ac4ae9", "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31", "./o-hayvan-dinozor-vadisi.jpg?h=43f99f6478", "./o-hayvan-kaplumbaga-ve-harabeler.jpg?h=a89e14931b", "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2", "./o-hayvan-savan-golu.jpg?h=6c7daaa6e0", "./o-mimari-firin-sokagi.jpg?h=c3482ca0db", "./o-mimari-ramen-dukkani.jpg?h=c22e20939e", "./o-ozel-anka-kusu.jpg?h=a2255cbf95", "./o-ozel-buz-ejderhasi.jpg?h=39bcbf3050", "./o-ozel-dalga-sorfu.jpg?h=09377d3dcd", "./o-ozel-gol-macerasi.jpg?h=6163a56561", "./o-ozel-havuz-basinda.jpg?h=799497edca", "./o-ozel-iskelede-yaz.jpg?h=61ab79f4f6", "./o-ozel-kamp-atesi.jpg?h=0f3e6cae4e", "./o-ozel-kupali-futbolcu.jpg?h=06172674d6", "./o-ozel-plajda-bir-gun.jpg?h=6b5304794d", "./o-ozel-portal-macerasi.jpg?h=1f8fd61974", "./o-ozel-sahil-keyfi.jpg?h=a1bf02f406", "./o-ozel-sahilde-spor-araba.jpg?h=e459ec8f9a", "./o-ozel-supurgeli-mac.jpg?h=1ecdaaeaa6", "./o-uzay-roket-firlatma.jpg?h=3280d48c89"];
const SIZES = {"./": 246848, "./index.html": 246848, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./k-doga-denizalti-macerasi.jpg?h=5a82ced36c": 43503, "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8": 39305, "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329": 44707, "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d": 41751, "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b": 44717, "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd": 50873, "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7": 56762, "./k-hayvan-savan-golu.jpg?h=c97d896ff3": 38890, "./k-mimari-firin-sokagi.jpg?h=7381193c8e": 44973, "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e": 48512, "./k-ozel-anka-kusu.jpg?h=4a4417cb7d": 44035, "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8": 44914, "./k-ozel-dalga-sorfu.jpg?h=2523b000b2": 42411, "./k-ozel-gol-macerasi.jpg?h=872feadb05": 57853, "./k-ozel-havuz-basinda.jpg?h=3a2a228e04": 32709, "./k-ozel-iskelede-yaz.jpg?h=c339e2482a": 29655, "./k-ozel-kamp-atesi.jpg?h=90d31935d3": 57054, "./k-ozel-kupali-futbolcu.jpg?h=089975049c": 36059, "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc": 24836, "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96": 53153, "./k-ozel-sahil-keyfi.jpg?h=a050ac6280": 51151, "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953": 42235, "./k-ozel-supurgeli-mac.jpg?h=aca3821988": 34095, "./k-uzay-roket-firlatma.jpg?h=8c380039ca": 31713, "./o-doga-denizalti-macerasi.jpg?h=670fe0d282": 69869, "./o-doga-kuzey-isiklari-kampi.jpg?h=9b336af67a": 60679, "./o-hayvan-ay-isiginda-geyik.jpg?h=fc94ac4ae9": 86224, "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31": 69902, "./o-hayvan-dinozor-vadisi.jpg?h=43f99f6478": 79900, "./o-hayvan-kaplumbaga-ve-harabeler.jpg?h=a89e14931b": 90988, "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2": 72000, "./o-hayvan-savan-golu.jpg?h=6c7daaa6e0": 58518, "./o-mimari-firin-sokagi.jpg?h=c3482ca0db": 83632, "./o-mimari-ramen-dukkani.jpg?h=c22e20939e": 92987, "./o-ozel-anka-kusu.jpg?h=a2255cbf95": 67294, "./o-ozel-buz-ejderhasi.jpg?h=39bcbf3050": 67483, "./o-ozel-dalga-sorfu.jpg?h=09377d3dcd": 57805, "./o-ozel-gol-macerasi.jpg?h=6163a56561": 85607, "./o-ozel-havuz-basinda.jpg?h=799497edca": 44060, "./o-ozel-iskelede-yaz.jpg?h=61ab79f4f6": 39890, "./o-ozel-kamp-atesi.jpg?h=0f3e6cae4e": 90295, "./o-ozel-kupali-futbolcu.jpg?h=06172674d6": 53750, "./o-ozel-plajda-bir-gun.jpg?h=6b5304794d": 30159, "./o-ozel-portal-macerasi.jpg?h=1f8fd61974": 78842, "./o-ozel-sahil-keyfi.jpg?h=a1bf02f406": 69767, "./o-ozel-sahilde-spor-araba.jpg?h=e459ec8f9a": 68198, "./o-ozel-supurgeli-mac.jpg?h=1ecdaaeaa6": 48587, "./o-uzay-roket-firlatma.jpg?h=3280d48c89": 46781}; // dosya → bayt (ilerleme yüzdesi için)
// Büyük resim şablonları: güncellemede indirilmez, ilk açılışta iner ve saklanır (değişmemişse eski sürümden kopyalanır).
const LAZY = ["./doga-denizalti-macerasi.svg?h=1551bd13b1", "./doga-kuzey-isiklari-kampi.svg?h=8e508f9ce3", "./hayvan-ay-isiginda-geyik.svg?h=6ca2a48e4f", "./hayvan-bahcedeki-kopek.svg?h=de483658be", "./hayvan-dinozor-vadisi.svg?h=d641d0d678", "./hayvan-kaplumbaga-ve-harabeler.svg?h=581d34c6db", "./hayvan-kelebekli-kopek.svg?h=ed984c82bf", "./hayvan-savan-golu.svg?h=3e78cf2fb6", "./mimari-firin-sokagi.svg?h=3c72fa1420", "./mimari-ramen-dukkani.svg?h=fd9f0de646", "./ozel-anka-kusu.svg?h=501467c640", "./ozel-buz-ejderhasi.svg?h=a54d4a03b3", "./ozel-dalga-sorfu.svg?h=9ed6696a1f", "./ozel-gol-macerasi.svg?h=d92602f40c", "./ozel-havuz-basinda.svg?h=653054515a", "./ozel-iskelede-yaz.svg?h=7824ebff29", "./ozel-kamp-atesi.svg?h=d951cb82bd", "./ozel-kupali-futbolcu.svg?h=97aaf14e33", "./ozel-plajda-bir-gun.svg?h=130069067b", "./ozel-portal-macerasi.svg?h=bd62c2f947", "./ozel-sahil-keyfi.svg?h=1794f2c342", "./ozel-sahilde-spor-araba.svg?h=db3e4c6c01", "./ozel-supurgeli-mac.svg?h=3d16940996", "./uzay-roket-firlatma.svg?h=8f14b194cb"];
const LAZY_BYTES = 51359560;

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
