module.exports = {
  "bulk-png-to-svg": {
    lead: "Bir klasör dolusu çıkartma görselini tek tek izlemek yerine topluca bırakın ve düzenli kesim dosyalarına dönüştürün. Tek ayar tüm partiyi kapsar, ön kontrol raporu indirmeden önce her dosyayı gösterir, son ZIP ise her tasarıma ayrı bir klasör verir.",
    desc: "Ücretsiz toplu PNG’den SVG’ye dönüştürücü: çok görsel birden, dosya başına ön kontrol raporu, klasörlü ZIP içinde SVG, katmanlı SVG ve DXF.",
    def: "Toplu dönüştürücü, çok sayıda düz görseli aynı ayarlarla tek seferde işler ve siz bir şey indirmeden önce her sonucu denetler. Etiket siparişi, aynı bitmiş genişlikte olması gereken otuz isim, kavanoz logosu ve bardak deseni olarak geldiğinde işe yarar; her görseli ayrı açmak bütün akşamı yer. Asıl dosyalar hiçbir yere gitmez: izleme tarayıcınızda olur.",
    how: [
      ["Tüm partiyi bırakın", "Çok sayıda PNG, JPG, WebP, GIF, BMP veya AVIF görselini birden sürükleyin. SVG dosyaları nedeni yazılarak atlanır, çünkü zaten vektördür ve yeniden izlenmemelidir.", "PNG · JPG · WebP · GIF · BMP · AVIF", "pal"],
      ["Bir kez ayarlayın, hepsine uygulansın", "2–12 renk, yumuşatma, benek temizleme, üst üste ya da iç içe yerleşim, arka plan kaldırma ve hizalama işaretlerini seçin. Bu ayarlar partideki her görsele uygulanır.", "2–12 renk · tek genişlik", "wire"],
      ["Ön kontrol raporunu okuyun", "İndirmeden önce tablo her dosya için durumu, katmanları, yolları, düğümleri ve mm cinsinden en küçük öğeyi, ayrıca düzeltmeye değer uyarıları gösterir.", "Kesim öncesi kontrol", "compare:Stacked|Knockout"],
      ["Klasörlü ZIP’i indirin", "Her tasarım kendi klasörünü alır: düz SVG, katmanlı SVG, DXF ve katman başına SVG ile DXF dosyaları. Asıl adlar korunur, siparişi bulmak kolay olur.", "ZIP · SVG · DXF", "file:SVG|bulk"]
    ],
    why: ["Neden burada toplu işlem, aynı ayarın otuz tekrarı değil", [
      ["Tek karar, çok dosya", "Renkleri, bitmiş genişliği ve arka planı bir kez ayarlarsınız; aynı siparişin isim çıkartmaları birbirinden farklı ölçüde çıkmaz."],
      ["Sorunlar folyo harcanmadan görünür", "Ön kontrol raporu, kaynak görseli hâlâ düzeltebilirken çok küçük harfleri ya da aşırı yolu işaretler."],
      ["Teslime hazır ZIP", "Tasarım başına klasör ve korunan dosya adları, sizin ya da dükkândaki yardımcınızın müşteri dosyasını tahmin etmeden bulmasını sağlar."]
    ]],
    pdef: "Müşteri görselleri klasöründen kesime hazır ZIP’e dört adım. En çok kazandıran adım indirme değil, raporu okuma adımıdır.",
    steps: [
      ["Bir siparişin görsellerini toplayın", "Önce bir işin tüm grafiklerini tek klasöre koyun, sonra hepsini birlikte bırakın. Elde dosya yok mu? Üç tasarımlık örnek parti nasıl göründüğünü gösterir.", "Siparişe göre gruplayın, müşterileri karıştırmayın."],
      ["Ortak ayarları seçin", "Renk sayısını, yumuşatmayı ve benek temizlemeyi ayarlayın; şeffaf ya da beyaz arka plan kesilmemesi gerekiyorsa arka plan kaldırmayı açın, üst üste ya da iç içe yerleşimi seçin.", "Folyo çıkartmalar genellikle 2–5 renkle temiz çıkar."],
      ["Raporu denetleyin, işaretleneni düzeltin", "Her dosyanın durumuna, katman, yol ve düğüm sayısına ve en küçük öğesine bakın. Uyarı, dosyanın kesimden önce ilgi istediği anlamına gelir; kesin başarısızlık değildir.", "1,6 mm altındaki harfler ayıklamada kolay kopar."],
      ["İndirin ve klasör klasör kesin", "ZIP, tasarım başına düz SVG, katmanlı SVG, DXF ve katman dosyalarını içeren bir klasör verir. Klasörü açın, renk renk kesin.", "Silhouette Studio Basic SVG açamaz; orada DXF kullanın."]
    ],
    cdef: "Tek bitmiş genişlik tüm partiyi kapsar, bu yüzden genişliği önce en dar ürüne göre seçin. Aşağıdaki tablo tipik çıkartma işleri için genişlik rehberidir, makine sınırı değildir.",
    table: {
      cap: "Ürüne göre bitmiş genişlik rehberi (kendi yüzeyinizi kontrol edin)",
      cols: ["Ürün", "Tipik bitmiş genişlik", "Parti notu"],
      rows: [
        ["Kavanoz ve şişe etiketleri", "4,0–6,0 cm", "Küçük yazı çabuk uyarı verir; önce sadeleştirin"],
        ["Sululuk isim çıkartmaları", "7,0–9,0 cm", "Tüm isimlere tek genişlik, set düzgün görünsün"],
        ["Araba camı çıkartmaları", "12,0–18,0 cm", "Çıkartma camda düz dursun diye iç içe yerleşimi seçin"],
        ["Kargo kutusu logoları", "6,0–10,0 cm", "En ayrıntılı logoda en küçük öğeyi kontrol edin"]
      ]
    },
    bars: {
      title: "İş türüne göre rahat parti büyüklüğü",
      cap: "Yalnızca rehber, ölçülmüş sınır değil: dosya sayısında yapay bir sınır yok ama tarayıcı belleği pratik sınırdır; çok büyük partileri ikiye bölmek daha rahattır.",
      rows: [["Bir sınıfın isimleri", 24], ["Sululuk çıkartma siparişi", 20], ["Dükkân logo seti", 8], ["Sezon desenleri", 15]],
      max: 30,
      unit: "görsel"
    },
    sections: [
      { h: "İsim çıkartması siparişi: bu aracın yapılma nedeni", p: [
        "Bir çıkartma dükkânı nadiren tek tasarım alır. Gelen, sululuklar için isim listesi, kavanoz etiketleri ya da aynı logonun birkaç renk sürümüdür. Bunları tek tek izlemek, genişliği, renkleri ve arka planı tekrar tekrar ayarlamak demektir; ayarı unutulan bir dosya diğerlerinden farklı ölçüde çıkar.",
        "Burada hepsini bırakır, bir kez ayarlarsınız ve her görsel aynı işlemi görür. Ortak bitmiş genişlik işin önemli kısmıdır: isim seti bir set gibi görünür, çünkü gerçekten tek genişlikte üretilmiştir; otuz kez üst üste dikkatli olduğunuz için değil."
      ]},
      { h: "Ortak ayarlar: ne paylaşılır, ne paylaşılmaz", p: [
        "2–12 renk sayısı, yumuşatma, benek temizleme, üst üste ya da iç içe yerleşim, arka plan kaldırma, hizalama işaretleri ve inç, cm ya da mm cinsinden tek bitmiş genişlik tüm partiyi kapsar. Bu bilerek böyledir: tutarlılık, toplu işlemin nedenidir. Bir görsel farklı işlem istiyorsa onu çıkarıp ayrı çalıştırın; katmanlarda daha ince denetim gerektiğinde örneğin <a href='/layered-svg-maker/'>katmanlı SVG oluşturucuyu</a> kullanın.",
        "Üst katman alt katmanın üzerinde durabiliyorsa, tişörtte ütü folyo gibi, üst üste yerleşimi seçin. Çıkartmanın düz durması gerekiyorsa, araba camında ya da sululukta olduğu gibi, yıkamada takılacak katman kenarı kalmaması için iç içe yerleşimi seçin."
      ]},
      { h: "Ön kontrol raporu: indirmeden önce okuyun", p: [
        "Ön kontrol tablosu folyo kurtaran kısımdır. Her dosya için durumu, katman, yol ve düğüm sayısını ve seçtiğiniz bitmiş genişlikte mm cinsinden en küçük öğeyi gösterir. Atlanan ya da başarısız dosyalar nedeniyle birlikte yazılır; partinizden hiçbir şey sessizce kaybolmaz.",
        "Dikkat edilecek uyarılar: 1,6 mm altında öğe, 0,8 mm’den ince çizgi, 5.000’den çok yol, açık yollar ve yinelenen yollar. Uyarı yasak değildir; tasarımın ayıklamasının zor ya da kesiminin yavaş olabileceği anlamına gelir. Makine başlamadan kaynak görseli düzeltin ya da bilinçli olarak kabul edin."
      ]},
      { h: "Kabul edilen biçimler ve SVG’nin neden atlandığı", p: [
        "PNG, JPG, WebP, GIF, BMP ve AVIF birlikte bırakılabilir; müşteriden gelen karışık klasörün önceden biçim değiştirmesi gerekmez. Şeffaf arka planlı görseller, arka plan kaldırma açıkken en temiz çıkar, çünkü şeffaflık kesilecek bir dikdörtgene dönüşmez.",
        "SVG dosyası nedeni yazılarak atlanır. Bu hata değildir: SVG zaten vektördür, yeniden izlemek temiz yolları yalnızca bozar. SVG’nizin renk katmanlarına ayrılması gerekiyorsa <a href='/layered-svg-maker/'>katmanlı SVG oluşturucuyu</a> kullanın; tek görseliniz varsa ana sayfadaki <a href='/'>PNG’den SVG’ye dönüştürücü</a> daha hızlıdır."
      ]},
      { h: "ZIP’in içi: her tasarıma bir klasör", p: [
        "Her tasarım kendi klasörünü alır: basit kesim için düz SVG, renk başına bir grup içeren katmanlı SVG, SVG açamayan programlar için DXF ve renk renk keserken katman başına SVG ile DXF dosyaları. Cricut işlerinde <a href='/png-to-svg-for-cricut/'>Cricut için PNG’den SVG’ye</a> rehberi, katmanlı dosyanın Design Space’te nasıl açıldığını açıklar.",
        "Asıl dosya adları korunur; görseldeki müşteri adı klasöründe de kalır. İki ad çakışırsa ikinci dosya -2 eki alır ve ZIP içindeki _report.txt hangi adın neye dönüştüğünü eşler; böylece hiçbir tasarım sessizce üzerine yazılmaz."
      ]},
      { h: "Birden kaç tane? Yapay sınır değil, tarayıcı belleği", p: [
        "Görsel sayısında yapay bir sınır, filigran, kayıt ya da yükleme yok: her şey tarayıcınızda işlenir, müşteri dosyaları bilgisayarınızdan ayrılmaz. Pratik sınır, görsel boyutuna ve bilgisayarınıza bağlı olan tarayıcı belleğidir.",
        "Birkaç düzine sıradan görsellik parti genellikle sorunsuz gider. Tarayıcı yavaşlarsa işi siparişe ya da ürüne göre bölüp iki parti çalıştırın; aynı ayarları tekrarlamak kolaydır. Çok büyük ve ayrıntılı görseller basit etiketlerden çok bellek yer; yalnızca dosya sayısını değil boyutu da sayın."
      ]},
      { h: "Partideki bir dosya sorun çıkarırsa", p: [
        "Bozuk bir görsel tüm çalışmayı bozmaz. Raporda nedeni ile atlanmış ya da başarısız olarak görünür, geri kalanlar normal üretilir. O dosyayı düzeltip tek başına ya da sonraki partiyle yeniden çalıştırın.",
        "En sık sorunlar, bitmiş genişlikte çok küçük yazı, kenarları tırtıklı JPG logosu ve tam şeffaf olmayan arka plandır. Genişliği artırın, yazıyı sadeleştirin ya da müşteriden şeffaf arka planlı PNG isteyin. Tek tasarımdan yalnızca DXF gerektiğinde <a href='/png-to-dxf-converter/'>PNG’den DXF’ye dönüştürücü</a> daha kısa yoldur."
      ]}
    ],
    faq: [
      ["Birden kaç görsel dönüştürebilirim?", "Yapay bir sınır yok. Pratik sınır tarayıcı belleğinizdir; çok büyük bir partiyi ya da çok ayrıntılı görselleri iki çalışmaya bölmek daha rahattır."],
      ["Tek parti hangi biçimleri kabul eder?", "PNG, JPG, WebP, GIF, BMP ve AVIF tek bırakmada karıştırılabilir. SVG dosyaları zaten vektör oldukları için nedeni yazılarak atlanır."],
      ["Tüm görseller aynı ayarları mı alır?", "Evet: renkler, yumuşatma, benek temizleme, üst üste ya da iç içe yerleşim, arka plan kaldırma, hizalama işaretleri ve tek bitmiş genişlik tüm partide ortaktır. Farklı işlem isteyen görseli ayrı çalıştırın."],
      ["Ön kontrol raporu ne gösterir?", "Her dosya için durum, katmanlar, yollar, düğümler ve mm cinsinden en küçük öğe; 1,6 mm altı öğe, 0,8 mm altı çizgi, 5.000’den çok yol, açık ya da yinelenen yollar için uyarılar ve atlanma ya da başarısızlık nedenleri."],
      ["İndirilen ZIP’te ne var?", "Tasarım başına bir klasör: düz SVG, katmanlı SVG, DXF ve katman başına SVG ile DXF. Asıl adlar korunur; çakışan adlar -2 alır ve _report.txt içinde eşlenir."],
      ["Görsellerim sunucuya yükleniyor mu?", "Hayır. İzleme tarayıcınızda olur, kayıt ve filigran olmadan; müşteri dosyaları bilgisayarınızda kalır."],
      ["Kendi dosyalarım olmadan önce deneyebilir miyim?", "Evet, üç tasarımlık örnek parti, gerçek müşteri grafiklerini kullanmadan önce ayarları, ön kontrol raporunu ve ZIP yapısını gösterir."]
    ]
  }
};
