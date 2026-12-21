// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.33';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./k-doga-denizalti-macerasi.jpg?h=5a82ced36c", "./k-doga-dort-yaprakli-yonca.jpg?h=de5d98817a", "./k-doga-dunya-ellerimizde.jpg?h=84a214d1d8", "./k-doga-dunya-ve-yunus.jpg?h=952f81b417", "./k-doga-gece-yunusu.jpg?h=3f6c28e3a1", "./k-doga-hasat-sofrasi.jpg?h=1933d3ce03", "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8", "./k-doga-portakal-dali.jpg?h=56577fba36", "./k-doga-sakayik.jpg?h=81ee1c4f8d", "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329", "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d", "./k-hayvan-banyodaki-fil.jpg?h=fcc3256b48", "./k-hayvan-delikten-bakan-kedi.jpg?h=eb0e8f7b26", "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b", "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd", "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7", "./k-hayvan-savan-golu.jpg?h=c97d896ff3", "./k-hayvan-sepetteki-kediler.jpg?h=d570bf1712", "./k-hayvan-sevimli-kamp.jpg?h=9d21ceb9f9", "./k-hayvan-uykucu-ayi.jpg?h=5143698295", "./k-mimari-agac-ev.jpg?h=7f49876f9f", "./k-mimari-cam-atolyesi.jpg?h=48454266e4", "./k-mimari-dondurma-salonu.jpg?h=51c1ab1356", "./k-mimari-dondurmaci.jpg?h=2572458daa", "./k-mimari-firin-sokagi.jpg?h=7381193c8e", "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e", "./k-ozel-anka-kusu.jpg?h=4a4417cb7d", "./k-ozel-aydaki-bebek.jpg?h=06ebac9b6b", "./k-ozel-ayicikli-kiz.jpg?h=76ec377218", "./k-ozel-beyaz-formali-futbolcu.jpg?h=7865b0e2fc", "./k-ozel-buharli-tren.jpg?h=328b28e75d", "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8", "./k-ozel-dalga-sorfu.jpg?h=2523b000b2", "./k-ozel-desenli-klasik-araba.jpg?h=28dc102f32", "./k-ozel-gol-macerasi.jpg?h=872feadb05", "./k-ozel-havuz-basinda.jpg?h=3a2a228e04", "./k-ozel-iskelede-yaz.jpg?h=c339e2482a", "./k-ozel-kalem-kalbi.jpg?h=305119c429", "./k-ozel-kalpli-ayna.jpg?h=f67cb7fced", "./k-ozel-kamp-atesi.jpg?h=90d31935d3", "./k-ozel-kupali-futbolcu.jpg?h=089975049c", "./k-ozel-kirmizi-atkili-genc.jpg?h=0021c1db06", "./k-ozel-mavi-cizgili-futbolcu.jpg?h=7ce2cf8230", "./k-ozel-pembe-formali-futbolcu.jpg?h=72dacc5d8a", "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc", "./k-ozel-portakalli-kek.jpg?h=22564f2362", "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96", "./k-ozel-sahil-keyfi.jpg?h=a050ac6280", "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953", "./k-ozel-supurgeli-mac.jpg?h=aca3821988", "./k-ozel-yesil-gozlu-genc.jpg?h=6361b9b85a", "./k-ozel-yuz-yuze.jpg?h=6440f9875b", "./k-ozel-orgulu-kiz.jpg?h=a0ba0ca84f", "./k-uzay-roket-firlatma.jpg?h=8c380039ca", "./o-doga-denizalti-macerasi.webp?h=a1105cfbdc", "./o-doga-dort-yaprakli-yonca.webp?h=3e4cc80378", "./o-doga-dunya-ellerimizde.webp?h=8fc8d7a83c", "./o-doga-dunya-ve-yunus.webp?h=4fcf686e0d", "./o-doga-gece-yunusu.webp?h=53f1f98046", "./o-doga-hasat-sofrasi.webp?h=1b5fac1321", "./o-doga-kuzey-isiklari-kampi.webp?h=8175cef96c", "./o-doga-portakal-dali.webp?h=38b7ff974e", "./o-doga-sakayik.webp?h=449c5147fa", "./o-hayvan-ay-isiginda-geyik.webp?h=fa73238914", "./o-hayvan-bahcedeki-kopek.webp?h=1b4aba0caa", "./o-hayvan-banyodaki-fil.webp?h=59695a2fe1", "./o-hayvan-delikten-bakan-kedi.webp?h=f38e0ba58c", "./o-hayvan-dinozor-vadisi.webp?h=67d5132edf", "./o-hayvan-kaplumbaga-ve-harabeler.webp?h=a88354c26d", "./o-hayvan-kelebekli-kopek.webp?h=1d3d6afc4e", "./o-hayvan-savan-golu.webp?h=865dc8825e", "./o-hayvan-sepetteki-kediler.webp?h=ed589bc257", "./o-hayvan-sevimli-kamp.webp?h=a28e440fbe", "./o-hayvan-uykucu-ayi.webp?h=1df55d0e36", "./o-mimari-agac-ev.webp?h=6abd8aa7c0", "./o-mimari-cam-atolyesi.webp?h=e3c3deee84", "./o-mimari-dondurma-salonu.webp?h=8fd587028f", "./o-mimari-dondurmaci.webp?h=7c1ef3e971", "./o-mimari-firin-sokagi.webp?h=0cab02a198", "./o-mimari-ramen-dukkani.webp?h=e9ed60625a", "./o-ozel-anka-kusu.webp?h=5de98753e5", "./o-ozel-aydaki-bebek.webp?h=129b63fda0", "./o-ozel-ayicikli-kiz.webp?h=3e4bdf757b", "./o-ozel-beyaz-formali-futbolcu.webp?h=effdafb989", "./o-ozel-buharli-tren.webp?h=415ebf2000", "./o-ozel-buz-ejderhasi.webp?h=1e0935215e", "./o-ozel-dalga-sorfu.webp?h=29611c349e", "./o-ozel-desenli-klasik-araba.webp?h=7494ea5e10", "./o-ozel-gol-macerasi.webp?h=37cccc7953", "./o-ozel-havuz-basinda.webp?h=bae7e36a98", "./o-ozel-iskelede-yaz.webp?h=e7ce2eff57", "./o-ozel-kalem-kalbi.webp?h=aabe2b0715", "./o-ozel-kalpli-ayna.webp?h=699f7609a1", "./o-ozel-kamp-atesi.webp?h=5ee6e3ecb0", "./o-ozel-kupali-futbolcu.webp?h=09dd65ce5a", "./o-ozel-kirmizi-atkili-genc.webp?h=c817e47f86", "./o-ozel-mavi-cizgili-futbolcu.webp?h=f753ea20ee", "./o-ozel-pembe-formali-futbolcu.webp?h=ef2657baac", "./o-ozel-plajda-bir-gun.webp?h=5fe221d040", "./o-ozel-portakalli-kek.webp?h=af1400ba86", "./o-ozel-portal-macerasi.webp?h=c3e07914a4", "./o-ozel-sahil-keyfi.webp?h=8383cd3f74", "./o-ozel-sahilde-spor-araba.webp?h=dbfbaeb9eb", "./o-ozel-supurgeli-mac.webp?h=45fb71475e", "./o-ozel-yesil-gozlu-genc.webp?h=2e67805acf", "./o-ozel-yuz-yuze.webp?h=8fb8680a75", "./o-ozel-orgulu-kiz.webp?h=40c9e99f85", "./o-uzay-roket-firlatma.webp?h=42f9248707"];
const SIZES = {"./": 261047, "./index.html": 261047, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./k-doga-denizalti-macerasi.jpg?h=5a82ced36c": 43503, "./k-doga-dort-yaprakli-yonca.jpg?h=de5d98817a": 33641, "./k-doga-dunya-ellerimizde.jpg?h=84a214d1d8": 27754, "./k-doga-dunya-ve-yunus.jpg?h=952f81b417": 43357, "./k-doga-gece-yunusu.jpg?h=3f6c28e3a1": 43142, "./k-doga-hasat-sofrasi.jpg?h=1933d3ce03": 37533, "./k-doga-kuzey-isiklari-kampi.jpg?h=5c348a92e8": 39305, "./k-doga-portakal-dali.jpg?h=56577fba36": 35855, "./k-doga-sakayik.jpg?h=81ee1c4f8d": 38537, "./k-hayvan-ay-isiginda-geyik.jpg?h=6e30b07329": 44707, "./k-hayvan-bahcedeki-kopek.jpg?h=89c78e268d": 41751, "./k-hayvan-banyodaki-fil.jpg?h=fcc3256b48": 35653, "./k-hayvan-delikten-bakan-kedi.jpg?h=eb0e8f7b26": 22695, "./k-hayvan-dinozor-vadisi.jpg?h=f86258885b": 44717, "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=fc342078fd": 50873, "./k-hayvan-kelebekli-kopek.jpg?h=398eb781e7": 56762, "./k-hayvan-savan-golu.jpg?h=c97d896ff3": 38890, "./k-hayvan-sepetteki-kediler.jpg?h=d570bf1712": 38740, "./k-hayvan-sevimli-kamp.jpg?h=9d21ceb9f9": 45008, "./k-hayvan-uykucu-ayi.jpg?h=5143698295": 37906, "./k-mimari-agac-ev.jpg?h=7f49876f9f": 41658, "./k-mimari-cam-atolyesi.jpg?h=48454266e4": 48115, "./k-mimari-dondurma-salonu.jpg?h=51c1ab1356": 47279, "./k-mimari-dondurmaci.jpg?h=2572458daa": 43117, "./k-mimari-firin-sokagi.jpg?h=7381193c8e": 44973, "./k-mimari-ramen-dukkani.jpg?h=495c4f6a1e": 48512, "./k-ozel-anka-kusu.jpg?h=4a4417cb7d": 44035, "./k-ozel-aydaki-bebek.jpg?h=06ebac9b6b": 42536, "./k-ozel-ayicikli-kiz.jpg?h=76ec377218": 44967, "./k-ozel-beyaz-formali-futbolcu.jpg?h=7865b0e2fc": 36766, "./k-ozel-buharli-tren.jpg?h=328b28e75d": 28590, "./k-ozel-buz-ejderhasi.jpg?h=405d34a2f8": 44914, "./k-ozel-dalga-sorfu.jpg?h=2523b000b2": 42411, "./k-ozel-desenli-klasik-araba.jpg?h=28dc102f32": 38289, "./k-ozel-gol-macerasi.jpg?h=872feadb05": 57853, "./k-ozel-havuz-basinda.jpg?h=3a2a228e04": 32709, "./k-ozel-iskelede-yaz.jpg?h=c339e2482a": 29655, "./k-ozel-kalem-kalbi.jpg?h=305119c429": 81399, "./k-ozel-kalpli-ayna.jpg?h=f67cb7fced": 41663, "./k-ozel-kamp-atesi.jpg?h=90d31935d3": 57054, "./k-ozel-kupali-futbolcu.jpg?h=089975049c": 36059, "./k-ozel-kirmizi-atkili-genc.jpg?h=0021c1db06": 25786, "./k-ozel-mavi-cizgili-futbolcu.jpg?h=7ce2cf8230": 33296, "./k-ozel-pembe-formali-futbolcu.jpg?h=72dacc5d8a": 33255, "./k-ozel-plajda-bir-gun.jpg?h=357ea37afc": 24836, "./k-ozel-portakalli-kek.jpg?h=22564f2362": 31098, "./k-ozel-portal-macerasi.jpg?h=e3b3a75e96": 53153, "./k-ozel-sahil-keyfi.jpg?h=a050ac6280": 51151, "./k-ozel-sahilde-spor-araba.jpg?h=9cdcf85953": 42235, "./k-ozel-supurgeli-mac.jpg?h=aca3821988": 34095, "./k-ozel-yesil-gozlu-genc.jpg?h=6361b9b85a": 32234, "./k-ozel-yuz-yuze.jpg?h=6440f9875b": 28459, "./k-ozel-orgulu-kiz.jpg?h=a0ba0ca84f": 32696, "./k-uzay-roket-firlatma.jpg?h=8c380039ca": 31713, "./o-doga-denizalti-macerasi.webp?h=a1105cfbdc": 107110, "./o-doga-dort-yaprakli-yonca.webp?h=3e4cc80378": 58020, "./o-doga-dunya-ellerimizde.webp?h=8fc8d7a83c": 40352, "./o-doga-dunya-ve-yunus.webp?h=4fcf686e0d": 72284, "./o-doga-gece-yunusu.webp?h=53f1f98046": 71464, "./o-doga-hasat-sofrasi.webp?h=1b5fac1321": 66648, "./o-doga-kuzey-isiklari-kampi.webp?h=8175cef96c": 84102, "./o-doga-portakal-dali.webp?h=38b7ff974e": 59956, "./o-doga-sakayik.webp?h=449c5147fa": 71308, "./o-hayvan-ay-isiginda-geyik.webp?h=fa73238914": 125504, "./o-hayvan-bahcedeki-kopek.webp?h=1b4aba0caa": 92112, "./o-hayvan-banyodaki-fil.webp?h=59695a2fe1": 64346, "./o-hayvan-delikten-bakan-kedi.webp?h=f38e0ba58c": 41676, "./o-hayvan-dinozor-vadisi.webp?h=67d5132edf": 135262, "./o-hayvan-kaplumbaga-ve-harabeler.webp?h=a88354c26d": 144750, "./o-hayvan-kelebekli-kopek.webp?h=1d3d6afc4e": 93414, "./o-hayvan-savan-golu.webp?h=865dc8825e": 89778, "./o-hayvan-sepetteki-kediler.webp?h=ed589bc257": 80644, "./o-hayvan-sevimli-kamp.webp?h=a28e440fbe": 76338, "./o-hayvan-uykucu-ayi.webp?h=1df55d0e36": 61278, "./o-mimari-agac-ev.webp?h=6abd8aa7c0": 120228, "./o-mimari-cam-atolyesi.webp?h=e3c3deee84": 140982, "./o-mimari-dondurma-salonu.webp?h=8fd587028f": 119854, "./o-mimari-dondurmaci.webp?h=7c1ef3e971": 114580, "./o-mimari-firin-sokagi.webp?h=0cab02a198": 143682, "./o-mimari-ramen-dukkani.webp?h=e9ed60625a": 141996, "./o-ozel-anka-kusu.webp?h=5de98753e5": 92548, "./o-ozel-aydaki-bebek.webp?h=129b63fda0": 72528, "./o-ozel-ayicikli-kiz.webp?h=3e4bdf757b": 81696, "./o-ozel-beyaz-formali-futbolcu.webp?h=effdafb989": 68422, "./o-ozel-buharli-tren.webp?h=415ebf2000": 71920, "./o-ozel-buz-ejderhasi.webp?h=1e0935215e": 100942, "./o-ozel-dalga-sorfu.webp?h=29611c349e": 75300, "./o-ozel-desenli-klasik-araba.webp?h=7494ea5e10": 107562, "./o-ozel-gol-macerasi.webp?h=37cccc7953": 109190, "./o-ozel-havuz-basinda.webp?h=bae7e36a98": 58554, "./o-ozel-iskelede-yaz.webp?h=e7ce2eff57": 53960, "./o-ozel-kalem-kalbi.webp?h=aabe2b0715": 177602, "./o-ozel-kalpli-ayna.webp?h=699f7609a1": 86142, "./o-ozel-kamp-atesi.webp?h=5ee6e3ecb0": 112806, "./o-ozel-kupali-futbolcu.webp?h=09dd65ce5a": 78294, "./o-ozel-kirmizi-atkili-genc.webp?h=c817e47f86": 50648, "./o-ozel-mavi-cizgili-futbolcu.webp?h=f753ea20ee": 53214, "./o-ozel-pembe-formali-futbolcu.webp?h=ef2657baac": 63480, "./o-ozel-plajda-bir-gun.webp?h=5fe221d040": 36648, "./o-ozel-portakalli-kek.webp?h=af1400ba86": 45182, "./o-ozel-portal-macerasi.webp?h=c3e07914a4": 90964, "./o-ozel-sahil-keyfi.webp?h=8383cd3f74": 88132, "./o-ozel-sahilde-spor-araba.webp?h=dbfbaeb9eb": 116776, "./o-ozel-supurgeli-mac.webp?h=45fb71475e": 58522, "./o-ozel-yesil-gozlu-genc.webp?h=2e67805acf": 81286, "./o-ozel-yuz-yuze.webp?h=8fb8680a75": 50006, "./o-ozel-orgulu-kiz.webp?h=40c9e99f85": 46068, "./o-uzay-roket-firlatma.webp?h=42f9248707": 68226}; // dosya → bayt (ilerleme yüzdesi için)
// Büyük resim şablonları: güncellemede indirilmez, ilk açılışta iner ve saklanır (değişmemişse eski sürümden kopyalanır).
const LAZY = ["./doga-denizalti-macerasi.svg?h=1551bd13b1", "./doga-dort-yaprakli-yonca.svg?h=3a629ffd1c", "./doga-dunya-ellerimizde.svg?h=4ec01373ab", "./doga-dunya-ve-yunus.svg?h=4785063249", "./doga-gece-yunusu.svg?h=797288cd24", "./doga-hasat-sofrasi.svg?h=cbb46d6abb", "./doga-kuzey-isiklari-kampi.svg?h=8e508f9ce3", "./doga-portakal-dali.svg?h=9a86220441", "./doga-sakayik.svg?h=a0c4720138", "./hayvan-ay-isiginda-geyik.svg?h=6ca2a48e4f", "./hayvan-bahcedeki-kopek.svg?h=de483658be", "./hayvan-banyodaki-fil.svg?h=70f9d25984", "./hayvan-delikten-bakan-kedi.svg?h=d18c061db0", "./hayvan-dinozor-vadisi.svg?h=d641d0d678", "./hayvan-kaplumbaga-ve-harabeler.svg?h=581d34c6db", "./hayvan-kelebekli-kopek.svg?h=ed984c82bf", "./hayvan-savan-golu.svg?h=3e78cf2fb6", "./hayvan-sepetteki-kediler.svg?h=f0419423fa", "./hayvan-sevimli-kamp.svg?h=571faa47d7", "./hayvan-uykucu-ayi.svg?h=b9ccf53a9e", "./mimari-agac-ev.svg?h=7353148505", "./mimari-cam-atolyesi.svg?h=e879a16f86", "./mimari-dondurma-salonu.svg?h=88e4304a17", "./mimari-dondurmaci.svg?h=46bcec1ef1", "./mimari-firin-sokagi.svg?h=3c72fa1420", "./mimari-ramen-dukkani.svg?h=fd9f0de646", "./ozel-anka-kusu.svg?h=501467c640", "./ozel-aydaki-bebek.svg?h=b85ad33382", "./ozel-ayicikli-kiz.svg?h=6a8f95f61e", "./ozel-beyaz-formali-futbolcu.svg?h=c49a6539bf", "./ozel-buharli-tren.svg?h=3e945eac95", "./ozel-buz-ejderhasi.svg?h=a54d4a03b3", "./ozel-dalga-sorfu.svg?h=9ed6696a1f", "./ozel-desenli-klasik-araba.svg?h=7a26621214", "./ozel-gol-macerasi.svg?h=d92602f40c", "./ozel-havuz-basinda.svg?h=653054515a", "./ozel-iskelede-yaz.svg?h=7824ebff29", "./ozel-kalem-kalbi.svg?h=745c5742f0", "./ozel-kalpli-ayna.svg?h=2d13b06205", "./ozel-kamp-atesi.svg?h=d951cb82bd", "./ozel-kupali-futbolcu.svg?h=97aaf14e33", "./ozel-kirmizi-atkili-genc.svg?h=6642769527", "./ozel-mavi-cizgili-futbolcu.svg?h=144e627fe3", "./ozel-pembe-formali-futbolcu.svg?h=d398d943b9", "./ozel-plajda-bir-gun.svg?h=130069067b", "./ozel-portakalli-kek.svg?h=326da489f5", "./ozel-portal-macerasi.svg?h=bd62c2f947", "./ozel-sahil-keyfi.svg?h=1794f2c342", "./ozel-sahilde-spor-araba.svg?h=db3e4c6c01", "./ozel-supurgeli-mac.svg?h=3d16940996", "./ozel-yesil-gozlu-genc.svg?h=552c77a17f", "./ozel-yuz-yuze.svg?h=9833a41080", "./ozel-orgulu-kiz.svg?h=584add0531", "./uzay-roket-firlatma.svg?h=8f14b194cb"];
const LAZY_BYTES = 105455978;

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
