// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.32';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./k-doga-denizalti-macerasi.jpg?h=5a82ced36c", "./k-doga-dort-yaprakli-yonca.jpg?h=de5d98817a", "./k-doga-dunya-ellerimizde.jpg?h=84a214d1d8", "./k-doga-dunya-ve-yunus.jpg?h=952f81b417", "./k-doga-gece-yunusu.jpg?h=3f6c28e3a1", "./k-doga-hasat-sofrasi.jpg?h=1933d3ce03", "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8", "./k-doga-portakal-dali.jpg?h=56577fba36", "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329", "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d", "./k-hayvan-banyodaki-fil.jpg?h=fcc3256b48", "./k-hayvan-delikten-bakan-kedi.jpg?h=eb0e8f7b26", "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b", "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd", "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7", "./k-hayvan-savan-golu.jpg?h=c97d896ff3", "./k-hayvan-sepetteki-kediler.jpg?h=d570bf1712", "./k-hayvan-uykucu-ayi.jpg?h=5143698295", "./k-mimari-agac-ev.jpg?h=7f49876f9f", "./k-mimari-cam-atolyesi.jpg?h=48454266e4", "./k-mimari-dondurma-salonu.jpg?h=51c1ab1356", "./k-mimari-dondurmaci.jpg?h=2572458daa", "./k-mimari-firin-sokagi.jpg?h=7381193c8e", "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e", "./k-ozel-anka-kusu.jpg?h=4a4417cb7d", "./k-ozel-beyaz-formali-futbolcu.jpg?h=7865b0e2fc", "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8", "./k-ozel-dalga-sorfu.jpg?h=2523b000b2", "./k-ozel-desenli-klasik-araba.jpg?h=28dc102f32", "./k-ozel-gol-macerasi.jpg?h=872feadb05", "./k-ozel-havuz-basinda.jpg?h=3a2a228e04", "./k-ozel-iskelede-yaz.jpg?h=c339e2482a", "./k-ozel-kalem-kalbi.jpg?h=305119c429", "./k-ozel-kamp-atesi.jpg?h=90d31935d3", "./k-ozel-kupali-futbolcu.jpg?h=089975049c", "./k-ozel-mavi-cizgili-futbolcu.jpg?h=7ce2cf8230", "./k-ozel-pembe-formali-futbolcu.jpg?h=72dacc5d8a", "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc", "./k-ozel-portakalli-kek.jpg?h=22564f2362", "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96", "./k-ozel-sahil-keyfi.jpg?h=a050ac6280", "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953", "./k-ozel-supurgeli-mac.jpg?h=aca3821988", "./k-uzay-roket-firlatma.jpg?h=8c380039ca", "./o-doga-denizalti-macerasi.jpg?h=670fe0d282", "./o-doga-dort-yaprakli-yonca.jpg?h=4d86d2c4f1", "./o-doga-dunya-ellerimizde.jpg?h=bc9895f360", "./o-doga-dunya-ve-yunus.jpg?h=c672f7c240", "./o-doga-gece-yunusu.jpg?h=e1d89d9f24", "./o-doga-hasat-sofrasi.jpg?h=9531281408", "./o-doga-kuzey-isiklari-kampi.jpg?h=9b336af67a", "./o-doga-portakal-dali.jpg?h=15ed67b371", "./o-hayvan-ay-isiginda-geyik.jpg?h=fc94ac4ae9", "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31", "./o-hayvan-banyodaki-fil.jpg?h=18ee10d617", "./o-hayvan-delikten-bakan-kedi.jpg?h=40d0d59bed", "./o-hayvan-dinozor-vadisi.jpg?h=43f99f6478", "./o-hayvan-kaplumbaga-ve-harabeler.jpg?h=a89e14931b", "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2", "./o-hayvan-savan-golu.jpg?h=6c7daaa6e0", "./o-hayvan-sepetteki-kediler.jpg?h=81a7a117db", "./o-hayvan-uykucu-ayi.jpg?h=5a46a88171", "./o-mimari-agac-ev.jpg?h=c3db153e7f", "./o-mimari-cam-atolyesi.jpg?h=16e5bdf82b", "./o-mimari-dondurma-salonu.jpg?h=1341e40646", "./o-mimari-dondurmaci.jpg?h=a3d4d7bb1d", "./o-mimari-firin-sokagi.jpg?h=c3482ca0db", "./o-mimari-ramen-dukkani.jpg?h=c22e20939e", "./o-ozel-anka-kusu.jpg?h=a2255cbf95", "./o-ozel-beyaz-formali-futbolcu.jpg?h=fe0c69c08e", "./o-ozel-buz-ejderhasi.jpg?h=39bcbf3050", "./o-ozel-dalga-sorfu.jpg?h=09377d3dcd", "./o-ozel-desenli-klasik-araba.jpg?h=32a727b637", "./o-ozel-gol-macerasi.jpg?h=6163a56561", "./o-ozel-havuz-basinda.jpg?h=799497edca", "./o-ozel-iskelede-yaz.jpg?h=61ab79f4f6", "./o-ozel-kalem-kalbi.jpg?h=ed2e962597", "./o-ozel-kamp-atesi.jpg?h=0f3e6cae4e", "./o-ozel-kupali-futbolcu.jpg?h=06172674d6", "./o-ozel-mavi-cizgili-futbolcu.jpg?h=3871f30e1c", "./o-ozel-pembe-formali-futbolcu.jpg?h=18754c4ac4", "./o-ozel-plajda-bir-gun.jpg?h=6b5304794d", "./o-ozel-portakalli-kek.jpg?h=758e1f34d3", "./o-ozel-portal-macerasi.jpg?h=1f8fd61974", "./o-ozel-sahil-keyfi.jpg?h=a1bf02f406", "./o-ozel-sahilde-spor-araba.jpg?h=e459ec8f9a", "./o-ozel-supurgeli-mac.jpg?h=1ecdaaeaa6", "./o-uzay-roket-firlatma.jpg?h=3280d48c89"];
const SIZES = {"./": 251481, "./index.html": 251481, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./k-doga-denizalti-macerasi.jpg?h=5a82ced36c": 43503, "./k-doga-dort-yaprakli-yonca.jpg?h=de5d98817a": 33641, "./k-doga-dunya-ellerimizde.jpg?h=84a214d1d8": 27754, "./k-doga-dunya-ve-yunus.jpg?h=952f81b417": 43357, "./k-doga-gece-yunusu.jpg?h=3f6c28e3a1": 43142, "./k-doga-hasat-sofrasi.jpg?h=1933d3ce03": 37533, "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8": 39305, "./k-doga-portakal-dali.jpg?h=56577fba36": 35855, "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329": 44707, "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d": 41751, "./k-hayvan-banyodaki-fil.jpg?h=fcc3256b48": 35653, "./k-hayvan-delikten-bakan-kedi.jpg?h=eb0e8f7b26": 22695, "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b": 44717, "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd": 50873, "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7": 56762, "./k-hayvan-savan-golu.jpg?h=c97d896ff3": 38890, "./k-hayvan-sepetteki-kediler.jpg?h=d570bf1712": 38740, "./k-hayvan-uykucu-ayi.jpg?h=5143698295": 37906, "./k-mimari-agac-ev.jpg?h=7f49876f9f": 41658, "./k-mimari-cam-atolyesi.jpg?h=48454266e4": 48115, "./k-mimari-dondurma-salonu.jpg?h=51c1ab1356": 47279, "./k-mimari-dondurmaci.jpg?h=2572458daa": 43117, "./k-mimari-firin-sokagi.jpg?h=7381193c8e": 44973, "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e": 48512, "./k-ozel-anka-kusu.jpg?h=4a4417cb7d": 44035, "./k-ozel-beyaz-formali-futbolcu.jpg?h=7865b0e2fc": 36766, "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8": 44914, "./k-ozel-dalga-sorfu.jpg?h=2523b000b2": 42411, "./k-ozel-desenli-klasik-araba.jpg?h=28dc102f32": 38289, "./k-ozel-gol-macerasi.jpg?h=872feadb05": 57853, "./k-ozel-havuz-basinda.jpg?h=3a2a228e04": 32709, "./k-ozel-iskelede-yaz.jpg?h=c339e2482a": 29655, "./k-ozel-kalem-kalbi.jpg?h=305119c429": 81399, "./k-ozel-kamp-atesi.jpg?h=90d31935d3": 57054, "./k-ozel-kupali-futbolcu.jpg?h=089975049c": 36059, "./k-ozel-mavi-cizgili-futbolcu.jpg?h=7ce2cf8230": 33296, "./k-ozel-pembe-formali-futbolcu.jpg?h=72dacc5d8a": 33255, "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc": 24836, "./k-ozel-portakalli-kek.jpg?h=22564f2362": 31098, "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96": 53153, "./k-ozel-sahil-keyfi.jpg?h=a050ac6280": 51151, "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953": 42235, "./k-ozel-supurgeli-mac.jpg?h=aca3821988": 34095, "./k-uzay-roket-firlatma.jpg?h=8c380039ca": 31713, "./o-doga-denizalti-macerasi.jpg?h=670fe0d282": 69869, "./o-doga-dort-yaprakli-yonca.jpg?h=4d86d2c4f1": 44915, "./o-doga-dunya-ellerimizde.jpg?h=bc9895f360": 35020, "./o-doga-dunya-ve-yunus.jpg?h=c672f7c240": 57791, "./o-doga-gece-yunusu.jpg?h=e1d89d9f24": 60344, "./o-doga-hasat-sofrasi.jpg?h=9531281408": 53865, "./o-doga-kuzey-isiklari-kampi.jpg?h=9b336af67a": 60679, "./o-doga-portakal-dali.jpg?h=15ed67b371": 49104, "./o-hayvan-ay-isiginda-geyik.jpg?h=fc94ac4ae9": 86224, "./o-hayvan-bahcedeki-kopek.jpg?h=5d03492f31": 69902, "./o-hayvan-banyodaki-fil.jpg?h=18ee10d617": 48302, "./o-hayvan-delikten-bakan-kedi.jpg?h=40d0d59bed": 33571, "./o-hayvan-dinozor-vadisi.jpg?h=43f99f6478": 79900, "./o-hayvan-kaplumbaga-ve-harabeler.jpg?h=a89e14931b": 90988, "./o-hayvan-kelebekli-kopek.jpg?h=30b2ee45b2": 72000, "./o-hayvan-savan-golu.jpg?h=6c7daaa6e0": 58518, "./o-hayvan-sepetteki-kediler.jpg?h=81a7a117db": 58734, "./o-hayvan-uykucu-ayi.jpg?h=5a46a88171": 55699, "./o-mimari-agac-ev.jpg?h=c3db153e7f": 82483, "./o-mimari-cam-atolyesi.jpg?h=16e5bdf82b": 89111, "./o-mimari-dondurma-salonu.jpg?h=1341e40646": 77511, "./o-mimari-dondurmaci.jpg?h=a3d4d7bb1d": 72514, "./o-mimari-firin-sokagi.jpg?h=c3482ca0db": 83632, "./o-mimari-ramen-dukkani.jpg?h=c22e20939e": 92987, "./o-ozel-anka-kusu.jpg?h=a2255cbf95": 67294, "./o-ozel-beyaz-formali-futbolcu.jpg?h=fe0c69c08e": 48628, "./o-ozel-buz-ejderhasi.jpg?h=39bcbf3050": 67483, "./o-ozel-dalga-sorfu.jpg?h=09377d3dcd": 57805, "./o-ozel-desenli-klasik-araba.jpg?h=32a727b637": 66649, "./o-ozel-gol-macerasi.jpg?h=6163a56561": 85607, "./o-ozel-havuz-basinda.jpg?h=799497edca": 44060, "./o-ozel-iskelede-yaz.jpg?h=61ab79f4f6": 39890, "./o-ozel-kalem-kalbi.jpg?h=ed2e962597": 135212, "./o-ozel-kamp-atesi.jpg?h=0f3e6cae4e": 90295, "./o-ozel-kupali-futbolcu.jpg?h=06172674d6": 53750, "./o-ozel-mavi-cizgili-futbolcu.jpg?h=3871f30e1c": 40176, "./o-ozel-pembe-formali-futbolcu.jpg?h=18754c4ac4": 44109, "./o-ozel-plajda-bir-gun.jpg?h=6b5304794d": 30159, "./o-ozel-portakalli-kek.jpg?h=758e1f34d3": 40862, "./o-ozel-portal-macerasi.jpg?h=1f8fd61974": 78842, "./o-ozel-sahil-keyfi.jpg?h=a1bf02f406": 69767, "./o-ozel-sahilde-spor-araba.jpg?h=e459ec8f9a": 68198, "./o-ozel-supurgeli-mac.jpg?h=1ecdaaeaa6": 48587, "./o-uzay-roket-firlatma.jpg?h=3280d48c89": 46781}; // dosya → bayt (ilerleme yüzdesi için)
// Büyük resim şablonları: güncellemede indirilmez, ilk açılışta iner ve saklanır (değişmemişse eski sürümden kopyalanır).
const LAZY = ["./doga-denizalti-macerasi.svg?h=1551bd13b1", "./doga-dort-yaprakli-yonca.svg?h=3a629ffd1c", "./doga-dunya-ellerimizde.svg?h=4ec01373ab", "./doga-dunya-ve-yunus.svg?h=4785063249", "./doga-gece-yunusu.svg?h=797288cd24", "./doga-hasat-sofrasi.svg?h=cbb46d6abb", "./doga-kuzey-isiklari-kampi.svg?h=8e508f9ce3", "./doga-portakal-dali.svg?h=9a86220441", "./hayvan-ay-isiginda-geyik.svg?h=6ca2a48e4f", "./hayvan-bahcedeki-kopek.svg?h=de483658be", "./hayvan-banyodaki-fil.svg?h=70f9d25984", "./hayvan-delikten-bakan-kedi.svg?h=d18c061db0", "./hayvan-dinozor-vadisi.svg?h=d641d0d678", "./hayvan-kaplumbaga-ve-harabeler.svg?h=581d34c6db", "./hayvan-kelebekli-kopek.svg?h=ed984c82bf", "./hayvan-savan-golu.svg?h=3e78cf2fb6", "./hayvan-sepetteki-kediler.svg?h=f0419423fa", "./hayvan-uykucu-ayi.svg?h=b9ccf53a9e", "./mimari-agac-ev.svg?h=7353148505", "./mimari-cam-atolyesi.svg?h=e879a16f86", "./mimari-dondurma-salonu.svg?h=88e4304a17", "./mimari-dondurmaci.svg?h=46bcec1ef1", "./mimari-firin-sokagi.svg?h=3c72fa1420", "./mimari-ramen-dukkani.svg?h=fd9f0de646", "./ozel-anka-kusu.svg?h=501467c640", "./ozel-beyaz-formali-futbolcu.svg?h=c49a6539bf", "./ozel-buz-ejderhasi.svg?h=a54d4a03b3", "./ozel-dalga-sorfu.svg?h=9ed6696a1f", "./ozel-desenli-klasik-araba.svg?h=7a26621214", "./ozel-gol-macerasi.svg?h=d92602f40c", "./ozel-havuz-basinda.svg?h=653054515a", "./ozel-iskelede-yaz.svg?h=7824ebff29", "./ozel-kalem-kalbi.svg?h=745c5742f0", "./ozel-kamp-atesi.svg?h=d951cb82bd", "./ozel-kupali-futbolcu.svg?h=97aaf14e33", "./ozel-mavi-cizgili-futbolcu.svg?h=144e627fe3", "./ozel-pembe-formali-futbolcu.svg?h=d398d943b9", "./ozel-plajda-bir-gun.svg?h=130069067b", "./ozel-portakalli-kek.svg?h=326da489f5", "./ozel-portal-macerasi.svg?h=bd62c2f947", "./ozel-sahil-keyfi.svg?h=1794f2c342", "./ozel-sahilde-spor-araba.svg?h=db3e4c6c01", "./ozel-supurgeli-mac.svg?h=3d16940996", "./uzay-roket-firlatma.svg?h=8f14b194cb"];
const LAZY_BYTES = 87795125;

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
