module.exports = {
  "bulk-png-to-svg": {
    lead: "Jatuhkan satu folder imej pelekat sekali gus dan tukarkannya menjadi fail potongan yang tersusun, bukan satu demi satu. Satu set tetapan dikongsi seluruh kelompok, laporan semakan awal menyenaraikan setiap fail sebelum muat turun, dan ZIP akhir memberi satu folder kemas bagi setiap reka bentuk.",
    desc: "Penukar PNG ke SVG pukal percuma: banyak imej sekali gus, laporan semakan setiap fail, ZIP berfolder dengan SVG, SVG berlapis dan DXF.",
    def: "Penukar pukal memproses banyak imej rata dalam satu larian dengan tetapan yang sama, lalu menyemak setiap hasil sebelum anda memuat turun apa-apa. Ia sesuai apabila pesanan pelekat datang sebagai dua puluh nama, logo atau corak botol air yang semuanya perlu lebar siap yang sama dan warna vinil yang sama, tetapi membuka setiap imej berasingan membazirkan petang anda. Fail asal tidak dihantar ke mana-mana: penjejakan berlaku dalam pelayar anda.",
    how: [
      ["Jatuhkan seluruh kelompok", "Seret masuk banyak imej PNG, JPG, WebP, GIF, BMP atau AVIF sekali gus. Fail SVG dilangkau dan sebabnya dinyatakan, kerana ia sudah vektor dan tidak perlu dijejak semula.", "PNG · JPG · WebP · GIF · BMP · AVIF", "pal"],
      ["Tetapkan sekali untuk semua", "Pilih 2 hingga 12 warna, pelicinan, buang bintik kecil, bertindih atau searas, buang latar belakang dan tanda penjajaran. Tetapan itu terpakai pada setiap imej dalam kelompok.", "2–12 warna · satu lebar siap", "wire"],
      ["Baca laporan semakan awal", "Sebelum muat turun, jadual menunjukkan status, lapisan, laluan, nod dan ciri terkecil dalam mm bagi setiap fail, serta amaran yang perlu anda betulkan dahulu.", "Semakan sebelum potong", "compare:Stacked|Knockout"],
      ["Muat turun ZIP berfolder", "Setiap reka bentuk mendapat foldernya sendiri berisi SVG rata, SVG berlapis, DXF dan fail SVG serta DXF bagi setiap lapisan. Nama asal dikekalkan supaya pesanan mudah dicari semula.", "ZIP · SVG · DXF", "file:SVG|bulk"]
    ],
    why: ["Mengapa kelompokkan di sini, bukan ulang tetapan dua puluh kali", [
      ["Satu keputusan, banyak fail", "Warna, lebar siap dan pilihan latar ditetapkan sekali, jadi pelekat nama dalam satu pesanan tidak berubah saiz antara satu sama lain."],
      ["Masalah nampak sebelum vinil dibazirkan", "Laporan semakan menandakan huruf terlalu kecil atau laluan terlalu banyak semasa anda masih boleh membetulkan imej asal."],
      ["ZIP yang boleh diserahkan", "Folder mengikut reka bentuk dan nama fail asal dikekalkan, jadi anda atau pembantu kedai boleh mencari fail pelanggan tanpa meneka."]
    ]],
    pdef: "Empat langkah dari folder imej pelanggan ke ZIP yang sedia dipotong. Langkah yang paling berbaloi ialah membaca laporan semakan, bukan terus memuat turun.",
    steps: [
      ["Kumpulkan imej satu pesanan", "Letakkan semua imej bagi satu kerja dalam satu folder dahulu, kemudian jatuhkan kesemuanya. Tiada imej di tangan? Kelompok contoh tiga reka bentuk menunjukkan rupanya.", "Kelompokkan mengikut pesanan, bukan campur semua pelanggan."],
      ["Pilih tetapan bersama", "Tetapkan bilangan warna, pelicinan dan buang bintik, hidupkan buang latar belakang jika latar lutsinar atau putih tidak patut dipotong, dan pilih bertindih atau searas.", "Pelekat vinil biasanya kemas pada 2 hingga 5 warna."],
      ["Semak laporan, betulkan yang ditanda", "Lihat status setiap fail, kiraan lapisan, laluan dan nod, serta ciri terkecilnya. Amaran bermakna fail itu perlu perhatian sebelum dipotong, bukan semestinya gagal.", "Huruf di bawah 1.6 mm mudah tercabut semasa buang lebihan."],
      ["Muat turun dan potong mengikut folder", "ZIP memberi satu folder bagi setiap reka bentuk dengan SVG rata, SVG berlapis, DXF dan fail setiap lapisan. Buka folder, potong warna demi warna.", "Silhouette Studio Basic tidak membuka SVG; gunakan DXF di dalamnya."]
    ],
    cdef: "Satu lebar siap terpakai pada seluruh kelompok, jadi pilih lebar mengikut produk yang paling sempit dahulu. Jadual di bawah ialah panduan memilih lebar untuk kerja pelekat biasa, bukan had mesin.",
    table: {
      cap: "Panduan lebar siap mengikut produk pelekat (semak permukaan sebenar anda)",
      cols: ["Produk", "Lebar siap biasa", "Nota kelompok"],
      rows: [
        ["Label balang dan botol kecil", "40–60 mm", "Huruf kecil cepat jadi amaran; ringkaskan teks dahulu"],
        ["Pelekat nama botol air", "70–90 mm", "Satu lebar untuk semua nama supaya set nampak seragam"],
        ["Pelekat cermin kereta", "120–180 mm", "Pilih searas supaya pelekat rata pada kaca"],
        ["Logo kotak pembungkusan", "60–100 mm", "Semak ciri terkecil pada logo yang paling terperinci"]
      ]
    },
    bars: {
      title: "Saiz kelompok yang selesa mengikut jenis kerja",
      cap: "Panduan sahaja, bukan had terukur: tiada had buatan pada bilangan fail, tetapi memori pelayar ialah had praktikal, jadi kelompok sangat besar lebih selesa dibahagi dua.",
      rows: [["Set nama satu kelas", 12], ["Pesanan pelekat botol", 20], ["Koleksi logo kedai", 8], ["Corak bermusim", 15]],
      max: 25,
      unit: "imej"
    },
    sections: [
      { h: "Pesanan pelekat nama: kerja yang alat ini dibuat untuknya", p: [
        "Kedai pelekat jarang menerima satu reka bentuk. Yang sampai ialah senarai nama untuk botol air, label untuk balang kuih, atau logo yang sama dalam beberapa warna. Menjejaknya satu demi satu bermakna menetapkan lebar, warna dan latar berulang kali, dan satu fail yang terlupa tetapan akan keluar dengan saiz berbeza daripada yang lain.",
        "Di sini anda jatuhkan kesemuanya, tetapkan sekali, dan setiap imej menerima layanan yang sama. Lebar siap yang dikongsi ialah bahagian pentingnya: set nama nampak seperti satu set kerana memang semuanya dihasilkan pada lebar yang sama, bukan kerana anda berhati-hati dua puluh kali berturut-turut."
      ]},
      { h: "Tetapan bersama: apa yang dikongsi, apa yang tidak", p: [
        "Bilangan warna 2 hingga 12, pelicinan, buang bintik, bertindih atau searas, buang latar belakang, tanda penjajaran dan satu lebar siap dalam inci, cm atau mm terpakai pada seluruh kelompok. Itu disengajakan: konsistensi ialah sebab anda mengelompokkan. Jika satu imej memerlukan layanan lain, keluarkannya dan jalankan berasingan, contohnya melalui <a href='/layered-svg-maker/'>pembuat SVG berlapis</a> untuk kawalan lapisan yang lebih halus.",
        "Pilih bertindih apabila lapisan atas boleh duduk di atas lapisan bawah, seperti vinil pemindahan haba pada baju. Pilih searas apabila pelekat mesti rata, seperti pada cermin kereta atau botol, supaya tiada tepi berlapis yang mudah tersangkut semasa dicuci."
      ]},
      { h: "Laporan semakan awal: baca sebelum memuat turun", p: [
        "Jadual semakan ialah bahagian yang menjimatkan vinil. Bagi setiap fail ia menunjukkan status, bilangan lapisan, laluan dan nod, serta ciri terkecil dalam mm pada lebar siap yang anda pilih. Fail yang dilangkau atau gagal disenaraikan dengan sebabnya, jadi tiada apa yang hilang senyap-senyap daripada kelompok anda.",
        "Amaran yang perlu diperhatikan: ciri di bawah 1.6 mm, garisan lebih nipis daripada 0.8 mm, lebih 5,000 laluan, laluan terbuka dan laluan pendua. Amaran bukan larangan; ia bermakna reka bentuk itu mungkin sukar dibuang lebihan atau lambat dipotong. Betulkan imej asal, atau terima dengan sedar, sebelum mesin mula."
      ]},
      { h: "Format yang diterima, dan mengapa SVG dilangkau", p: [
        "PNG, JPG, WebP, GIF, BMP dan AVIF semuanya boleh dijatuhkan bersama, jadi folder campuran daripada pelanggan tidak perlu ditukar format dahulu. Imej berlatar lutsinar paling kemas apabila buang latar belakang dihidupkan, kerana latar lutsinar tidak menjadi segi empat yang dipotong.",
        "Fail SVG dilangkau dengan sebab yang dinyatakan. Itu bukan ralat: SVG sudah vektor, dan menjejaknya semula hanya akan merosakkan laluan yang bersih. Jika SVG anda perlu dipecahkan kepada lapisan warna, gunakan <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>; jika satu imej sahaja, <a href='/'>penukar PNG ke SVG</a> di laman utama lebih pantas."
      ]},
      { h: "Dalam ZIP: satu folder bagi setiap reka bentuk", p: [
        "Setiap reka bentuk mendapat foldernya sendiri berisi SVG rata untuk potongan ringkas, SVG berlapis dengan satu kumpulan bagi setiap warna, DXF untuk perisian yang tidak membuka SVG, dan fail SVG serta DXF bagi setiap lapisan apabila anda memotong warna demi warna. Untuk kerja Cricut, panduan <a href='/png-to-svg-for-cricut/'>PNG ke SVG untuk Cricut</a> menerangkan cara fail berlapis dibuka di Design Space.",
        "Nama fail asal dikekalkan, jadi nama pelanggan pada imej kekal pada foldernya. Apabila dua nama bertembung, fail kedua mendapat akhiran -2 dan fail _report.txt dalam ZIP memetakan nama mana menjadi apa, supaya tiada reka bentuk tertimpa senyap-senyap."
      ]},
      { h: "Berapa banyak sekali gus? Memori pelayar, bukan had buatan", p: [
        "Tiada had buatan pada bilangan imej dan tiada tanda air, pendaftaran atau muat naik: semuanya diproses dalam pelayar anda, jadi fail pelanggan tidak meninggalkan komputer anda. Had praktikalnya ialah memori pelayar, yang bergantung pada saiz imej dan komputer anda.",
        "Kelompok beberapa dozen imej biasa selalunya lancar. Jika pelayar menjadi perlahan, bahagikan kerja mengikut pesanan atau produk dan jalankan dua kelompok; tetapan yang sama mudah diulang. Imej yang sangat besar dan terperinci memakan memori lebih daripada label ringkas, jadi kira saiz, bukan sekadar bilangan fail."
      ]},
      { h: "Apabila satu fail dalam kelompok bermasalah", p: [
        "Satu imej yang rosak tidak menggagalkan seluruh larian. Ia muncul dalam laporan sebagai dilangkau atau gagal dengan sebabnya, dan selebihnya tetap dihasilkan. Betulkan fail itu dan jalankannya semula, sendiri atau bersama kelompok seterusnya.",
        "Masalah paling biasa ialah teks terlalu kecil pada lebar siap, logo JPG yang tepinya berbulu, dan latar yang tidak lutsinar sepenuhnya. Naikkan lebar, ringkaskan teks, atau minta PNG berlatar lutsinar daripada pelanggan. Untuk fail DXF sahaja bagi satu reka bentuk, <a href='/png-to-dxf-converter/'>penukar PNG ke DXF</a> ialah jalan yang lebih pendek."
      ]}
    ],
    faq: [
      ["Berapa banyak imej boleh saya tukar sekali gus?", "Tiada had buatan. Had praktikal ialah memori pelayar anda, jadi kelompok yang sangat besar atau imej yang sangat terperinci lebih selesa dibahagi kepada dua larian."],
      ["Format apa yang diterima dalam satu kelompok?", "PNG, JPG, WebP, GIF, BMP dan AVIF boleh dicampur dalam satu jatuhan. Fail SVG dilangkau dengan sebab dinyatakan kerana ia sudah vektor."],
      ["Adakah semua imej mendapat tetapan yang sama?", "Ya: warna, pelicinan, buang bintik, bertindih atau searas, buang latar belakang, tanda penjajaran dan satu lebar siap dikongsi seluruh kelompok. Imej yang perlu layanan lain jalankan berasingan."],
      ["Apa yang laporan semakan awal tunjukkan?", "Status, lapisan, laluan, nod dan ciri terkecil dalam mm bagi setiap fail, dengan amaran untuk ciri bawah 1.6 mm, garisan bawah 0.8 mm, lebih 5,000 laluan, laluan terbuka atau pendua, serta sebab fail dilangkau atau gagal."],
      ["Apa isi ZIP yang dimuat turun?", "Satu folder bagi setiap reka bentuk: SVG rata, SVG berlapis, DXF, dan SVG serta DXF bagi setiap lapisan. Nama asal dikekalkan; nama bertembung mendapat -2 dan dipetakan dalam _report.txt."],
      ["Adakah imej saya dimuat naik ke pelayan?", "Tidak. Penjejakan berlaku dalam pelayar anda, tanpa pendaftaran dan tanpa tanda air, jadi fail pelanggan kekal pada komputer anda."],
      ["Boleh saya cuba dahulu tanpa fail sendiri?", "Ya, kelompok contoh tiga reka bentuk menunjukkan tetapan, laporan semakan dan struktur ZIP sebelum anda menggunakan imej pelanggan sebenar."]
    ]
  }
};
