// Halaman panduan Bahasa Melayu; disesuaikan dengan niat carian pengguna Malaysia, bukan terjemahan harfiah.
module.exports = {
  convert: {
    title: 'Cara Tukar PNG ke SVG — Tetapan Supaya Hasilnya Kemas',
    desc: 'Tukar PNG ke SVG langkah demi langkah: pratetap, bilangan warna dan kelicinan yang sesuai untuk logo, ikon dan lukisan, serta kesilapan biasa.',
    h1: 'Cara tukar PNG ke SVG tanpa kesan jejak yang berserabut',
    lead: 'PNG ialah grid piksel; SVG pula ialah bentuk. Menukar satu kepada yang lain bermaksud menjejak piksel itu menjadi laluan, dan tetapanlah yang menentukan sama ada hasilnya logo yang kemas atau beribu tompok yang beralun. Panduan ini menyusun pilihan anda mengikut urutan.',
    crumb: 'Cara tukar PNG ke SVG',
    cta: { label: 'Buka penukar PNG ke SVG percuma', path: '/' },
    sections: [
      { h: 'Sebelum mula: bolehkah PNG anda dijejak?', p: [
        'Karya rata paling mudah dijejak: logo, ikon, klip art, tandatangan dan rajah yang hanya ada beberapa warna pejal. Foto dan kecerunan lembut pula sukar, kerana fail vektor hanya boleh menyimpan kawasan warna rata — kecerunan langit akan menjadi jalur yang ketara. Jika imej itu foto dan perlu kekal seperti foto, biarkan sahaja sebagai PNG.',
        'Mulakan dengan versi terbesar yang anda ada. Logo selebar 2000 px memberi penjejak tepi yang bersih untuk diikuti; logo yang sama pada 200 px memaksanya meneka di mana lengkung asalnya, dan tekaan itu muncul sebagai benjolan. Jika ada kotak putih di sekeliling karya, cari versi berlatar lutsinar — jika tidak, latar itu pun akan dijejak menjadi bentuk.',
      ] },
      { h: 'Lima langkah', list: [
        'Seret PNG ke penukar atau tampal dengan Ctrl+V. Tiada apa-apa dimuat naik; penjejakan berjalan dalam pelayar anda.',
        'Pilih pratetap yang sepadan dengan karya: Logo untuk tanda rata, Ilustrasi untuk kartun, Seni garisan untuk lakaran dan tandatangan, Foto untuk seni foto gaya poster.',
        'Tetapkan bilangan warna sama dengan jumlah warna rata yang benar-benar ada dalam imej. Logo dua warna yang dijejak dengan 24 warna akan mendapat lapisan hingar; kartun yang dijejak dengan 4 warna pula hilang bayangnya.',
        'Laraskan kelicinan sehingga penjuru nampak betul: lebih rendah mengekalkan penjuru tajam, lebih tinggi membulatkan tangga piksel. Gerakkan satu gelangsar pada satu masa sambil memerhati pratonton langsung.',
        'Bandingkan pada zum 200–400% dengan pemegang seret, semak bilangan nod dan saiz fail, kemudian muat turun SVG atau salin kodnya.',
      ] },
      { h: 'Tetapan mengikut jenis imej', p: [
        'Nilai permulaan ini datang daripada pratetap penukar. Anggap ia tekaan pertama, kemudian perhalus berdasarkan pratonton — angka yang betul ialah apabila tepi berhenti beralun dan perincian kecil masih kekal.',
      ], table: { cap: 'Tetapan permulaan yang disyorkan mengikut jenis PNG', cols: ['Jenis PNG', 'Pratetap', 'Warna', 'Perincian', 'Kelicinan', 'Buang bintik'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Ikon', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Ilustrasi rata', 'Ilustrasi', '12–20', '75%', '45%', '8 px²'],
        ['Seni garisan / lakaran', 'Seni garisan (Mono)', '2 (dakwat)', '85%', '35%', '4 px²'],
        ['Tandatangan', 'Mono, ambang 160', '2 (dakwat)', '85%', '55%', '3 px²'],
        ['Dokumen imbasan', 'Mono + Nyahhingar 1.5', '2 (dakwat)', '85%', '40%', '40 px²'],
        ['Foto', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Empat kesilapan yang merosakkan jejakan', list: [
        'Terlalu banyak warna. Tepi anti-alias mengandungi rona perantaraan; meminta 64 warna menukarkannya menjadi lapisan halo di sekeliling setiap bentuk. Padankan dengan palet sebenar.',
        'Melicinkan semuanya. Kelicinan tinggi mencairkan penjuru logo yang tajam dan garisan huruf yang nipis. Logo biasanya mahu 20–30%, bukan 80%.',
        'Mengabaikan bintik. Habuk, hingar gaya JPEG dan ira kertas menjadi beratus laluan kecil yang membesarkan fail dan mengganggu mesin pemotong. Naikkan Buang bintik sehingga ia hilang, kemudian berhenti — terlalu jauh dan noktah serta titik pada huruf turut hilang.',
        'Menjejak sumber yang kecil. Membesarkan favicon 64 px tidak boleh mereka perincian. Jangkakan hasil yang lembut, atau lukis semula tanda itu pada saiz lebih besar dahulu.',
      ] },
      { h: 'Semak hasil sebelum muat turun', p: [
        'Zum masuk dan lihat tiga tempat: penjuru (tajam di tempat asalnya tajam), lengkung (licin, bukan bersegi), dan lubang — bahagian dalam huruf seperti O, A dan e sepatutnya kosong, bukan terisi. Kemudian lihat angkanya: logo yang hanya perlukan beberapa ratus nod tetapi menunjukkan beberapa ribu bermaksud terlebih jejak — turunkan perincian atau bilangan warna dan jejak semula.',
        'Akhir sekali, buka SVG yang dimuat turun sekali dalam alat yang benar-benar akan anda guna — Figma, Illustrator, Inkscape, Cricut Design Space atau laman web anda. Di situlah saiz yang salah atau segi empat latar tersembunyi akan kelihatan, bukan dalam pratonton.',
      ] },
      { h: 'Bila tidak perlu menukar', p: [
        'Kekalkan PNG untuk foto, tangkapan skrin berteks kecil, dan imej yang kecerunannya ialah inti pati. Tukar apabila karya itu rata dan anda perlukannya lebih besar, lebih tajam, boleh disunting mengikut warna, atau dipotong mesin. Jika tidak pasti format mana projek anda perlukan, perbandingan PNG lawan SVG di bawah membincangkan keputusannya.',
      ] },
    ],
    faq: [
      ['Adakah menukar PNG ke SVG meningkatkan kualiti?', 'Ia tidak menambah perincian yang memang tiada, tetapi ia menghapuskan pikselasi: bentuk yang dijejak boleh diskala ke sebarang saiz tanpa kabur. PNG yang bersih dan besar memberi SVG yang bersih; PNG kecil dan kabur memberi hasil yang licin tetapi dipermudah.'],
      ['Mengapa SVG saya lebih besar daripada PNG?', 'Foto dan kecerunan memerlukan banyak bentuk, yang boleh melebihi PNG yang dimampat dengan baik. Kurangkan warna, turunkan perincian, naikkan Buang bintik, atau terima bahawa imej ini patut kekal PNG.'],
      ['Adakah teks dalam PNG saya kekal boleh disunting?', 'Tidak. Huruf dijejak sebagai garis luar, jadi ia berskala dengan sempurna tetapi bukan teks hidup. Taip semula teks penting dalam alat reka bentuk anda jika perlu menyuntingnya kemudian.'],
      ['Bolehkah saya menukar PNG berlatar lutsinar?', 'Boleh. Piksel lutsinar tidak pernah menjadi bentuk, jadi SVG mengekalkan latar tembus pandangnya. Untuk latar putih, hidupkan Buang latar dalam penukar.'],
      ['Adakah ia percuma, dan adakah fail saya dimuat naik?', 'Penukar ini percuma tanpa pendaftaran dan tanpa tera air, dan PNG dijejak sepenuhnya dalam pelayar anda — fail itu tidak pernah sampai ke pelayan.'],
    ],
    related: [
      ['PNG lawan SVG: format mana anda perlukan?', '/compare/png-vs-svg/'],
      ['Penukar logo ke SVG', '/logo-to-svg-converter/'],
      ['Penukar imej lutsinar ke SVG', '/transparent-image-to-svg-converter/'],
      ['Cara kurangkan nod SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG Lawan SVG — Yang Mana Patut Anda Guna? (Contoh)',
    desc: 'PNG lawan SVG dibandingkan secara jujur: penskalaan, saiz fail, kelutsinaran, penyuntingan dan cetakan — serta bila setiap format menang dan bila penukaran berbaloi.',
    h1: 'PNG lawan SVG: format mana yang patut anda guna?',
    lead: 'Tiada format yang “lebih baik” secara mutlak. PNG menyimpan piksel dan tiada tandingan untuk foto; SVG menyimpan bentuk dan tiada tandingan untuk logo, ikon dan apa sahaja yang mesti berskala. Pilihan yang betul bergantung pada imej itu sendiri dan di mana ia akan digunakan.',
    crumb: 'PNG lawan SVG',
    cta: { label: 'Tukar PNG ke SVG percuma', path: '/' },
    sections: [
      { h: 'Perbezaan dalam satu ayat', p: [
        'PNG ialah grid piksel berwarna bersaiz tetap: besarkannya dan piksel meregang menjadi kabur. SVG ialah senarai bentuk matematik — garisan, lengkung dan isian — yang dilukis semula oleh pelayar atau pencetak pada saiz apa pun yang anda minta, jadi ia tajam pada 16 px dan pada saiz papan iklan daripada fail yang sama.',
      ] },
      { h: 'Bersebelahan', table: { cap: 'PNG dan SVG dibandingkan pada perkara yang menentukan projek sebenar', cols: ['Ciri', 'PNG (raster)', 'SVG (vektor)'], rows: [
        ['Penskalaan', 'Kabur atau berpiksel apabila dibesarkan', 'Berskala ke sebarang saiz tanpa kehilangan'],
        ['Saiz fail', 'Membesar dengan bilangan piksel dan perincian', 'Membesar dengan kerumitan bentuk; sangat kecil untuk karya rata'],
        ['Foto', 'Cemerlang — berjuta warna, kecerunan licin', 'Lemah — kecerunan menjadi jalur rata'],
        ['Logo dan ikon', 'Perlukan eksport baharu untuk setiap saiz', 'Satu fail untuk semua saiz, selalunya beberapa KB'],
        ['Kelutsinaran', 'Ya, saluran alfa', 'Ya, ruang kosong memang lutsinar'],
        ['Penyuntingan', 'Sunting piksel dalam penyunting raster', 'Sunting bentuk dan warna dalam Figma, Illustrator, Inkscape'],
        ['Penggayaan CSS', 'Tidak boleh', 'Boleh apabila SVG diselitkan dalam halaman'],
        ['Animasi', 'Hanya sebagai APNG atau jujukan bingkai', 'Bentuk boleh dianimasikan dengan CSS atau JavaScript'],
        ['Mesin pemotong', 'Bilah tiada laluan untuk diikuti', 'Laluan tertutup ialah tepat apa yang dipotong Cricut dan laser'],
        ['Cetakan dan papan tanda', 'Perlukan asal beresolusi tinggi', 'Tidak bergantung pada resolusi pada sebarang saiz cetakan'],
      ] } },
      { h: 'Bila PNG menang', list: [
        'Foto dan karya seakan foto dengan kecerunan, bayang dan tekstur.',
        'Tangkapan skrin dan imej berteks kecil yang mesti kekal tepat piksel demi piksel.',
        'Di mana-mana SVG tidak diterima: banyak platform sosial, klien e-mel dan perisian lama masih mahukan PNG atau JPG.',
        'Imej rumit yang jejakan SVG-nya akan lebih besar daripada PNG asalnya.',
      ] },
      { h: 'Bila SVG menang', list: [
        'Logo, ikon, ilustrasi dan rajah — apa sahaja yang rata dan muncul dalam beberapa saiz.',
        'Laman web: satu fail kecil, tajam pada skrin retina, boleh diwarna semula dengan CSS.',
        'Cetakan, papan tanda, barangan dan sulaman, di mana karya sama dihasilkan dalam banyak saiz.',
        'Pemotongan dan ukiran: mesin Cricut, Silhouette, laser dan vinil memerlukan laluan vektor.',
      ] },
      { h: 'Mitos saiz fail', p: [
        '“SVG sentiasa lebih kecil” hanya benar untuk karya rata. Logo ringkas mungkin 3 KB sebagai SVG dan 80 KB sebagai PNG besar. Tetapi jejaklah foto, dan SVG boleh mencecah megabait laluan kecil sedangkan PNG kekal beberapa ratus kilobait. Kerumitan ialah penentunya: bentuk murah, piksel murah — yang mana imej anda ada lebih sedikit, itulah yang menang.',
      ] },
      { h: 'Keputusan pantas', list: [
        'Adakah ia foto atau penuh kecerunan? Kekalkan PNG (atau JPG/WebP).',
        'Adakah ia karya rata yang digunakan dalam lebih satu saiz? Guna SVG.',
        'Adakah mesin perlu memotong atau mengukirnya? SVG, tanpa perdebatan.',
        'Anda hanya ada PNG bagi karya rata? Tukarkannya — penjejakan membina semula bentuknya, dan panduan di bawah menunjukkan tetapan yang mengekalkannya kemas.',
      ] },
    ],
    faq: [
      ['Adakah SVG lebih berkualiti daripada PNG?', 'Untuk karya rata, ya dalam amalan: ia tidak pernah berpiksel. Untuk foto, PNG mengekalkan perincian yang akan diratakan oleh jejakan SVG menjadi jalur. Kualiti bergantung pada imej, bukan format semata-mata.'],
      ['Bolehkah saya jadikan PNG sebagai SVG sebenar?', 'Boleh, dengan menjejak: penukar mencari setiap kawasan warna dan melukisnya semula sebagai laluan vektor. Menamakan semula fail .png kepada .svg tidak berkesan — pikselnya masih di dalam.'],
      ['Yang mana lebih kecil, PNG atau SVG?', 'Logo dan ikon rata biasanya jauh lebih kecil sebagai SVG. Foto dan ilustrasi terperinci biasanya lebih kecil sebagai PNG. Semak kedua-dua saiz fail sebelum membuat keputusan.'],
      ['Adakah pelayar dan telefon menyokong SVG?', 'Setiap pelayar moden memaparkan SVG, dan ia standard untuk ikon dan logo web. Sesetengah platform sosial dan klien e-mel masih menolaknya — eksport PNG untuk yang itu.'],
      ['Logo saya patut PNG atau SVG?', 'Simpan fail induk sebagai SVG supaya ia berskala daripada favicon ke papan tanda, dan eksport salinan PNG pada saiz yang diminta platform tertentu.'],
    ],
    related: [
      ['Cara tukar PNG ke SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Penukar raster ke vektor', '/raster-to-vector-converter/'],
      ['Penukar SVG ke PNG', '/svg-to-png-converter/'],
      ['Cara kurangkan nod SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Cara Kurangkan Nod SVG Tanpa Merosakkan Bentuk',
    desc: 'Nod berlebihan menjadikan SVG perlahan, besar dan tidak boleh dipotong. Lima cara kurangkan nod SVG — jejak semula, permudah, bundarkan — dengan selamat.',
    h1: 'Cara kurangkan nod SVG tanpa merosakkan bentuk',
    lead: 'Setiap titik pada laluan ialah nod. Logo yang kemas hanya perlukan beberapa ratus; jejakan yang cuai boleh menghasilkan berpuluh ribu, dan fail menjadi perlahan untuk dipaparkan, menyakitkan untuk disunting dan ditolak oleh perisian pemotong. Inilah cara menurunkan bilangannya dengan selamat.',
    crumb: 'Cara kurangkan nod SVG',
    cta: { label: 'Buka pengoptimum SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Mengapa bilangan nod penting', p: [
        'Nod ialah titik sauh yang membina laluan. Pelayar mesti mengira setiap satu pada setiap paparan, penyunting menjadi perlahan apabila memilihnya, dan Cricut Design Space menolak SVG yang mempunyai lebih kira-kira 5,000 laluan. Saiz fail mengikut lengkung yang sama: setiap nod ialah nombor dalam fail, jadi mengurangkan nod separuh lebih kurang mengurangkan data laluan separuh.',
        'Matlamatnya bukan bilangan terkecil yang mungkin. Buang terlalu banyak dan lengkung menjadi bersegi, penjuru membulat dan perincian nipis runtuh. Matlamatnya ialah nod paling sedikit yang masih nampak sama pada saiz karya itu akan digunakan.',
      ] },
      { h: 'Pertama, cari di mana nod berada', p: [
        'Buka fail dalam pemapar atau penyunting SVG dan semak jumlahnya: laluan, nod dan saiz fail. Satu laluan dengan 20,000 nod menunjukkan jejakan terlebih perincian. Beratus laluan kecil menunjukkan hingar bintik. Nombor perpuluhan panjang di merata tempat menunjukkan ketepatan berlebihan. Setiap punca ada pembaikannya sendiri, jadi buat diagnosis sebelum mengoptimumkan.',
      ] },
      { h: 'Lima cara kurangkan nod, mengikut urutan', list: [
        'Jejak semula dengan warna lebih sedikit dan perincian lebih rendah. Ini tuas terbesar untuk karya berjejak: setiap lapisan warna dan setiap langkah perincian menambah laluan. Logo yang dijejak pada 8 warna berbanding 32 selalunya kehilangan kebanyakan nodnya tanpa perubahan yang kelihatan.',
        'Naikkan Buang bintik dan kelicinan semasa menjejak. Habuk dan jumbai anti-alias menjadi laluan kecil; membuangnya semasa menjejak lebih bersih daripada memadamnya kemudian.',
        'Permudah laluan sedia ada. Pemudahan laluan (dalam Inkscape, Illustrator atau pengoptimum) membuang nod yang hampir tidak mengubah lengkung. Bekerja pada salinan dan bandingkan pada zum 200%.',
        'Bundarkan ketepatan nombor. Koordinat seperti 123.456789 tiada makna yang kelihatan; dua tempat perpuluhan cukup untuk skrin dan kebanyakan cetakan. Ini mengecilkan fail tanpa membuang satu nod pun.',
        'Padam apa yang tiada siapa nampak: lapisan tersembunyi, kumpulan kosong, metadata penyunting dan bentuk yang tertutup sepenuhnya oleh bentuk lain. Menggabungkan laluan yang berkongsi isian sama juga mengurangkan overhed.',
      ] },
      { h: 'Pengoptimum, pemampat atau peminimum?', table: { cap: 'Alat pembersihan mana buat apa pada SVG anda', cols: ['Alat', 'Buang nod?', 'Bundarkan nombor?', 'Terbaik untuk'], rows: [
        ['Pengoptimum SVG', 'Secara tidak langsung, melalui pembersihan', 'Ya, dengan selamat', 'Pembersihan harian yang mengekalkan karya sama'],
        ['Pemampat SVG', 'Secara agresif, dengan kehilangan ketepatan', 'Ya, dengan keras', 'Fail terkecil yang mungkin untuk web'],
        ['Peminimum SVG', 'Tidak', 'Pilihan', 'Pembuangan ruang putih dan komen tanpa kehilangan'],
        ['Menjejak semula imej sumber', 'Ya, di sumbernya', 'Tidak berkenaan', 'Jejakan yang terlebih perincian sejak awal'],
      ] } },
      { h: 'Semak anda tidak merosakkannya', p: [
        'Bandingkan sebelum dan selepas bersebelahan pada saiz terbesar karya itu akan digunakan, kemudian sekali lagi zum pada lengkung paling ketat dan garisan paling nipis. Semak lubang pada huruf, penjuru tajam, dan mana-mana tempat dua bentuk bertemu. Jika ia akan dipotong, sahkan laluan masih tertutup dan bilangan laluan dalam had perisian mesin anda sebelum membazirkan bahan.',
      ] },
    ],
    faq: [
      ['Berapa nod sepatutnya ada pada SVG?', 'Logo ringkas: beberapa ratus. Ilustrasi terperinci: beberapa ribu. Berpuluh ribu biasanya bermaksud tetapan jejakan terlalu terperinci untuk karya itu.'],
      ['Adakah mengurangkan nod mengurangkan kualiti?', 'Hanya melepasi titik di mana nod yang dibuang benar-benar membentuk lengkung. Dibuat dengan berhati-hati, karya nampak sama pada saiz biasa — sentiasa bandingkan dalam keadaan zum sebelum menyimpan menimpa asal.'],
      ['Mengapa Cricut menolak SVG saya?', 'Design Space mempunyai had laluan (kira-kira 5,000 laluan) dan bergelut dengan fail yang sangat rumit. Jejak semula dengan warna lebih sedikit dan pembuangan bintik lebih tinggi, atau permudah laluan, kemudian muat naik semula.'],
      ['Adakah nod lebih sedikit sentiasa fail lebih kecil?', 'Hampir sentiasa, kerana setiap nod ialah teks koordinat dalam fail. Membundarkan ketepatan nombor mengecilkan fail lagi tanpa menyentuh bentuk.'],
      ['Bolehkah saya kurangkan nod tanpa imej asal?', 'Boleh. Pemudahan laluan dan pembundaran ketepatan berfungsi pada SVG itu sendiri. Menjejak semula memerlukan imej sumber tetapi biasanya memberi hasil paling kemas.'],
    ],
    related: [
      ['Pengoptimum SVG', '/svg-optimizer/'],
      ['Pemampat SVG', '/svg-compressor/'],
      ['Cara tukar PNG ke SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG lawan SVG', '/compare/png-vs-svg/'],
    ],
  },
};
