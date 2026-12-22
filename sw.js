// Palet servis çalışanı: uygulamayı cihazda önbelleğe alır (internetsiz çalışma)
// ve yeni sürüm yayınlandığında güncellemeyi kullanıcı onayıyla etkinleştirir.
const VERSION = '1.4.35';
const CACHE = 'palet-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
// Görseller: biri eksik olsa bile güncelleme başarısız olmasın diye tek tek ve hatası yok sayılarak önbelleğe alınır.
// Adresteki ?h= içerik özetidir: dosya değişmediyse önceki sürümden alınır, yeniden indirilmez.
const OPTIONAL = ["./k-doga-denizalti-macerasi.jpg?h=2c3c7404bc", "./k-doga-denizalti-ve-ahtapot.jpg?h=95afed3886", "./k-doga-dort-yaprakli-yonca.jpg?h=cfd1c1358d", "./k-doga-dunya-ellerimizde.jpg?h=abcb9039dd", "./k-doga-dunya-ve-yunus.jpg?h=347d0fa96e", "./k-doga-gece-yunusu.jpg?h=6f4c61a20e", "./k-doga-hasat-sofrasi.jpg?h=88399bb57d", "./k-doga-kapadokya-balonlari.jpg?h=882d62e24b", "./k-doga-kuzey-isiklari-kampi.jpg?h=b2b67106a7", "./k-doga-portakal-dali.jpg?h=68eae69ac3", "./k-doga-sakayik.jpg?h=6fb6dd7012", "./k-hayvan-ay-isiginda-geyik.jpg?h=dc2f7eed7e", "./k-hayvan-bahcedeki-kopek.jpg?h=13e0e923f1", "./k-hayvan-banyodaki-fil.jpg?h=b1edb33980", "./k-hayvan-delikten-bakan-kedi.jpg?h=bb03e7a90c", "./k-hayvan-dinozor-vadisi.jpg?h=2bb99967ab", "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=aa3decf437", "./k-hayvan-kelebekli-kopek.jpg?h=d31d1656a3", "./k-hayvan-kitap-okuyan-tilki.jpg?h=b801e6bc34", "./k-hayvan-kis-baykusu.jpg?h=434c8cfa6e", "./k-hayvan-mantar-ev-ve-kirpi.jpg?h=f3a14fac85", "./k-hayvan-savan-golu.jpg?h=edf923e130", "./k-hayvan-sepetteki-kediler.jpg?h=8a4bed80d1", "./k-hayvan-sevimli-kamp.jpg?h=898f73d65d", "./k-hayvan-uykucu-ayi.jpg?h=0ca9202f3b", "./k-mimari-agac-ev.jpg?h=a20e5fd210", "./k-mimari-cam-atolyesi.jpg?h=d8b76f8332", "./k-mimari-deniz-feneri.jpg?h=b6fa3ae3c0", "./k-mimari-dondurma-salonu.jpg?h=7c6bac44da", "./k-mimari-dondurmaci.jpg?h=80c6aa65a4", "./k-mimari-firin-sokagi.jpg?h=d59fe164bb", "./k-mimari-ramen-dukkani.jpg?h=1fa5df5c6c", "./k-mimari-cicekci-dukkani.jpg?h=b3e8c6fb7c", "./k-ozel-anka-kusu.jpg?h=70b0499da2", "./k-ozel-aydaki-bebek.jpg?h=89ab1c59ad", "./k-ozel-ayicikli-kiz.jpg?h=51919456bb", "./k-ozel-beyaz-formali-futbolcu.jpg?h=82c9954226", "./k-ozel-buharli-tren.jpg?h=cf8eccdff4", "./k-ozel-buz-ejderhasi.jpg?h=634f9aea03", "./k-ozel-dalga-sorfu.jpg?h=fb0202dfa8", "./k-ozel-desenli-klasik-araba.jpg?h=84b1ca4d07", "./k-ozel-gol-macerasi.jpg?h=80ec467387", "./k-ozel-havuz-basinda.jpg?h=0ee24670cf", "./k-ozel-iskelede-yaz.jpg?h=67076ba210", "./k-ozel-kalem-kalbi.jpg?h=44d4069487", "./k-ozel-kalpli-ayna.jpg?h=c14bc7afed", "./k-ozel-kamp-atesi.jpg?h=b1f50291b6", "./k-ozel-kupali-futbolcu.jpg?h=426c6fef53", "./k-ozel-kirmizi-atkili-genc.jpg?h=43c4d3ba9e", "./k-ozel-mavi-cizgili-futbolcu.jpg?h=17373bca9e", "./k-ozel-pembe-formali-futbolcu.jpg?h=253111c4a9", "./k-ozel-plajda-bir-gun.jpg?h=4c35899025", "./k-ozel-portakalli-kek.jpg?h=ef13ed165b", "./k-ozel-portal-macerasi.jpg?h=10938b3a62", "./k-ozel-sahil-keyfi.jpg?h=11a10a4001", "./k-ozel-sahilde-spor-araba.jpg?h=3a4b36978c", "./k-ozel-supurgeli-mac.jpg?h=af3d5c5b9b", "./k-ozel-yesil-gozlu-genc.jpg?h=8ababfdcb7", "./k-ozel-yuz-yuze.jpg?h=c66e74059f", "./k-ozel-orgulu-kiz.jpg?h=f19ea3bf52", "./k-uzay-astronot-kedi.jpg?h=6d43dcc4be", "./k-uzay-roket-firlatma.jpg?h=0ebd729b13", "./o-doga-denizalti-macerasi.webp?h=67b9eaeb03", "./o-doga-denizalti-ve-ahtapot.webp?h=f4cb9ebecd", "./o-doga-dort-yaprakli-yonca.webp?h=fdd9a21a0e", "./o-doga-dunya-ellerimizde.webp?h=81c333b9ad", "./o-doga-dunya-ve-yunus.webp?h=34eb0a3f00", "./o-doga-gece-yunusu.webp?h=1bbad3f425", "./o-doga-hasat-sofrasi.webp?h=fb54e2efc5", "./o-doga-kapadokya-balonlari.webp?h=0531c4ee8c", "./o-doga-kuzey-isiklari-kampi.webp?h=2844060513", "./o-doga-portakal-dali.webp?h=ba4b6ebb6e", "./o-doga-sakayik.webp?h=b533e5dbe2", "./o-hayvan-ay-isiginda-geyik.webp?h=af2683f069", "./o-hayvan-bahcedeki-kopek.webp?h=aa7e12b661", "./o-hayvan-banyodaki-fil.webp?h=7b7135fcae", "./o-hayvan-delikten-bakan-kedi.webp?h=4e038c1239", "./o-hayvan-dinozor-vadisi.webp?h=cbd1a7fcef", "./o-hayvan-kaplumbaga-ve-harabeler.webp?h=51a0de88fe", "./o-hayvan-kelebekli-kopek.webp?h=1ff2af13db", "./o-hayvan-kitap-okuyan-tilki.webp?h=9723787dd4", "./o-hayvan-kis-baykusu.webp?h=db2122449b", "./o-hayvan-mantar-ev-ve-kirpi.webp?h=acf94dce9c", "./o-hayvan-savan-golu.webp?h=314e6e46f0", "./o-hayvan-sepetteki-kediler.webp?h=2e6ebfcacc", "./o-hayvan-sevimli-kamp.webp?h=f0c2c382fd", "./o-hayvan-uykucu-ayi.webp?h=90772457c6", "./o-mimari-agac-ev.webp?h=ea7fd6b99d", "./o-mimari-cam-atolyesi.webp?h=05d9c0478f", "./o-mimari-deniz-feneri.webp?h=7954d8174f", "./o-mimari-dondurma-salonu.webp?h=df30a89609", "./o-mimari-dondurmaci.webp?h=fe2c19c560", "./o-mimari-firin-sokagi.webp?h=94d5b2caf6", "./o-mimari-ramen-dukkani.webp?h=940a48abb5", "./o-mimari-cicekci-dukkani.webp?h=3f322c8385", "./o-ozel-anka-kusu.webp?h=e8e6750102", "./o-ozel-aydaki-bebek.webp?h=44356a6ee3", "./o-ozel-ayicikli-kiz.webp?h=b5a3c444b3", "./o-ozel-beyaz-formali-futbolcu.webp?h=50054c0960", "./o-ozel-buharli-tren.webp?h=752d14605b", "./o-ozel-buz-ejderhasi.webp?h=3b10412577", "./o-ozel-dalga-sorfu.webp?h=7f21529590", "./o-ozel-desenli-klasik-araba.webp?h=08475bcb77", "./o-ozel-gol-macerasi.webp?h=32e382d434", "./o-ozel-havuz-basinda.webp?h=fce811c7eb", "./o-ozel-iskelede-yaz.webp?h=04b918128b", "./o-ozel-kalem-kalbi.webp?h=912df4421a", "./o-ozel-kalpli-ayna.webp?h=1264f37a64", "./o-ozel-kamp-atesi.webp?h=b9b9fbdebd", "./o-ozel-kupali-futbolcu.webp?h=9ce10b2a86", "./o-ozel-kirmizi-atkili-genc.webp?h=1bf3667cdb", "./o-ozel-mavi-cizgili-futbolcu.webp?h=3758d323cd", "./o-ozel-pembe-formali-futbolcu.webp?h=b034edd1c2", "./o-ozel-plajda-bir-gun.webp?h=1907e26938", "./o-ozel-portakalli-kek.webp?h=60fbd9b8d4", "./o-ozel-portal-macerasi.webp?h=6d934b342b", "./o-ozel-sahil-keyfi.webp?h=b607fc86d0", "./o-ozel-sahilde-spor-araba.webp?h=7e2a0c40ce", "./o-ozel-supurgeli-mac.webp?h=cd7c2c0865", "./o-ozel-yesil-gozlu-genc.webp?h=c6f99fbdcc", "./o-ozel-yuz-yuze.webp?h=bc002b9bbf", "./o-ozel-orgulu-kiz.webp?h=f65ca88a48", "./o-uzay-astronot-kedi.webp?h=680d3bd383", "./o-uzay-roket-firlatma.webp?h=d5c8b97293"];
const SIZES = {"./": 262750, "./index.html": 262750, "./manifest.webmanifest": 648, "./icon-180.png": 2843, "./icon-192.png": 2967, "./icon-512.png": 9232, "./k-doga-denizalti-macerasi.jpg?h=2c3c7404bc": 43881, "./k-doga-denizalti-ve-ahtapot.jpg?h=95afed3886": 51548, "./k-doga-dort-yaprakli-yonca.jpg?h=cfd1c1358d": 34398, "./k-doga-dunya-ellerimizde.jpg?h=abcb9039dd": 27864, "./k-doga-dunya-ve-yunus.jpg?h=347d0fa96e": 43458, "./k-doga-gece-yunusu.jpg?h=6f4c61a20e": 43220, "./k-doga-hasat-sofrasi.jpg?h=88399bb57d": 37750, "./k-doga-kapadokya-balonlari.jpg?h=882d62e24b": 47108, "./k-doga-kuzey-isiklari-kampi.jpg?h=b2b67106a7": 39246, "./k-doga-portakal-dali.jpg?h=68eae69ac3": 35833, "./k-doga-sakayik.jpg?h=6fb6dd7012": 38550, "./k-hayvan-ay-isiginda-geyik.jpg?h=dc2f7eed7e": 45205, "./k-hayvan-bahcedeki-kopek.jpg?h=13e0e923f1": 41851, "./k-hayvan-banyodaki-fil.jpg?h=b1edb33980": 35572, "./k-hayvan-delikten-bakan-kedi.jpg?h=bb03e7a90c": 23006, "./k-hayvan-dinozor-vadisi.jpg?h=2bb99967ab": 44609, "./k-hayvan-kaplumbaga-ve-harabeler.jpg?h=aa3decf437": 50938, "./k-hayvan-kelebekli-kopek.jpg?h=d31d1656a3": 56836, "./k-hayvan-kitap-okuyan-tilki.jpg?h=b801e6bc34": 51863, "./k-hayvan-kis-baykusu.jpg?h=434c8cfa6e": 57744, "./k-hayvan-mantar-ev-ve-kirpi.jpg?h=f3a14fac85": 51136, "./k-hayvan-savan-golu.jpg?h=edf923e130": 38698, "./k-hayvan-sepetteki-kediler.jpg?h=8a4bed80d1": 39088, "./k-hayvan-sevimli-kamp.jpg?h=898f73d65d": 45158, "./k-hayvan-uykucu-ayi.jpg?h=0ca9202f3b": 38343, "./k-mimari-agac-ev.jpg?h=a20e5fd210": 42092, "./k-mimari-cam-atolyesi.jpg?h=d8b76f8332": 48516, "./k-mimari-deniz-feneri.jpg?h=b6fa3ae3c0": 48159, "./k-mimari-dondurma-salonu.jpg?h=7c6bac44da": 48071, "./k-mimari-dondurmaci.jpg?h=80c6aa65a4": 43512, "./k-mimari-firin-sokagi.jpg?h=d59fe164bb": 45060, "./k-mimari-ramen-dukkani.jpg?h=1fa5df5c6c": 49181, "./k-mimari-cicekci-dukkani.jpg?h=b3e8c6fb7c": 56532, "./k-ozel-anka-kusu.jpg?h=70b0499da2": 44310, "./k-ozel-aydaki-bebek.jpg?h=89ab1c59ad": 42854, "./k-ozel-ayicikli-kiz.jpg?h=51919456bb": 45258, "./k-ozel-beyaz-formali-futbolcu.jpg?h=82c9954226": 37118, "./k-ozel-buharli-tren.jpg?h=cf8eccdff4": 28493, "./k-ozel-buz-ejderhasi.jpg?h=634f9aea03": 45193, "./k-ozel-dalga-sorfu.jpg?h=fb0202dfa8": 42200, "./k-ozel-desenli-klasik-araba.jpg?h=84b1ca4d07": 38889, "./k-ozel-gol-macerasi.jpg?h=80ec467387": 57733, "./k-ozel-havuz-basinda.jpg?h=0ee24670cf": 33048, "./k-ozel-iskelede-yaz.jpg?h=67076ba210": 29665, "./k-ozel-kalem-kalbi.jpg?h=44d4069487": 81407, "./k-ozel-kalpli-ayna.jpg?h=c14bc7afed": 42450, "./k-ozel-kamp-atesi.jpg?h=b1f50291b6": 56729, "./k-ozel-kupali-futbolcu.jpg?h=426c6fef53": 36602, "./k-ozel-kirmizi-atkili-genc.jpg?h=43c4d3ba9e": 25937, "./k-ozel-mavi-cizgili-futbolcu.jpg?h=17373bca9e": 33677, "./k-ozel-pembe-formali-futbolcu.jpg?h=253111c4a9": 33704, "./k-ozel-plajda-bir-gun.jpg?h=4c35899025": 24741, "./k-ozel-portakalli-kek.jpg?h=ef13ed165b": 31650, "./k-ozel-portal-macerasi.jpg?h=10938b3a62": 53344, "./k-ozel-sahil-keyfi.jpg?h=11a10a4001": 51072, "./k-ozel-sahilde-spor-araba.jpg?h=3a4b36978c": 42137, "./k-ozel-supurgeli-mac.jpg?h=af3d5c5b9b": 34291, "./k-ozel-yesil-gozlu-genc.jpg?h=8ababfdcb7": 32155, "./k-ozel-yuz-yuze.jpg?h=c66e74059f": 27573, "./k-ozel-orgulu-kiz.jpg?h=f19ea3bf52": 32585, "./k-uzay-astronot-kedi.jpg?h=6d43dcc4be": 34434, "./k-uzay-roket-firlatma.jpg?h=0ebd729b13": 32293, "./o-doga-denizalti-macerasi.webp?h=67b9eaeb03": 104740, "./o-doga-denizalti-ve-ahtapot.webp?h=f4cb9ebecd": 128964, "./o-doga-dort-yaprakli-yonca.webp?h=fdd9a21a0e": 61814, "./o-doga-dunya-ellerimizde.webp?h=81c333b9ad": 45706, "./o-doga-dunya-ve-yunus.webp?h=34eb0a3f00": 75428, "./o-doga-gece-yunusu.webp?h=1bbad3f425": 73982, "./o-doga-hasat-sofrasi.webp?h=fb54e2efc5": 73738, "./o-doga-kapadokya-balonlari.webp?h=0531c4ee8c": 89604, "./o-doga-kuzey-isiklari-kampi.webp?h=2844060513": 99420, "./o-doga-portakal-dali.webp?h=ba4b6ebb6e": 64824, "./o-doga-sakayik.webp?h=b533e5dbe2": 75556, "./o-hayvan-ay-isiginda-geyik.webp?h=af2683f069": 127390, "./o-hayvan-bahcedeki-kopek.webp?h=aa7e12b661": 92462, "./o-hayvan-banyodaki-fil.webp?h=7b7135fcae": 65040, "./o-hayvan-delikten-bakan-kedi.webp?h=4e038c1239": 42422, "./o-hayvan-dinozor-vadisi.webp?h=cbd1a7fcef": 131910, "./o-hayvan-kaplumbaga-ve-harabeler.webp?h=51a0de88fe": 139290, "./o-hayvan-kelebekli-kopek.webp?h=1ff2af13db": 96970, "./o-hayvan-kitap-okuyan-tilki.webp?h=9723787dd4": 111552, "./o-hayvan-kis-baykusu.webp?h=db2122449b": 146094, "./o-hayvan-mantar-ev-ve-kirpi.webp?h=acf94dce9c": 118934, "./o-hayvan-savan-golu.webp?h=314e6e46f0": 84924, "./o-hayvan-sepetteki-kediler.webp?h=2e6ebfcacc": 85128, "./o-hayvan-sevimli-kamp.webp?h=f0c2c382fd": 84400, "./o-hayvan-uykucu-ayi.webp?h=90772457c6": 66540, "./o-mimari-agac-ev.webp?h=ea7fd6b99d": 132330, "./o-mimari-cam-atolyesi.webp?h=05d9c0478f": 145974, "./o-mimari-deniz-feneri.webp?h=7954d8174f": 101082, "./o-mimari-dondurma-salonu.webp?h=df30a89609": 121044, "./o-mimari-dondurmaci.webp?h=fe2c19c560": 115690, "./o-mimari-firin-sokagi.webp?h=94d5b2caf6": 138898, "./o-mimari-ramen-dukkani.webp?h=940a48abb5": 149262, "./o-mimari-cicekci-dukkani.webp?h=3f322c8385": 159666, "./o-ozel-anka-kusu.webp?h=e8e6750102": 99614, "./o-ozel-aydaki-bebek.webp?h=44356a6ee3": 79744, "./o-ozel-ayicikli-kiz.webp?h=b5a3c444b3": 85332, "./o-ozel-beyaz-formali-futbolcu.webp?h=50054c0960": 70812, "./o-ozel-buharli-tren.webp?h=752d14605b": 70302, "./o-ozel-buz-ejderhasi.webp?h=3b10412577": 101218, "./o-ozel-dalga-sorfu.webp?h=7f21529590": 77260, "./o-ozel-desenli-klasik-araba.webp?h=08475bcb77": 105284, "./o-ozel-gol-macerasi.webp?h=32e382d434": 110066, "./o-ozel-havuz-basinda.webp?h=fce811c7eb": 61608, "./o-ozel-iskelede-yaz.webp?h=04b918128b": 56056, "./o-ozel-kalem-kalbi.webp?h=912df4421a": 176516, "./o-ozel-kalpli-ayna.webp?h=1264f37a64": 90186, "./o-ozel-kamp-atesi.webp?h=b9b9fbdebd": 117200, "./o-ozel-kupali-futbolcu.webp?h=9ce10b2a86": 83108, "./o-ozel-kirmizi-atkili-genc.webp?h=1bf3667cdb": 50118, "./o-ozel-mavi-cizgili-futbolcu.webp?h=3758d323cd": 64586, "./o-ozel-pembe-formali-futbolcu.webp?h=b034edd1c2": 65586, "./o-ozel-plajda-bir-gun.webp?h=1907e26938": 40114, "./o-ozel-portakalli-kek.webp?h=60fbd9b8d4": 48200, "./o-ozel-portal-macerasi.webp?h=6d934b342b": 92356, "./o-ozel-sahil-keyfi.webp?h=b607fc86d0": 88448, "./o-ozel-sahilde-spor-araba.webp?h=7e2a0c40ce": 114168, "./o-ozel-supurgeli-mac.webp?h=cd7c2c0865": 63354, "./o-ozel-yesil-gozlu-genc.webp?h=c6f99fbdcc": 61052, "./o-ozel-yuz-yuze.webp?h=bc002b9bbf": 52228, "./o-ozel-orgulu-kiz.webp?h=f65ca88a48": 55738, "./o-uzay-astronot-kedi.webp?h=680d3bd383": 60212, "./o-uzay-roket-firlatma.webp?h=d5c8b97293": 68180}; // dosya → bayt (ilerleme yüzdesi için)
// Büyük resim şablonları: güncellemede indirilmez, ilk açılışta iner ve saklanır (değişmemişse eski sürümden kopyalanır).
const LAZY = ["./doga-denizalti-macerasi.svg?h=e3ca1487d0", "./doga-denizalti-ve-ahtapot.svg?h=58f47fb671", "./doga-dort-yaprakli-yonca.svg?h=21d2037af3", "./doga-dunya-ellerimizde.svg?h=3b4d88a277", "./doga-dunya-ve-yunus.svg?h=237d9c725b", "./doga-gece-yunusu.svg?h=bb7a282552", "./doga-hasat-sofrasi.svg?h=bacac51cc1", "./doga-kapadokya-balonlari.svg?h=d4bc071e10", "./doga-kuzey-isiklari-kampi.svg?h=252d6cc7a2", "./doga-portakal-dali.svg?h=c53050dc08", "./doga-sakayik.svg?h=cde5f34605", "./hayvan-ay-isiginda-geyik.svg?h=89c72b52c6", "./hayvan-bahcedeki-kopek.svg?h=d640b0d11b", "./hayvan-banyodaki-fil.svg?h=20001eb4fc", "./hayvan-delikten-bakan-kedi.svg?h=ded30e9f3e", "./hayvan-dinozor-vadisi.svg?h=f1aa23de8c", "./hayvan-kaplumbaga-ve-harabeler.svg?h=ed938ac9fa", "./hayvan-kelebekli-kopek.svg?h=3867f2c4a4", "./hayvan-kitap-okuyan-tilki.svg?h=644b5e0143", "./hayvan-kis-baykusu.svg?h=8fc7ee9dba", "./hayvan-mantar-ev-ve-kirpi.svg?h=30fb4f9efa", "./hayvan-savan-golu.svg?h=2c4865877a", "./hayvan-sepetteki-kediler.svg?h=617c49c33e", "./hayvan-sevimli-kamp.svg?h=c5217423c1", "./hayvan-uykucu-ayi.svg?h=53455f1d73", "./mimari-agac-ev.svg?h=81c2566c7e", "./mimari-cam-atolyesi.svg?h=4e4986f25c", "./mimari-deniz-feneri.svg?h=385f931191", "./mimari-dondurma-salonu.svg?h=6fde66d80b", "./mimari-dondurmaci.svg?h=6895d802d6", "./mimari-firin-sokagi.svg?h=738f1be3e0", "./mimari-ramen-dukkani.svg?h=c46b397d16", "./mimari-cicekci-dukkani.svg?h=b8bbb42780", "./ozel-anka-kusu.svg?h=b5b854f59a", "./ozel-aydaki-bebek.svg?h=38a29bf8bb", "./ozel-ayicikli-kiz.svg?h=1ada15f4c3", "./ozel-beyaz-formali-futbolcu.svg?h=6e9991591f", "./ozel-buharli-tren.svg?h=97e22d2421", "./ozel-buz-ejderhasi.svg?h=b5766cd001", "./ozel-dalga-sorfu.svg?h=1217a42a0d", "./ozel-desenli-klasik-araba.svg?h=95ee148bdc", "./ozel-gol-macerasi.svg?h=1b3bbdf9cc", "./ozel-havuz-basinda.svg?h=691fbb5baf", "./ozel-iskelede-yaz.svg?h=6b9994eabe", "./ozel-kalem-kalbi.svg?h=19a54d668d", "./ozel-kalpli-ayna.svg?h=cdffe74296", "./ozel-kamp-atesi.svg?h=2d742776f6", "./ozel-kupali-futbolcu.svg?h=15ba564428", "./ozel-kirmizi-atkili-genc.svg?h=7b12b7afb9", "./ozel-mavi-cizgili-futbolcu.svg?h=fd88b22a6d", "./ozel-pembe-formali-futbolcu.svg?h=8b636bf7d7", "./ozel-plajda-bir-gun.svg?h=5ae938502f", "./ozel-portakalli-kek.svg?h=a2a3e6e77c", "./ozel-portal-macerasi.svg?h=6c6edf7fe0", "./ozel-sahil-keyfi.svg?h=df2c87cbdd", "./ozel-sahilde-spor-araba.svg?h=212ec7c99a", "./ozel-supurgeli-mac.svg?h=12d0398efc", "./ozel-yesil-gozlu-genc.svg?h=6f096cd7b6", "./ozel-yuz-yuze.svg?h=978f92b4fd", "./ozel-orgulu-kiz.svg?h=781794d268", "./uzay-astronot-kedi.svg?h=7753d9ed3a", "./uzay-roket-firlatma.svg?h=f6869ca374"];
const LAZY_BYTES = 120692469;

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
