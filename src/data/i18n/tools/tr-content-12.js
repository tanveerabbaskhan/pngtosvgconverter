// tr content-12 — kesim makinesi, çıkartma ve pasta süsü, mm/cm, ondalık virgül.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Bir isim, pasta süsü yazısı ya da tabela yazın ve kesime hazır konturlu SVG’ye çevirin. Harfler gerçek dış çizgilere dönüşür, dosya yazı tipiniz olmayan bilgisayarda da aynı görünür.",
  "desc": "Metinden SVG’ye ücretsiz: harfler kesim konturu olur, kendi yazı tipiniz, kemer, SVG, DXF ve PNG. Yükleme yok.",
  "def": "Metinden SVG’ye demek, her harfin canlı yazı değil vektör kontur olması demektir. Dosyada <text> öğesi kalmaz; kesim makinesi, lazer ya da matbaa yazı tipinizi aramaz, benzeriyle değiştirmez. İsimli çıkartmalar, pasta süsleri ve tabelalar için en güvenli dosya biçimi budur.",
  "how": [
   [
    "Yazınızı girin",
    "Tek satır ya da çok satır: isim ve tarih, atölye adı ve slogan. Sola, ortaya ya da sağa hizalama seçilir.",
    "Çok satır · hizalama",
    "pal"
   ],
   [
    "Yazı tipi seçin ya da kendinizinkini getirin",
    "Cihazın sistem yazı tiplerini kullanın ya da kendi TTF, OTF, WOFF veya WOFF2 dosyanızı yükleyin. Yazı tipi dosyası tarayıcıda kalır, hiçbir yere gönderilmez.",
    "Sistem yazı tipleri · kendi dosyanız",
    "vec"
   ],
   [
    "Kemer ve tam ölçü",
    "Harf boyu, harf aralığı ve satır yüksekliği ayrı ayarlanır. Bütün satır kemer gibi eğilir, renk seçilir ve bitmiş genişlik santimetreyle tam verilir.",
    "Kemer · tam genişlik",
    "bars:Konturlar|Düğümler|İç boşluklar"
   ],
   [
    "Denetleyip indirin",
    "Ön denetim raporu konturları, düğümleri, en küçük parçayı ve harf iç boşluklarını gösterir. Sonra SVG, DXF ya da PNG indirin, ücretsiz ve filigransız.",
    "SVG · DXF · PNG",
    "file:SVG|Yazı"
   ]
  ],
  "why": [
   "Neden görsel ya da canlı metin değil",
   [
    [
     "Yazı tipi kaybolmaz",
     "Harfler konturdur, isim başka makinede biçim değiştirmez."
    ],
    [
     "Kesime hazır",
     "Kaynak, değen harfleri birleştirir, iç boşluklar korunur."
    ],
    [
     "Hiçbir şey yüklenmez",
     "Yazı ve yazı tipi tarayıcınızda kalır, hesap gerekmez."
    ]
   ]
  ],
  "pdef": "Dört adım: yazmak, yazı tipi seçmek, genişliği ayarlamak ve indirmeden önce raporu okumak. Kesmeden önce en küçük parçayı görmek folyoyu kurtarır.",
  "steps": [
   [
    "İsim ya da yazıyı girin",
    "Pasta süsünde isim ile yaşı ya da tarihi satırlara ayırın. Tabelada atölye adı büyük üstte, hizmet ya da telefon küçük altta olsun.",
    "İndirmeden önce yazımı denetleyin: konturlar metin gibi düzeltilemez."
   ],
   [
    "Yazı tipi ve aralıkları ayarlayın",
    "Sistem biçimi ya da kendi dosyanız. Boy, aralık ve satır yüksekliği okuma uzaklığına göre. İnce el yazısı küçük çıkartmada kolay kopar.",
    "Küçük boyda dolgun, sakin yazı tipi kıvrımlardan güvenlidir."
   ],
   [
    "Kemer, kaynak ya da boş kontur",
    "Yuvarlak plaka kemeri sever. Tek parça sökülecek bağlı isim kaynak ister. Yalnız harf kenarı kesilecekse boş kontur.",
    "Eğdikten sonra harf birleşimlerini büyütülmüş önizlemede denetleyin."
   ],
   [
    "Genişliği verip raporu okuyun",
    "Tam genişlik inç, santimetre ya da milimetreyle. Rapor konturları, düğümleri, en küçük parçayı ve iç boşlukları gösterir. Sonra SVG, DXF ya da PNG indirin.",
    "1,6 mm altı parça ya da 0,8 mm altı çizgi büyütülmeyi ister."
   ]
  ],
  "cdef": "Rapor her şeyi bitmiş genişliğinizde hesaplar. 60 cm plakada temiz kesilen isim, 8 cm çıkartmada sökülemeyebilir. Aşağıdaki eşikler folyo ve pleksi için yol göstericidir, sert yasak değildir.",
  "table": {
   "cap": "Ön denetim raporu uyarıları ve yapılacaklar (bitmiş boyda)",
   "cols": [
    "Uyarı",
    "Ne zaman çıkar",
    "Olağan çözüm"
   ],
   "rows": [
    [
     "Çok küçük parçalar",
     "Parça 1,6 mm’den dar",
     "Genişliği büyütün ya da nokta ve kıvrımları kaldırın"
    ],
    [
     "İnce çizgiler",
     "Çizgi 0,8 mm’den ince",
     "Daha kalın yazı tipi alın ya da büyük kesin"
    ],
    [
     "Küçük iç boşluklar",
     "a, 8 ya da 0 içi dar",
     "Boyu büyütün; boş kontur ortasını yitirebilir"
    ],
    [
     "Harfler ayrı kesiliyor",
     "Kaynak kapalı ve harfler değiyor",
     "Tek parça olacaksa kaynağı açın"
    ],
    [
     "Kemer birleşimleri ayrıldı",
     "Kemer bağlı yazıyı kopardı",
     "Kemeri azaltın ya da satırı düz bırakın"
    ]
   ]
  },
  "bars": {
   "title": "Olağan bitmiş genişlikler: etiketten tabelaya",
   "cap": "Yol gösterici: tam genişlik yere ve okuma uzaklığına bağlıdır. Araçta genişlik tam verilir.",
   "rows": [
    [
     "Kavanoz etiketi",
     70
    ],
    [
     "İsimli pasta süsü",
     120
    ],
    [
     "Karşılama panosu",
     450
    ],
    [
     "Tezgâh plakası",
     600
    ],
    [
     "Atölye tabelası",
     900
    ]
   ],
   "max": 900,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Harfler kontur olarak, canlı metin değil",
    "p": [
     "Olağan metin gönderdiğinizde başkasının makinesi başka yazı tipi takabilir ve isim biçim değiştirir. Burada harfin dış çizgisi kontur olur, <text> öğesi kalmaz. Kesim makinesi önizlemedeki çizgiyi izler, lazer atölyesi yazı tipi istemek zorunda kalmaz.",
     "Öbür yüzü de bilin: indirdikten sonra yazım yanlışı dosyada düzeltilemez. Araca dönüp yeniden yapmak gerekir. İsimleri, tarihleri ve telefonları indirmeden önce sesli okuyun. O dakika bir folyo tabakasını kurtarır."
    ]
   },
   {
    "h": "Yazı tipi: sistem ya da kendi dosyanız",
    "p": [
     "Araç cihazın sistem yazı tipleriyle başlar. Atölyenin sabit bir yazı tipi varsa TTF, OTF, WOFF ya da WOFF2 yükleyin; dosya tarayıcıda okunur, gönderilmez. Bu bir yazı tipi kitaplığı değildir, yazı tipleri burada satılmaz ya da dağıtılmaz.",
     "Yazı tipini kullanma hakkı sizdedir. Müşteri logosu yazı tipi ya da satın alınmış düğün yazı tipi yalnız kullanma hakkınız varsa yüklenir. Lisans güvencesi yoktur, harfleri kontura çevirmek lisans koşullarını silmez."
    ]
   },
   {
    "h": "Satırlar, aralıklar ve kemer",
    "p": [
     "İsim ve tarih, ad ve slogan bir dosyayı paylaşabilir. Harf boyu, aralıklar ve satır yüksekliği ayrı ayarlanır, sola, ortaya ya da sağa hizalanır. Yuvarlak karşılama panosu ya da kemerli tabela bütün satırı eğer.",
     "Arapça ya da Urduca gibi bağlı yazıda tarayıcı düz satırı doğru kurar ama kemer harf birleşimlerini koparabilir. Önizlemeyi büyütüp her birleşimi denetleyin; ayrıldıysa kemeri azaltın ya da satırı düz bırakın."
    ]
   },
   {
    "h": "Kaynak ve boş kontur ayrı işlerdir",
    "p": [
     "El yazısında harfler birbirine değer. Kaynak değen parçaları tek biçimde birleştirir, isim ayıklamada tek parça sökülür. a, 8 ve 0 iç boşlukları korunur, dolmaz.",
     "Boş kontur yalnız harf kenarını bırakır, boyama ya da hafif plaka için iyidir. Ama şablondaki köprüleri kurmaz. Harf ortası kesimden sonra düşebilir, iç boşluk boyunu raporda denetleyin."
    ]
   },
   {
    "h": "Tam genişlik ve kesim öncesi denetim",
    "p": [
     "Bitmiş genişlik inç, santimetre ya da milimetreyle tam verilir, plaka yerine girer. Renk, beyaz, altın ya da siyah folyoyu fonda düşlemeye yardım eder. SVG kesim makinesine, DXF lazere ve Silhouette’e, PNG müşteriye göstermeye.",
     "Rapor kontur ve düğüm sayısını, en küçük parçayı ve iç boşlukları gösterir. 1,6 mm altı parça kancayla zor ayıklanır, 0,8 mm altı çizgi kopabilir. Bunlar yol göstericidir: kalın folyo ve pleksi daha çok dayanır, ince folyo daha az."
    ]
   },
   {
    "h": "Sık sorunlar ve yalın çözümler",
    "p": [
     "Çoğu dert çok ince yazı tipinden ya da boyda aceleden gelir:"
    ],
    "list": [
     "Noktalar ve kıvrımlar kesimde kayboluyor: genişliği büyütün ya da kalın yazı tipi alın, küçük parça uyarısını yok saymayın.",
     "El yazısı isim parça parça sökülüyor: kaynağı açın, değen harfler tek biçim olsun.",
     "Boş harfin ortası düştü: bu araç köprü kurmaz; harfi dolu bırakın ya da <a href='/image-to-stencil-generator/'>şablon üreticisinde</a> şablon yapın.",
     "Kemerda Arap harf birleşimleri ayrıldı: kemeri azaltıp önizlemeyi denetleyin; düz satır daha güvenlidir.",
     "Başka makinede biçim değişti: ekran görüntüsü değil SVG ya da DXF gönderin; konturlar her yerde aynıdır.",
     "Renk uymuyor: renk yalnız önizleme içindir, gerçeğini folyonuz ya da pleksiniz verir."
    ]
   },
   {
    "h": "Ücretsiz, özel, ve komşu araçlar",
    "p": [
     "Her şey tarayıcıda olur: yazı, yazı tipi ve bitmiş dosya yüklenmez. Kayıt ve filigran yok. Müşteri adı ya da atölye adı cihazınızda kalır.",
     "Yazının yanında görsel ya da logo da kesilecekse <a href='/'>ana PNG’den SVG’ye dönüştürücüde</a> çevirin. Birkaç rengi katman katman <a href='/layered-svg-maker/'>katman aracı</a> yapar, Cricut boylarını <a href='/png-to-svg-for-cricut/'>Cricut kılavuzunda</a> bulursunuz. Boyanacak köprülü yazıyı <a href='/image-to-stencil-generator/'>şablon üreticisi</a> yapar."
    ]
   }
  ],
  "faq": [
   [
    "İndirdikten sonra ismi düzeltebilir miyim?",
    "Hayır. Dosyada konturlar var, düzenlenebilir metin yok. Yazıyı araçta düzeltip yeniden indirin; karşılığında biçim başkalarının yazı tiplerine bağlı değildir."
   ],
   [
    "Yazı tipim bir yere yükleniyor mu?",
    "Hayır. TTF, OTF, WOFF ya da WOFF2 tarayıcıda okunur. Yazı tipi kitaplığı ve lisans güvencesi araç vermez; kullanma hakkı sizde olmalıdır."
   ],
   [
    "Kaynak harf iç boşluklarını doldurur mu?",
    "Hayır. Kaynak yalnız değen parçaları birleştirir. a, 8 ve 0 iç boşlukları kalır ve raporda sayılır."
   ],
   [
    "Arapça yazı kemer yapılabilir mi?",
    "Düz satırı tarayıcı doğru kurar. Kemer birleşimleri koparabilir, büyütülmüş önizlemeyi denetleyin ve gerekirse eğimi azaltın."
   ],
   [
    "Hangi dosya ne için?",
    "SVG çoğu kesim makinesine, DXF lazere ve Silhouette’e, PNG müşteriye göstermeye. Üçü de aynı tasarımdan yapılır."
   ],
   [
    "Genişlik hangi birimlerle verilir?",
    "İnç, santimetre ya da milimetre. Rapor en küçük parçayı ve ince çizgileri tam o bitmiş genişlikte hesaplar."
   ],
   [
    "Gerçekten ücretsiz mi?",
    "Evet: kayıt, yükleme ve filigran olmadan. İş tarayıcınızda yürür, yazı sizde kalır."
   ]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Bir görsel ya da logo yükleyin, harf ortalarının köprülerle tutulduğu tek katmanlı şablon alın. SVG, DXF ya da PNG indirin, büyük boy için de üst üste binme ve hizalama işaretli sayfalı PDF.",
  "desc": "Şablon üreticisi ücretsiz: tek katman, köprüler, SVG, DXF, PNG ve A4 sayfalı PDF. Yükleme ve kayıt yok.",
  "def": "Şablon, boyanın geçmesi için kesilmiş tek tabakadır. Ana zorluk ayrı ortalardır, 0 ya da a içindeki gibi: köprüsüz düşerler. Araç böyle adaları bulur ve köprüleri kendi kurar, tabaka tek parça kalır.",
  "how": [
   [
    "Görsel yükleyin",
    "Logo, yazı, siluet ya da belirgin çizgi resmi. Güçlü karşıtlıklı düz görsel en iyi şablonu verir; bulanık fotoğraf temiz kenar vermez.",
    "Düz görsel · karşıtlık",
    "pal"
   ],
   [
    "Eşik ve temizliği ayarlayın",
    "Eşik neyin siyah kalacağına karar verir. Karşıtlığı yükseltin, gerekirse ters çevirin, küçük lekeleri kaldırın ve kenarları yumuşatın, bıçak takılmasın.",
    "Eşik · leke kaldırma",
    "vec"
   ],
   [
    "Köprüleri kurun",
    "Araç adaları sayar, köprü öncesi ve sonrası sayıyı gösterir. Köprü genişliği milimetreyle değişir ya da köprüler tümüyle kapatılır.",
    "Köprüler · önce sonra sayısı",
    "bars:Adalar|Köprüler|Genişlik"
   ],
   [
    "Boy ve indirme",
    "Tam genişlik verip SVG, DXF ya da PNG indirin. Büyük tabela için üst üste binme ve hizalama işaretli A4 ya da Letter sayfalı PDF kurun.",
    "SVG · DXF · sayfalı PDF",
    "file:SVG|Şablon"
   ]
  ],
  "why": [
   "El köprülerinden neyi daha iyi",
   [
    [
     "Ortalar düşmez",
     "Adalar kendiliğinden bulunur, köprüler önce sonra sayısıyla kurulur."
    ],
    [
     "Büyük boy basılır",
     "Sayfalı PDF: üst üste binme, hizalama işaretleri ve 50 mm cetvel."
    ],
    [
     "Görsel sizde kalır",
     "Her şey tarayıcıda: yükleme ve kayıt yok."
    ]
   ]
  ],
  "pdef": "Dört adım: görsel yüklemek, eşiği ayarlamak, köprüleri denetlemek ve gereken genişlikte indirmek. Kesmeden önce adaları saymak şablonun özüdür.",
  "steps": [
   [
    "Temiz görsel seçin",
    "Logo, siluet ya da kalın çizgi resmi. Monogramlar, atölye işaretleri ve bezemeler iyi gider. HEIC desteklenmez: önce JPG ya da PNG yapın.",
    "Beyaz fonda koyu siluet en temiz sonucu verir."
   ],
   [
    "Eşik ve temizlik",
    "Eşiği figür bütün kalacak, fon projeye girmeyecek biçimde koyun. Karşıtlık yukarı, gerekirse ters çevirme, leke kaldırma ve kenar yumuşatma.",
    "Dövme, sprey ya da el işi hazır ayarından başlayıp elle düzeltin."
   ],
   [
    "Adaları ve köprüleri denetleyin",
    "Rapor kaç ayrı parça olduğunu ve köprülerden sonra kaç kaldığını gösterir. Milimetre genişliğini tabaka sağlam olacak, tasarım ağırlaşmayacak biçimde seçin.",
    "Köprüleri kapatmadan önce sorun: orta neye tutunacak?"
   ],
   [
    "Genişlik ve dosya",
    "Bitmiş genişliği verin. Küçük iş SVG, DXF ya da PNG; büyük tabela sayfa başlıkları ve işaretli A4 ya da Letter sayfalı PDF.",
    "Baskıdan sonra 50 mm cetveli ölçüp ölçeği denetleyin."
   ]
  ],
  "cdef": "Denetim bitmiş genişlikte yürür: adalar, köprüler, en küçük parça ve ince çizgiler. 60 cm tabelada sağlam köprü küçük şablonda tasarımı ağırlaştırabilir.",
  "table": {
   "cap": "Rapor uyarıları ve yapılacaklar",
   "cols": [
    "Uyarı",
    "Ne zaman çıkar",
    "Olağan çözüm"
   ],
   "rows": [
    [
     "Adalar kaldı",
     "Köprülerden sonra ayrı parçalar var",
     "Köprüleri açın ya da genişletin"
    ],
    [
     "Köprü ince",
     "Genişlik tabakanıza yetmiyor",
     "Köprü genişliğini milimetreyle büyütün"
    ],
    [
     "İnce çizgiler",
     "Çizgi kesim ve boya için çok ince",
     "Boyu büyütün ya da özgün çizgiyi kalınlaştırın"
    ],
    [
     "Lekeler kaldı",
     "Fonun küçük kiri projeye girdi",
     "Leke kaldırmayı güçlendirin ya da eşiği düzeltin"
    ],
    [
     "Kenarlar kopuk",
     "Zayıf karşıtlık figürü yer yer kopardı",
     "Karşıtlığı yükseltin ya da temiz görsel alın"
    ]
   ]
  },
  "bars": {
   "title": "Olağan şablon genişlikleri: dövmeden tabelaya",
   "cap": "Yol gösterici: genişlik yüzeye ve uzaklığa bağlıdır. Büyük boyu PDF sayfalara böler.",
   "rows": [
    [
     "Dövme konturu",
     80
    ],
    [
     "Kupa ya da şişe",
     90
    ],
    [
     "Çanta ya da tişört",
     220
    ],
    [
     "Duvar",
     400
    ],
    [
     "Atölye tabelası",
     600
    ]
   ],
   "max": 600,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Tek katman, ortalar düşmez",
    "p": [
     "Şablonun eski derdi: 0, 8 ya da a ortası kesimden sonra ayrılır ve boya temiz kalması gereken yeri doldurur. Araç böyle adaları bulur, ince köprülerle ana figüre bağlar. Boyada hafif çizgi kalır, karşılığında harf okunur, tabaka bütündür.",
     "Bu tek katmanlı şablondur, birkaç renk değil. Ara tonlar ve katmanlar gerekirse burası değil: katmanları <a href='/layered-svg-maker/'>katman aracı</a> yapar. Burada iş tek: bir tabaka, bir renk, düşen parça yok. Tek kullanımlık çıkartmanın tersine şablon bir kez yapılıp çok kez boyanan bir araçtır; bez çantada, kutuda, duvarda yeniden yeniden kullanılır. Bu yüzden köprü genişliğini ilk kesimde biraz cömert tutmak, yıkayıp kurutma sırasında tabakanın yırtılmasını önler ve şablonu uzun süre yaşatır."
    ]
   },
   {
    "h": "Görsel seçimi ve eşik",
    "p": [
     "En iyi şablon güçlü karşıtlıklı düz görselden çıkar: beyazda siyah logo, kalın çizgi siluet, monogram. Eşik neyin kesileceğine karar verir. Çok yüksek eşik açık çizgileri yer, çok düşük fon kirini projeye çeker.",
     "Karşıtlık kenarları temizler, ters çevirme kesileni bırakılanla değiştirir. Leke kaldırma küçük kiri toplar, yumuşatma kenardaki dişleri alır. Bu yapay zekâ iyileştiricisi değildir: bulanık fotoğraftan temiz logo yapmaz. HEIC de desteklenmez."
    ]
   },
   {
    "h": "Köprüler: önce sonra sayısı, genişlik",
    "p": [
     "Araç önce adaları sayar, sonra köprüleri kurar ve yeniden sayar, kaç parçanın birleştiği görünür. Köprü genişliği milimetreyle verilir. İnce köprü hafif görünür ama tabaka zayıftır; geniş köprü sağlamdır ama boyada daha görünür. Kâğıda ve ince folyoya geniş, kalın maylara ince.",
     "Ayrı parçaları bilerek elle koyacaksanız köprüler kapatılabilir. Ama ortalar düşer, önce ada sayısını görün. İsimli şablona <a href='/text-to-svg-converter/'>metinden SVG’ye</a> ile başlamak, yazı görselini buraya getirmek kolaydır."
    ]
   },
   {
    "h": "Hazır ayarlar: dövme, sprey ve el işi",
    "p": [
     "Üç hazır ayar başlangıcı hızlandırır. Dövme ince temiz çizgiye, sprey geniş köprülere ve sağlam tabakaya, el işi kâğıt ve folyo dengesine çeker. Bu sihir değildir: hazır ayardan sonra eşiği ve köprü genişliğini boyunuza göre düzeltin.",
     "Bitmiş genişlik tam verilir, bir görselden kupaya küçük motif de duvara büyük motif de çıkar. Küçük boyda ince çizgi uyarısını gözetin: tabelada olağan çizgi minyatürde boyayla dolabilir."
    ]
   },
   {
    "h": "Dosyalar ve büyüğü sayfalarla basmak",
    "p": [
     "SVG kesim makinesine, DXF lazere ve Silhouette’e, PNG sonucu göstermeye. Tasarım yazıcı sayfasından büyükse, tabela ya da duvar gibi, sayfalı PDF kurun. A4 ya da Letter’da tasarım üst üste binmeyle bölünür, sayfalarda başlıklar ve hizalama işaretleri olur, çizgiler yapıştırmada kaçmaz. Küçük kupa motifi için PNG ile biçime bakıp SVG ile kesmek hızlıdır; tabela ya da duvar gibi büyük işte baştan sayfalı PDF ile plan yapmak kâğıdı da zamanı da kurtarır.",
     "PDF’de 50 mm cetvel vardır. Baskıdan sonra ölçün: tam 50 mm değilse yazıcı ölçeği değiştirmiştir, yapıştırmadan önce gerçek boy baskı seçilmelidir. Bir denetim bütün tabelanın boyunu kurtarır."
    ]
   },
   {
    "h": "Sık sorunlar ve yalın çözümler",
    "p": [
     "Şablon dertlerinin çoğu görsel temizliğinden ya da köprü genişliğinden gelir:"
    ],
    "list": [
     "Harf ortası düştü: köprüleri açın, ada sayısını neredeyse sıfıra indirin.",
     "Boya köprü altından sızdı: köprü ince ya da tabaka yüzeyden kalktı; genişletin ve tabakayı bastırın.",
     "Tasarımda küçük lekeler kesildi: leke kaldırmayı güçlendirin ya da eşiği düzeltin.",
     "Kenarlar dişli: yumuşatma ekleyin, daha büyük temiz görselden başlayın.",
     "Basılı tabela küçük: 50 mm cetveli ölçün, %100 ölçekte yeniden basın.",
     "Fotoğraftan temiz şablon çıkmıyor: araç tek katmanlıdır, yapay zekâ yok; önce görseli siyah beyaz siluete indirin."
    ]
   },
   {
    "h": "Ücretsiz, özel, ve komşu araçlar",
    "p": [
     "Görsel tarayıcıda kalır: yükleme ve kayıt yok. Müşteri logosu ya da monogram cihazınızdan çıkmaz.",
     "İsimli şablonu <a href='/text-to-svg-converter/'>metinden SVG’ye</a> ile başlatın. Yalnız DXF’yi <a href='/png-to-dxf-converter/'>PNG’den DXF’ye dönüştürücü</a>, birkaç rengi katman katman <a href='/layered-svg-maker/'>katman aracı</a>, olağan görseli vektöre <a href='/'>ana dönüştürücü</a> verir. Her aracın işi ayrı; şablon köprülü tek tabaka teslim eder."
    ]
   }
  ],
  "faq": [
   [
    "Fotoğraftan şablon çıkar mı?",
    "Düz karşıtlıklı görselden evet. Gerçek fotoğrafın ara tonu çoktur, araç tek katmanlıdır ve yapay zekâ yoktur; önce fotoğrafı siyah beyaz siluete indirin."
   ],
   [
    "Köprüler kapatılabilir mi?",
    "Evet, genişlik de milimetreyle değişir. Köprüsüz ortalar düşer, önce rapordaki ada sayısını görün."
   ],
   [
    "Büyük tabela nasıl basılır?",
    "Sayfalı PDF tasarımı üst üste binme, başlıklar ve hizalama işaretleriyle A4 ya da Letter’a böler. Sayfaları yapıştırın, kesin ve önce 50 mm cetveli denetleyin."
   ],
   [
    "Dövme için hangi hazır ayar?",
    "Dövme hazır ayarı ince temiz çizgiye ayarlıdır. Eşiği ve boyu yine resminize göre denetleyin; araç kontur yapar, deri öğüdü vermez."
   ],
   [
    "HEIC olur mu?",
    "Hayır, HEIC desteklenmez. Telefon fotoğrafını JPG ya da PNG yapıp yükleyin."
   ],
   [
    "Ters çevirme ne yapar?",
    "Kesileni bırakılanla değiştirir. Koyu fonda açık resim için ters çevirme doğru tabakayı verir."
   ],
   [
    "Görsel bir yere yükleniyor mu?",
    "Hayır. Her şey tarayıcıda hesaplanır, kayıt yok. Hazır SVG, DXF, PNG ya da PDF doğrudan cihaza iner."
   ]
  ]
 }
};
