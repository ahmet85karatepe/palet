// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.12';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./doga-gol-kulubesi.png?h=fd54a63461", "./doga-japon-bahcesi.jpeg?h=8ad6700ebc", "./doga-kuzey-isiklari.jpeg?h=953bb43b07", "./doga-mantar-evleri.jpeg?h=73d925c86e", "./doga-mantar-koyu.jpeg?h=a078b8c4e2", "./doga-mercan-resifi.jpeg?h=f121925b04", "./doga-sonbahar-koprusu.png?h=12e9a13c30", "./hayvan-aycicekli-kopek.jpeg?h=2d5015dad3", "./hayvan-deniz-kaplumbagalari.jpeg?h=c5f68597ff", "./hayvan-kar-leopari.jpeg?h=17d895264d", "./hayvan-papagan.jpeg?h=4b2d6198c1", "./hayvan-savan-filleri.jpeg?h=55da738965", "./mimari-buharli-gokyuzu-sehri.jpeg?h=c3748df00b", "./mimari-efes-kutuphanesi.jpeg?h=68f21484a4", "./mimari-istanbul-sokagi.jpeg?h=d1fa98d5c8", "./mimari-karanlik-kale.jpeg?h=cb059979cb", "./mimari-kiz-kulesi.jpeg?h=10811db157", "./mimari-nemrut-dagi.jpeg?h=36c1d61bd6", "./mimari-ucan-sato.jpeg?h=99cb7f1e3a", "./mimari-venedik-kanali.jpeg?h=ab909a456e", "./mimari-sato-ve-tren.jpeg?h=150db5f635", "./ozel-bilim-insanlari-meclisi.jpeg?h=2ded9e5a3a", "./ozel-buyucu-sokagi.webp?h=ebfe6ab602", "./ozel-fenerli-gezgin.jpeg?h=17a97e5e81", "./ozel-garajdaki-portal.jpeg?h=ba6312c10f", "./ozel-kavanozdaki-evren.jpeg?h=1399e4878d", "./ozel-mona-lisa.jpeg?h=0c99a2ad07", "./ozel-okcu-ninja.jpeg?h=25ca2264ca", "./ozel-supurgeli-buyucu.jpeg?h=8efd4ec5c5", "./uzay-gozlemevi.jpeg?h=f550b94d06", "./uzay-gunes-ve-ay.jpeg?h=1b5131f107", "./uzay-halka-istasyonu.jpeg?h=ae3088a268", "./uzay-portal-gezegeni.jpeg?h=d9a87c6515", "./uzay-uzay-carsisi.jpeg?h=6a9680b0d5", "./uzay-ucan-daire-kacisi.jpeg?h=c1563c5aab"];
const SIZES = {"./": 481812, "./index.html": 481812, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./doga-gol-kulubesi.png?h=fd54a63461": 5340084, "./doga-japon-bahcesi.jpeg?h=8ad6700ebc": 3247173, "./doga-kuzey-isiklari.jpeg?h=953bb43b07": 2216894, "./doga-mantar-evleri.jpeg?h=73d925c86e": 3103267, "./doga-mantar-koyu.jpeg?h=a078b8c4e2": 2421919, "./doga-mercan-resifi.jpeg?h=f121925b04": 2869301, "./doga-sonbahar-koprusu.png?h=12e9a13c30": 4702956, "./hayvan-aycicekli-kopek.jpeg?h=2d5015dad3": 2157434, "./hayvan-deniz-kaplumbagalari.jpeg?h=c5f68597ff": 2356978, "./hayvan-kar-leopari.jpeg?h=17d895264d": 1810898, "./hayvan-papagan.jpeg?h=4b2d6198c1": 2381281, "./hayvan-savan-filleri.jpeg?h=55da738965": 2010631, "./mimari-buharli-gokyuzu-sehri.jpeg?h=c3748df00b": 2989053, "./mimari-efes-kutuphanesi.jpeg?h=68f21484a4": 2882021, "./mimari-istanbul-sokagi.jpeg?h=d1fa98d5c8": 2124319, "./mimari-karanlik-kale.jpeg?h=cb059979cb": 2561142, "./mimari-kiz-kulesi.jpeg?h=10811db157": 1795583, "./mimari-nemrut-dagi.jpeg?h=36c1d61bd6": 1979683, "./mimari-ucan-sato.jpeg?h=99cb7f1e3a": 1828241, "./mimari-venedik-kanali.jpeg?h=ab909a456e": 2343380, "./mimari-sato-ve-tren.jpeg?h=150db5f635": 2221716, "./ozel-bilim-insanlari-meclisi.jpeg?h=2ded9e5a3a": 2920977, "./ozel-buyucu-sokagi.webp?h=ebfe6ab602": 104040, "./ozel-fenerli-gezgin.jpeg?h=17a97e5e81": 2418623, "./ozel-garajdaki-portal.jpeg?h=ba6312c10f": 2744625, "./ozel-kavanozdaki-evren.jpeg?h=1399e4878d": 2838769, "./ozel-mona-lisa.jpeg?h=0c99a2ad07": 1770725, "./ozel-okcu-ninja.jpeg?h=25ca2264ca": 2757465, "./ozel-supurgeli-buyucu.jpeg?h=8efd4ec5c5": 1838897, "./uzay-gozlemevi.jpeg?h=f550b94d06": 3230700, "./uzay-gunes-ve-ay.jpeg?h=1b5131f107": 2081766, "./uzay-halka-istasyonu.jpeg?h=ae3088a268": 3335486, "./uzay-portal-gezegeni.jpeg?h=d9a87c6515": 2801010, "./uzay-uzay-carsisi.jpeg?h=6a9680b0d5": 3518945, "./uzay-ucan-daire-kacisi.jpeg?h=c1563c5aab": 2641389}; // dosya → bayt (ilerleme yüzdesi için)

// İndirme ilerlemesi: açık uygulama pencerelerine "%42 · 7,1 / 17 MB" bilgisini gönderir
const progress = { type: 'sw-progress', done: 0, total: Object.values(SIZES).reduce((a, b) => a + b, 0), reused: 0, version: VERSION };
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
  if (url.includes('?h=')) { const old = await fromOld(url); if (old) { await cache.put(url, old); progress.done += size; progress.reused += size; report(); return; } }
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
