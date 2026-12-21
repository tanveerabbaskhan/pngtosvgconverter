// Türkçe rehber sayfaları; kelimesi kelimesine çeviri değil, Türkçe arama niyetine göre uyarlanmıştır.
module.exports = {
  convert: {
    title: 'PNG, SVG’ye Nasıl Çevrilir? Temiz Sonuç İçin Ayarlar',
    desc: 'Adım adım PNG’yi SVG’ye çevirin: logo, simge, çizgi çalışması ve çizimler için doğru hazır ayar, renk sayısı, yumuşatma ve kaçınılacak hatalar.',
    h1: 'PNG’yi dağınık bir iz bırakmadan SVG’ye çevirmek',
    lead: 'PNG piksellerden, SVG ise şekillerden oluşur. Birinden diğerine geçmek, piksellerin yollar hâlinde izlenmesidir; sonuçta temiz bir logo mu yoksa binlerce eğri leke mi çıkacağını ayarlar belirler. Bu rehber seçimleri sırasıyla anlatıyor.',
    crumb: 'PNG, SVG’ye nasıl çevrilir',
    cta: { label: 'Ücretsiz PNG’den SVG’ye dönüştürücüyü aç', path: '/' },
    sections: [
      { h: 'Başlamadan önce: PNG’niz izlenmeye uygun mu?', p: [
        'Düz grafikler iyi izlenir: logolar, simgeler, hazır çizimler, imzalar ve birkaç düz renkten oluşan şemalar. Fotoğraflar ve yumuşak geçişler kötü izlenir, çünkü vektör dosyası yalnızca düz renk bölgeleri saklar; gökyüzü geçişi görünür bantlara dönüşür. Görüntü fotoğraf olarak kalacaksa PNG’yi olduğu gibi bırakın.',
        'Elinizdeki en büyük sürümle başlayın. 2000 px genişliğinde bir logo izleyiciye temiz kenarlar verir; aynı logo 200 px olursa eğrilerin nereden geçtiğini tahmin etmek zorunda kalır ve bu tahmin tümsekler olarak görünür. Çizimin çevresinde beyaz bir kutu varsa saydam sürümü arayın; yoksa arka plan da şekil olarak izlenir.',
      ] },
      { h: 'Beş adım', list: [
        'PNG’yi dönüştürücüye sürükleyin ya da Ctrl+V ile yapıştırın. Hiçbir şey yüklenmez; izleme tarayıcınızda çalışır.',
        'Çizime uyan hazır ayarı seçin: düz işaretler için Logo, çizgi film tarzı görseller için İllüstrasyon, eskiz ve imzalar için Çizgi çalışması, posterleştirilmiş fotoğraflar için Fotoğraf.',
        'Renk sayısını, görüntüde gerçekten bulunan düz renk sayısına ayarlayın. İki renkli bir logoyu 24 renkle izlemek gürültü katmanları ekler; bir çizimi 4 renkle izlemek gölgelerini siler.',
        'Köşeler doğru görünene kadar yumuşatmayı ayarlayın: düşük değer köşeleri keskin tutar, yüksek değer piksel basamaklarını yuvarlar. Kaydırıcıları tek tek oynatıp canlı önizlemeyi izleyin.',
        'Sürükleme tutamacıyla %200–400 yakınlaştırmada karşılaştırın, düğüm sayısına ve dosya boyutuna bakın, sonra SVG’yi indirin ya da kodunu kopyalayın.',
      ] },
      { h: 'Görüntü türüne göre ayarlar', p: [
        'Bu başlangıç değerleri dönüştürücünün hazır ayarlarından geliyor. Bunları ilk tahmin sayın, sonra önizlemeye bakarak ince ayar yapın: doğru sayı, kenarların titremeyi bıraktığı ve küçük ayrıntıların hâlâ yaşadığı sayıdır.',
      ], table: { cap: 'PNG türüne göre önerilen başlangıç ayarları', cols: ['PNG türü', 'Hazır ayar', 'Renkler', 'Ayrıntı', 'Yumuşatma', 'Benek silme'], rows: [
        ['Logo', 'Logo', '4–8', '%70', '%25–30', '12 px²'],
        ['Simge', 'Logo', '3–6', '%70', '%20', '12 px²'],
        ['Düz illüstrasyon', 'İllüstrasyon', '12–20', '%75', '%45', '8 px²'],
        ['Çizgi çalışması / eskiz', 'Çizgi çalışması (Mono)', '2 (mürekkep)', '%85', '%35', '4 px²'],
        ['İmza', 'Mono, eşik 160', '2 (mürekkep)', '%85', '%55', '3 px²'],
        ['Taranmış belge', 'Mono + Gürültü azaltma 1.5', '2 (mürekkep)', '%85', '%40', '40 px²'],
        ['Fotoğraf', 'Fotoğraf', '32–48', '%55', '%60', '24 px²'],
      ] } },
      { h: 'İzlemeyi mahveden dört hata', list: [
        'Çok fazla renk. Yumuşatılmış kenarlarda ara tonlar bulunur; 64 renk isterseniz bunlar her şeklin çevresinde hale katmanlarına dönüşür. Sayıyı gerçek palete uydurun.',
        'Her şeyi yumuşatmak. Yüksek yumuşatma, keskin logo köşelerini ve ince harf çizgilerini eritir. Logolar genellikle %80 değil, %20–30 ister.',
        'Benekleri görmezden gelmek. Toz, sıkıştırma gürültüsü ve kâğıt dokusu yüzlerce minik yola dönüşür; dosya şişer, kesim makineleri takılır. Benek silmeyi çöp kaybolana kadar artırın, sonra durun; daha ileri giderseniz noktalar ve harflerin noktaları da kaybolur.',
        'Küçücük kaynağı izlemek. 64 px’lik bir site simgesini büyütmek olmayan ayrıntıyı icat edemez. Yumuşak bir sonuç bekleyin ya da işareti önce daha büyük boyda yeniden çizin.',
      ] },
      { h: 'İndirmeden önce sonucu denetleyin', p: [
        'Yakınlaştırıp üç yere bakın: köşeler (özgününde keskinse keskin olmalı), eğriler (pürüzsüz olmalı, köşeli değil) ve delikler; O, A, e gibi harflerin içi dolu değil boş olmalı. Sonra sayılara göz atın: birkaç yüz düğümle yetinecek bir logo binlerce düğüm gösteriyorsa aşırı izlenmiştir; ayrıntıyı ya da renk sayısını düşürüp yeniden izleyin.',
        'Son olarak indirdiğiniz SVG’yi gerçekten kullanacağınız araçta bir kez açın: Figma, Illustrator, Inkscape, Cricut Design Space ya da web siteniz. Yanlış boyut ya da gizli arka plan dikdörtgeni önizlemede değil, orada ortaya çıkar.',
      ] },
      { h: 'Ne zaman çevirmemeli?', p: [
        'Fotoğrafları, küçük yazılı ekran görüntülerini ve geçişlerin asıl konu olduğu görüntüleri PNG bırakın. Grafik düzse ve büyütmeniz, keskinleştirmeniz, renge göre düzenlemeniz ya da makinede kesmeniz gerekiyorsa çevirin. Projenizin hangi biçime ihtiyacı olduğundan emin değilseniz aşağıdaki PNG ile SVG karşılaştırması kararı adım adım ele alıyor.',
      ] },
    ],
    faq: [
      ['PNG’yi SVG’ye çevirmek kaliteyi artırır mı?', 'Hiç olmayan ayrıntıyı eklemez ama pikselleşmeyi kaldırır: izlenen şekiller bulanıklaşmadan her boyuta ölçeklenir. Temiz ve büyük bir PNG temiz bir SVG verir; küçük ve bulanık bir PNG pürüzsüz ama sadeleştirilmiş bir sonuç verir.'],
      ['SVG’m neden PNG’den büyük oldu?', 'Fotoğraflar ve geçişler çok sayıda şekil ister; bu, iyi sıkıştırılmış bir PNG’yi aşabilir. Renkleri azaltın, ayrıntıyı düşürün, benek silmeyi artırın ya da bu görüntünün PNG kalması gerektiğini kabul edin.'],
      ['PNG’deki yazı düzenlenebilir kalır mı?', 'Hayır. Harfler ana hat olarak izlenir; kusursuz ölçeklenir ama canlı yazı değildir. Sonradan düzenlemeniz gereken yazıyı tasarım aracınızda yeniden yazın.'],
      ['Saydam arka planlı PNG çevrilebilir mi?', 'Evet. Saydam pikseller asla şekle dönüşmez, böylece SVG saydam arka planını korur. Beyaz arka plan için dönüştürücüde arka plan kaldırmayı açın.'],
      ['Ücretsiz mi, dosyam yükleniyor mu?', 'Dönüştürücü ücretsizdir, kayıt ve filigran yoktur; PNG tamamen tarayıcınızda izlenir, dosya hiçbir sunucuya ulaşmaz.'],
    ],
    related: [
      ['PNG mi SVG mi: hangi biçime ihtiyacınız var?', '/compare/png-vs-svg/'],
      ['Logo için SVG dönüştürücü', '/logo-to-svg-converter/'],
      ['Saydam görüntü için SVG dönüştürücü', '/transparent-image-to-svg-converter/'],
      ['SVG düğümleri nasıl azaltılır', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG mi SVG mi? Hangisini Kullanmalısınız? (Örneklerle)',
    desc: 'PNG ve SVG dürüstçe karşılaştırıldı: ölçekleme, dosya boyutu, saydamlık, düzenleme ve baskı. Her biçimin ne zaman kazandığı ve çevirmenin değeri.',
    h1: 'PNG mi SVG mi: gerçekte hangisini kullanmalısınız?',
    lead: 'Hiçbir biçim tek başına “daha iyi” değildir. PNG pikselleri saklar ve fotoğraflarda rakipsizdir; SVG şekilleri saklar ve logolarda, simgelerde, ölçeklenmesi gereken her şeyde rakipsizdir. Doğru seçim, görüntünün ne olduğuna ve nerede yaşayacağına bağlıdır.',
    crumb: 'PNG mi SVG mi',
    cta: { label: 'Bir PNG’yi ücretsiz SVG’ye çevir', path: '/' },
    sections: [
      { h: 'Tek cümlelik fark', p: [
        'PNG, sabit boyutlu renkli pikseller ızgarasıdır: büyütürseniz pikseller bulanıklığa gerilir. SVG ise matematiksel şekillerin listesidir; çizgiler, eğriler ve dolgular, tarayıcı ya da yazıcı tarafından istediğiniz boyutta yeniden çizilir. Bu yüzden aynı dosya 16 px’de de reklam panosu boyutunda da keskindir.',
      ] },
      { h: 'Yan yana', table: { cap: 'Gerçek projeleri belirleyen konularda PNG ve SVG', cols: ['Özellik', 'PNG (raster)', 'SVG (vektör)'], rows: [
        ['Ölçekleme', 'Büyütüldüğünde bulanıklaşır ya da pikselleşir', 'Kayıpsız her boyuta ölçeklenir'],
        ['Dosya boyutu', 'Piksel sayısı ve ayrıntıyla büyür', 'Şekil karmaşıklığıyla büyür; düz grafikte minicik'],
        ['Fotoğraflar', 'Harika: milyonlarca renk, yumuşak geçişler', 'Zayıf: geçişler düz bantlara dönüşür'],
        ['Logolar ve simgeler', 'Her boyut için yeni dışa aktarma gerekir', 'Her boyuta tek dosya, çoğu zaman birkaç KB'],
        ['Saydamlık', 'Evet, alfa kanalı', 'Evet, boş alan zaten saydamdır'],
        ['Düzenleme', 'Raster düzenleyicide pikseller', 'Figma, Illustrator, Inkscape içinde şekiller ve renkler'],
        ['CSS ile biçimlendirme', 'Mümkün değil', 'SVG sayfaya gömülüyse mümkün'],
        ['Animasyon', 'Yalnızca APNG ya da kare dizisi olarak', 'Şekiller CSS ya da JavaScript ile canlandırılabilir'],
        ['Kesim makineleri', 'Bıçağın izleyeceği yol yok', 'Kapalı yollar, Cricut ve lazerlerin kestiği şeyin ta kendisi'],
        ['Baskı ve tabela', 'Yüksek çözünürlüklü özgün gerekir', 'Her baskı boyutunda çözünürlükten bağımsız'],
      ] } },
      { h: 'PNG ne zaman kazanır?', list: [
        'Geçişleri, gölgeleri ve dokusu olan fotoğraflar ve fotoğraf benzeri görseller.',
        'Piksel piksel doğru kalması gereken küçük yazılı ekran görüntüleri ve görüntüler.',
        'SVG’nin kabul edilmediği her yer: birçok sosyal platform, e-posta istemcisi ve eski yazılım hâlâ PNG ya da JPG istiyor.',
        'SVG izlemesinin, geldiği PNG’den daha büyük olacağı karmaşık görüntüler.',
      ] },
      { h: 'SVG ne zaman kazanır?', list: [
        'Logolar, simgeler, illüstrasyonlar ve şemalar; birkaç boyutta görünen her düz grafik.',
        'Web siteleri: tek küçük dosya, retina ekranlarda keskin, CSS ile yeniden renklendirilebilir.',
        'Aynı görselin birçok boyutta üretildiği baskı, tabela, ürün ve nakış.',
        'Kesim ve gravür: Cricut, Silhouette, lazer ve vinil makineleri vektör yollarına ihtiyaç duyar.',
      ] },
      { h: 'Dosya boyutu efsanesi', p: [
        '“SVG her zaman daha küçüktür” yalnızca düz grafikler için doğrudur. Basit bir logo SVG olarak 3 KB, büyük PNG olarak 80 KB olabilir. Ama bir fotoğrafı izleyin; SVG megabaytlarca minik yola ulaşabilirken PNG birkaç yüz kilobayt kalır. Belirleyici olan karmaşıklıktır: şekiller ucuzdur, pikseller ucuzdur; görüntünüzde hangisi azsa o kazanır.',
      ] },
      { h: 'Hızlı karar', list: [
        'Fotoğraf mı ya da geçişlerle dolu mu? PNG (ya da JPG/WebP) bırakın.',
        'Birden çok boyutta kullanılan düz grafik mi? SVG kullanın.',
        'Bir makinenin kesmesi ya da gravür yapması mı gerekiyor? Tartışmasız SVG.',
        'Düz grafiğin yalnızca PNG’si mi var? Çevirin; izleme şekilleri yeniden kurar, aşağıdaki rehber temiz tutan ayarları gösterir.',
      ] },
    ],
    faq: [
      ['SVG, PNG’den daha mı kaliteli?', 'Düz grafikte uygulamada evet: asla pikselleşmez. Fotoğraflarda PNG, SVG izlemesinin bantlara düzleştireceği ayrıntıyı korur. Kalite yalnızca biçime değil, görüntüye bağlıdır.'],
      ['PNG’yi gerçek bir SVG’ye dönüştürebilir miyim?', 'Evet, izleyerek: dönüştürücü her renk bölgesini bulur ve vektör yolları olarak yeniden çizer. .png dosyasının adını .svg yapmak işe yaramaz; pikseller hâlâ içindedir.'],
      ['Hangisi daha küçük, PNG mi SVG mi?', 'Düz logolar ve simgeler genellikle SVG olarak çok daha küçüktür. Fotoğraflar ve ayrıntılı illüstrasyonlar genellikle PNG olarak daha küçüktür. Karar vermeden iki dosya boyutunu da denetleyin.'],
      ['Tarayıcılar ve telefonlar SVG’yi destekliyor mu?', 'Her modern tarayıcı SVG gösterir; web simgeleri ve logoları için standarttır. Bazı sosyal platformlar ve e-posta istemcileri hâlâ reddediyor; onlar için PNG dışa aktarın.'],
      ['Logom PNG mi olmalı SVG mi?', 'Ana dosyayı SVG tutun, böylece site simgesinden tabelaya kadar ölçeklensin; belirli platformların istediği boyutlarda PNG kopyaları dışa aktarın.'],
    ],
    related: [
      ['PNG, SVG’ye nasıl çevrilir', '/guides/how-to-convert-png-to-svg/'],
      ['Rasterden vektöre dönüştürücü', '/raster-to-vector-converter/'],
      ['SVG’den PNG’ye dönüştürücü', '/svg-to-png-converter/'],
      ['SVG düğümleri nasıl azaltılır', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Şekli Bozmadan SVG Düğümleri Nasıl Azaltılır?',
    desc: 'Fazla düğüm SVG’leri yavaş, kocaman ve kesilemez yapar. Yeniden izleme ve sadeleştirmeyle düğüm azaltmanın beş yolu, artı son denetim adımı.',
    h1: 'Şekli bozmadan SVG düğümleri nasıl azaltılır?',
    lead: 'Yoldaki her nokta bir düğümdür. Temiz bir logoya birkaç yüz yeter; özensiz bir izleme on binlerce üretebilir. Dosya yavaş işlenir, düzenlemesi acı verir ve kesim yazılımı tarafından reddedilir. Sayıyı güvenle düşürmenin yolu burada.',
    crumb: 'SVG düğümleri nasıl azaltılır',
    cta: { label: 'SVG eniyileyiciyi aç', path: '/svg-optimizer/' },
    sections: [
      { h: 'Düğüm sayısı neden önemli?', p: [
        'Düğümler, yolun kurulduğu tutunma noktalarıdır. Tarayıcılar her işlemede hepsini hesaplamak zorundadır, düzenleyiciler onları seçerken yavaşlar ve Cricut Design Space yaklaşık 5.000’den fazla yolu olan SVG’leri reddeder. Dosya boyutu da aynı eğriyi izler: her düğüm dosyada sayılardır, düğümleri yarıya indirmek yol verisini de kabaca yarıya indirir.',
        'Amaç olabilecek en küçük sayı değildir. Çok fazla kaldırırsanız eğriler köşeli olur, köşeler yuvarlanır ve ince ayrıntılar çöker. Amaç, görselin kullanılacağı boyutta hâlâ aynı görünen en az düğümdür.',
      ] },
      { h: 'Önce düğümlerin nerede olduğunu bulun', p: [
        'Dosyayı bir SVG görüntüleyicide ya da düzenleyicide açıp toplamlara bakın: yollar, düğümler ve dosya boyutu. 20.000 düğümlü tek yol aşırı ayrıntılı izlemeyi gösterir. Yüzlerce minik yol benek gürültüsünü gösterir. Her yerde uzun ondalık sayılar aşırı duyarlığı gösterir. Her nedenin düzeltmesi farklıdır; eniyilemeden önce tanı koyun.',
      ] },
      { h: 'Düğüm azaltmanın beş yolu, sırasıyla', list: [
        'Daha az renk ve daha düşük ayrıntıyla yeniden izleyin. İzlenmiş grafik için en büyük kaldıraç budur: her renk katmanı ve her ayrıntı adımı yol ekler. 32 yerine 8 renkle izlenen bir logo, görünür değişiklik olmadan düğümlerinin çoğunu yitirir.',
        'İzlerken benek silmeyi ve yumuşatmayı artırın. Toz ve kenar yumuşatma saçakları minik yollara dönüşür; bunları izleme anında kaldırmak sonradan silmekten daha temizdir.',
        'Var olan yolları sadeleştirin. Yol sadeleştirme (Inkscape, Illustrator ya da bir eniyileyicide) eğriyi zar zor değiştiren düğümleri kaldırır. Kopya üzerinde çalışıp %200 yakınlaştırmada karşılaştırın.',
        'Sayı duyarlığını yuvarlayın. 123.456789 gibi koordinatların görünür anlamı yoktur; iki ondalık basamak ekran ve çoğu baskı için yeterlidir. Bu, tek düğüm kaldırmadan dosyayı küçültür.',
        'Kimsenin görmediğini silin: gizli katmanlar, boş gruplar, düzenleyici üst verileri ve başkalarınca tamamen örtülmüş şekiller. Aynı dolguyu paylaşan yolları birleştirmek de yükü azaltır.',
      ] },
      { h: 'Eniyileyici, sıkıştırıcı ya da küçültücü?', table: { cap: 'Hangi temizlik aracı SVG’nize ne yapar?', cols: ['Araç', 'Düğüm kaldırır mı?', 'Sayıları yuvarlar mı?', 'En iyi kullanım'], rows: [
        ['SVG eniyileyici', 'Temizlik yoluyla dolaylı olarak', 'Evet, güvenle', 'Görseli aynı bırakan günlük temizlik'],
        ['SVG sıkıştırıcı', 'Duyarlık kaybıyla saldırganca', 'Evet, sertçe', 'Web için olabilecek en küçük dosya'],
        ['SVG küçültücü', 'Hayır', 'İsteğe bağlı', 'Kayıpsız boşluk ve yorum kaldırma'],
        ['Kaynak görüntüyü yeniden izleme', 'Evet, kaynağında', 'Uygulanamaz', 'Baştan aşırı ayrıntılı izlemeler'],
      ] } },
      { h: 'Bozmadığınızı denetleyin', p: [
        'Önce ile sonrayı, görselin kullanılacağı en büyük boyutta yan yana karşılaştırın; sonra en dar eğriye ve en ince çizgiye yakınlaşarak bir kez daha bakın. Harflerdeki delikleri, keskin köşeleri ve iki şeklin buluştuğu her yeri denetleyin. Kesilecekse malzemeyi harcamadan önce yolların hâlâ kapalı olduğunu ve yol sayısının makine yazılımınızın sınırı içinde kaldığını doğrulayın.',
      ] },
    ],
    faq: [
      ['Bir SVG’de kaç düğüm olmalı?', 'Basit logo: birkaç yüz. Ayrıntılı illüstrasyon: birkaç bin. On binlerce, genellikle izleme ayarlarının görsele göre çok ayrıntılı olduğu anlamına gelir.'],
      ['Düğüm azaltmak kaliteyi düşürür mü?', 'Yalnızca kaldırılan düğümlerin eğriyi şekillendirdiği noktayı geçerseniz. Dikkatli yapılırsa görsel normal boyutlarda aynı görünür; özgününün üzerine kaydetmeden önce her zaman yakınlaştırıp karşılaştırın.'],
      ['Cricut SVG’mi neden reddediyor?', 'Design Space’in yol sınırı vardır (yaklaşık 5.000 yol) ve çok karmaşık dosyalarla zorlanır. Daha az renk ve daha yüksek benek silmeyle yeniden izleyin ya da yolları sadeleştirip yeniden yükleyin.'],
      ['Daha az düğüm her zaman daha küçük dosya mıdır?', 'Neredeyse her zaman, çünkü her düğüm dosyada koordinat metnidir. Sayı duyarlığını yuvarlamak şekle dokunmadan dosyayı daha da küçültür.'],
      ['Özgün görüntü olmadan düğüm azaltabilir miyim?', 'Evet. Yol sadeleştirme ve duyarlık yuvarlama SVG’nin kendisinde çalışır. Yeniden izleme kaynak görüntüyü ister ama genellikle en temiz sonucu verir.'],
    ],
    related: [
      ['SVG eniyileyici', '/svg-optimizer/'],
      ['SVG sıkıştırıcı', '/svg-compressor/'],
      ['PNG, SVG’ye nasıl çevrilir', '/guides/how-to-convert-png-to-svg/'],
      ['PNG mi SVG mi', '/compare/png-vs-svg/'],
    ],
  },
};
