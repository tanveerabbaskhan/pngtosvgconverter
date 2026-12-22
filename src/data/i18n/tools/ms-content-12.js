// ms content-12 — pelekat, papan tanda, hiasan kek; muat turun/tetapan (distinct from id).
module.exports = {
 "text-to-svg-converter": {
  "lead": "Taip nama, papan tanda kedai atau tulisan untuk hiasan kek, dan jadikannya SVG laluan sedia potong. Huruf bertukar menjadi garis luar sebenar, jadi fail kekal sama walaupun komputer lain tiada fon anda.",
  "desc": "Teks ke SVG percuma: huruf jadi laluan potongan, guna fon sendiri, bentuk lengkung, SVG, DXF dan PNG. Tanpa muat naik.",
  "def": "Teks ke SVG bermakna setiap huruf menjadi laluan vektor, bukan tulisan hidup. Tiada elemen <text> dalam fail, jadi mesin potong, laser atau kedai cetak tidak perlu mencari fon anda atau menggantikannya dengan yang hampir sama. Untuk pelekat nama, papan tanda dan hiasan majlis, inilah bentuk paling selamat.",
  "how": [
   [
    "Taip tulisan anda",
    "Satu baris atau banyak baris: nama dan tarikh, nama kedai dan slogan. Penjajaran kiri, tengah atau kanan boleh dipilih untuk setiap susunan.",
    "Banyak baris · penjajaran",
    "pal"
   ],
   [
    "Pilih atau bawa fon sendiri",
    "Guna gaya fon sistem peranti anda, atau muatkan fail TTF, OTF, WOFF atau WOFF2 sendiri. Fail fon kekal dalam pelayar dan tidak dihantar ke mana-mana.",
    "Fon sistem · fail sendiri",
    "vec"
   ],
   [
    "Lengkung dan saiz tepat",
    "Saiz huruf, jarak huruf dan tinggi baris dilaras berasingan. Seluruh baris boleh dilengkungkan seperti gerbang, warna dipilih, dan lebar siap diberi tepat dalam sentimeter.",
    "Lengkung · lebar tepat",
    "bars:Laluan|Nod|Kaunter"
   ],
   [
    "Semak dan muat turun",
    "Laporan semakan awal menunjukkan laluan, nod, bahagian terkecil dan kaunter huruf. Kemudian muat turun SVG, DXF atau PNG, percuma tanpa tera air.",
    "SVG · DXF · PNG",
    "file:SVG|Nama"
   ]
  ],
  "why": [
   "Mengapa bukan gambar atau teks hidup",
   [
    [
     "Fon tidak hilang",
     "Huruf ialah laluan, jadi nama tidak berubah bentuk pada mesin lain."
    ],
    [
     "Sedia untuk dipotong",
     "Kimpalan menyambung huruf bersentuh, kaunter tetap terpelihara."
    ],
    [
     "Tiada yang dimuat naik",
     "Tulisan dan fon kekal dalam pelayar anda, tanpa akaun."
    ]
   ]
  ],
  "pdef": "Empat langkah: taip, pilih fon, tetapkan lebar, baca laporan sebelum muat turun. Melihat bahagian terkecil sebelum memotong menjimatkan kepingan vinil.",
  "steps": [
   [
    "Taip nama atau tulisan",
    "Untuk hiasan kek, asingkan nama dan umur atau tarikh mengikut baris. Untuk papan tanda, nama kedai besar di atas, perkhidmatan atau nombor telefon kecil di bawah.",
    "Semak ejaan sebelum muat turun: laluan tidak boleh disunting seperti teks."
   ],
   [
    "Laraskan fon dan jarak",
    "Gaya sistem atau fail sendiri. Saiz, jarak huruf dan tinggi baris ikut jarak bacaan. Fon tulisan tangan yang nipis mudah putus pada pelekat kecil.",
    "Untuk saiz kecil, fon tebal dan kemas lebih selamat daripada yang berlingkar."
   ],
   [
    "Lengkung, kimpalan atau garis luar kosong",
    "Papan bulat sesuai dengan lengkung. Nama bersambung yang mahu dikupas sekeping perlukan kimpalan. Garis luar kosong apabila hanya tepi huruf mahu dipotong.",
    "Selepas melengkung, semak sambungan huruf dalam pratonton besar."
   ],
   [
    "Beri lebar dan baca laporan",
    "Lebar siap tepat dalam inci, sentimeter atau milimeter. Laporan menunjukkan laluan, nod, bahagian terkecil dan kaunter. Kemudian muat turun SVG, DXF atau PNG.",
    "Bahagian bawah 1.6 mm atau garisan bawah 0.8 mm patut dibesarkan."
   ]
  ],
  "cdef": "Laporan dikira pada lebar siap anda. Nama yang bersih dipotong pada papan 60 cm mungkin sukar dikupas pada pelekat 8 cm. Had di bawah panduan untuk vinil dan akrilik, bukan larangan mutlak.",
  "table": {
   "cap": "Amaran laporan semakan awal dan caranya (pada saiz siap)",
   "cols": [
    "Amaran",
    "Bila muncul",
    "Penyelesaian biasa"
   ],
   "rows": [
    [
     "Bahagian terlalu kecil",
     "Bahagian lebih sempit daripada 1.6 mm",
     "Besarkan lebar atau buang titik dan lingkaran"
    ],
    [
     "Garisan nipis",
     "Garisan lebih nipis daripada 0.8 mm",
     "Guna fon lebih tebal atau potong lebih besar"
    ],
    [
     "Kaunter kecil",
     "Bahagian dalam a, 8 atau 0 sempit",
     "Besarkan saiz; garis luar kosong mungkin kehilangan tengahnya"
    ],
    [
     "Huruf terpotong berasingan",
     "Kimpalan mati dan huruf bersentuh",
     "Hidupkan kimpalan jika mahu sekeping"
    ],
    [
     "Sambungan lengkung terputus",
     "Lengkung memisahkan tulisan bersambung",
     "Kurangkan lengkung atau kekalkan baris lurus"
    ]
   ]
  },
  "bars": {
   "title": "Lebar siap biasa: label hingga papan tanda",
   "cap": "Panduan sahaja: lebar tepat ikut tempat dan jarak bacaan. Dalam alat ini lebar boleh diberi dengan tepat.",
   "rows": [
    [
     "Label botol atau balang",
     70
    ],
    [
     "Hiasan kek nama",
     120
    ],
    [
     "Papan sambutan majlis",
     450
    ],
    [
     "Papan di kaunter",
     600
    ],
    [
     "Papan tanda kedai",
     900
    ]
   ],
   "max": 900,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Huruf sebagai laluan, bukan teks hidup",
    "p": [
     "Apabila anda menghantar teks biasa, mesin orang lain mungkin memasang fon lain dan bentuk nama berubah. Di sini garis luar huruf menjadi laluan dan tiada elemen <text> tinggal. Mesin potong mengikut garisan yang anda lihat, dan kedai laser tidak perlu meminta fon.",
     "Sebaliknya juga perlu tahu: selepas muat turun, salah eja tidak boleh dibaiki dalam fail. Kembali ke alat ini dan buat semula. Nama, tarikh dan nombor telefon bacalah kuat-kuat sebelum muat turun. Seminit itu menyelamatkan sekeping vinil."
    ]
   },
   {
    "h": "Fon: sistem atau fail anda sendiri",
    "p": [
     "Alat ini bermula dengan gaya fon sistem peranti anda. Jika kedai anda ada fon tetap, muatkan TTF, OTF, WOFF atau WOFF2; fail dibaca dalam pelayar dan tidak dihantar. Ini bukan perpustakaan fon dan fon tidak dijual atau diedarkan di sini.",
     "Hak menggunakan fon tanggungjawab anda. Fon logo pelanggan atau fon majlis yang dibeli hanya dimuatkan jika anda ada hak menggunakannya. Tiada jaminan lesen, dan menukar huruf menjadi laluan tidak membatalkan syarat lesen."
    ]
   },
   {
    "h": "Baris, jarak dan lengkung gerbang",
    "p": [
     "Nama dan tarikh, nama kedai dan slogan boleh berkongsi satu fail. Saiz huruf, jarak huruf dan tinggi baris dilaras berasingan, dengan penjajaran kiri, tengah atau kanan. Papan sambutan bulat atau papan tanda melengkung boleh membengkokkan seluruh baris.",
     "Bagi tulisan bersambung seperti Arab atau Urdu, pelayar menyusun baris lurus dengan betul, tetapi lengkung boleh memutuskan sambungan huruf. Besarkan pratonton dan semak setiap sambungan; jika terputus, kurangkan lengkung atau kekalkan lurus."
    ]
   },
   {
    "h": "Kimpalan dan garis luar kosong berbeza tugas",
    "p": [
     "Dalam fon tulisan tangan huruf saling bersentuh. Kimpalan menyatukan bahagian bersentuh menjadi satu bentuk supaya nama dikupas sekeping. Kaunter dalam a, 8 dan 0 tetap terpelihara dan tidak terisi.",
     "Garis luar kosong memotong tepi huruf sahaja, sesuai untuk diwarnakan atau papan ringan. Tetapi ia tidak membina jambatan stensil. Bahagian tengah boleh jatuh selepas dipotong, jadi semak saiz kaunter dalam laporan."
    ]
   },
   {
    "h": "Lebar tepat dan semakan sebelum potong",
    "p": [
     "Lebar siap boleh diberi tepat dalam inci, sentimeter atau milimeter supaya papan muat di tempatnya. Warna membantu membayangkan vinil putih, emas atau hitam pada latar. SVG untuk mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan kepada pelanggan.",
     "Laporan menunjukkan bilangan laluan dan nod, bahagian terkecil dan kaunter. Bahagian bawah 1.6 mm sukar dikupas, garisan bawah 0.8 mm boleh putus semasa potong. Ini panduan: vinil tebal dan akrilik lebih tahan, filem nipis kurang."
    ]
   },
   {
    "h": "Masalah biasa dan penyelesaian terus",
    "p": [
     "Kebanyakan masalah datang daripada fon terlalu nipis atau saiz terlalu tergesa-gesa:"
    ],
    "list": [
     "Titik dan lingkaran hilang semasa potong: besarkan lebar atau guna fon lebih tebal, jangan abaikan amaran bahagian kecil.",
     "Nama bersambung terkupas berkeping-keping: hidupkan kimpalan supaya huruf bersentuh menjadi satu bentuk.",
     "Tengah huruf kosong jatuh: jambatan tidak dibina di sini; kekalkan huruf berisi atau buat stensil dalam <a href='/image-to-stencil-generator/'>penjana stensil</a>.",
     "Sambungan Arab terputus pada lengkung: kurangkan lengkung dan semak pratonton besar; baris lurus paling selamat.",
     "Bentuk berubah pada mesin lain: hantar SVG atau DXF, bukan tangkapan skrin; laluan sama di mana-mana.",
     "Warna tidak sama: warna hanya pratonton; warna sebenar datang daripada vinil atau akrilik anda."
    ]
   },
   {
    "h": "Percuma, peribadi, dan alat sebelah",
    "p": [
     "Semuanya berlaku dalam pelayar: tulisan, fon dan fail siap tidak dimuat naik. Tiada pendaftaran, tiada tera air. Nama pelanggan atau nama kedai kekal pada peranti anda.",
     "Jika gambar atau logo juga mahu dipotong di sebelah tulisan, tukarkannya dalam <a href='/'>penukar utama PNG ke SVG</a>. Lapisan mengikut warna ada dalam <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>, saiz Cricut dalam <a href='/png-to-svg-for-cricut/'>panduan Cricut</a>. Papan nama untuk diwarnakan dibuat oleh <a href='/image-to-stencil-generator/'>penjana stensil</a> dengan jambatan sekali."
    ]
   }
  ],
  "faq": [
   [
    "Bolehkah nama dibaiki selepas muat turun?",
    "Tidak. Fail mengandungi laluan, bukan teks boleh sunting. Baiki tulisan dalam alat ini dan muat turun semula; sebagai ganti, bentuk tidak bergantung pada fon orang lain."
   ],
   [
    "Adakah fon saya dimuat naik?",
    "Tidak. TTF, OTF, WOFF atau WOFF2 dibaca dalam pelayar sahaja. Tiada perpustakaan fon dan tiada jaminan lesen; hak penggunaan mesti ada pada anda."
   ],
   [
    "Adakah kimpalan mengisi kaunter huruf?",
    "Tidak. Kimpalan hanya menyambung bahagian bersentuh. Kaunter dalam a, 8 dan 0 kekal dan dikira dalam laporan."
   ],
   [
    "Tulisan Arab boleh dilengkungkan?",
    "Baris lurus disusun pelayar dengan betul. Lengkung boleh memutuskan sambungan, jadi semak pratonton besar dan kurangkan bengkok jika perlu."
   ],
   [
    "Fail mana untuk apa?",
    "SVG untuk kebanyakan mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan. Ketiga-tiganya daripada reka bentuk yang sama."
   ],
   [
    "Lebar dalam unit apa?",
    "Inci, sentimeter atau milimeter. Laporan mengira bahagian terkecil dan garisan nipis pada lebar siap itu."
   ],
   [
    "Betulkah percuma?",
    "Ya: tanpa pendaftaran, muat naik atau tera air. Kerja berlaku dalam pelayar anda, tulisan kekal dengan anda."
   ]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Muatkan gambar atau logo dan dapatkan stensil selapis yang bahagian tengahnya dipegang jambatan. Muat turun SVG, DXF atau PNG, dan untuk saiz besar PDF berpetak dengan pertindihan dan tanda penjajaran.",
  "desc": "Penjana stensil percuma: satu lapisan dengan jambatan, SVG, DXF, PNG dan PDF berpetak A4. Tanpa muat naik atau pendaftaran.",
  "def": "Stensil ialah sekeping kepingan yang dipotong supaya warna boleh melaluinya. Kesukaran utamanya bahagian tengah yang terasing, seperti dalam 0 atau a: tanpa jambatan ia jatuh. Alat ini mencari pulau seperti itu dan membina jambatan sendiri supaya kepingan kekal sekeping.",
  "how": [
   [
    "Muatkan gambar",
    "Logo, tulisan, siluet atau lukisan garisan yang jelas. Gambar rata berkontras kuat memberi stensil terbaik; foto kabur tidak memberi tepi bersih.",
    "Gambar rata · kontras kuat",
    "pal"
   ],
   [
    "Tetapkan ambang dan pembersihan",
    "Ambang menentukan apa yang kekal hitam. Naikkan kontras, songsangkan jika perlu, buang bintik kecil dan licinkan tepi supaya mata pisau tidak tersangkut.",
    "Ambang · buang bintik",
    "vec"
   ],
   [
    "Bina jambatan",
    "Alat mengira pulau dan menunjukkan bilangan sebelum dan selepas jambatan. Lebar jambatan boleh diubah dalam milimeter atau jambatan dimatikan terus.",
    "Jambatan · kiraan sebelum selepas",
    "bars:Pulau|Jambatan|Lebar"
   ],
   [
    "Saiz dan muat turun",
    "Beri lebar tepat dan muat turun SVG, DXF atau PNG. Untuk papan besar buat PDF berpetak A4 atau Letter dengan pertindihan dan tanda penjajaran.",
    "SVG · DXF · PDF berpetak",
    "file:SVG|Stensil"
   ]
  ],
  "why": [
   "Mengapa lebih mudah daripada jambatan tangan",
   [
    [
     "Tengah tidak jatuh",
     "Pulau dicari sendiri, jambatan dibina dengan kiraan sebelum dan selepas."
    ],
    [
     "Saiz besar boleh dicetak",
     "PDF berpetak: pertindihan, tanda penjajaran dan pembaris 50 mm."
    ],
    [
     "Gambar kekal dengan anda",
     "Semuanya dalam pelayar: tanpa muat naik atau pendaftaran."
    ]
   ]
  ],
  "pdef": "Empat langkah: muatkan gambar, tetapkan ambang, semak jambatan, muat turun pada lebar yang dikehendaki. Mengira pulau sebelum memotong ialah teras stensil.",
  "steps": [
   [
    "Pilih gambar bersih",
    "Logo, siluet atau lukisan garisan tebal. Monogram, tanda kedai dan corak sesuai. HEIC tidak disokong: jadikan JPG atau PNG dahulu.",
    "Siluet gelap atas latar putih memberi hasil paling bersih."
   ],
   [
    "Ambang dan pembersihan",
    "Letakkan ambang supaya bentuk utuh dan kotoran latar tidak masuk. Kontras naik, songsang jika perlu, buang bintik dan licinkan tepi.",
    "Mulakan dengan pratetap tatu, semburan atau kraf, kemudian betulkan dengan tangan."
   ],
   [
    "Semak pulau dan jambatan",
    "Laporan menunjukkan berapa kepingan terasing ada dan berapa tinggal selepas jambatan. Lebar dalam milimeter biar kepingan kukuh tanpa memberatkan reka bentuk.",
    "Sebelum mematikan jambatan, tanya: tengahnya berpaut pada apa?"
   ],
   [
    "Lebar dan fail",
    "Beri lebar siap. Kerja kecil SVG, DXF atau PNG; papan besar PDF berpetak A4 atau Letter berlabel halaman dan tanda penjajaran.",
    "Selepas cetak, ukur pembaris 50 mm untuk sahkan skala."
   ]
  ],
  "cdef": "Semakan dibuat pada lebar siap: pulau, jambatan, bahagian terkecil dan amaran garisan nipis. Jambatan yang kukuh pada papan 60 cm boleh memberatkan stensil kecil.",
  "table": {
   "cap": "Amaran laporan dan caranya",
   "cols": [
    "Amaran",
    "Bila muncul",
    "Penyelesaian biasa"
   ],
   "rows": [
    [
     "Pulau masih tinggal",
     "Selepas jambatan masih ada kepingan terasing",
     "Hidupkan jambatan atau lebarkan"
    ],
    [
     "Jambatan nipis",
     "Lebar tidak cukup untuk kepingan anda",
     "Besarkan lebar jambatan dalam milimeter"
    ],
    [
     "Garisan nipis",
     "Garisan terlalu nipis untuk potong dan warna",
     "Besarkan saiz atau tebalkan garisan asal"
    ],
    [
     "Bintik masih ada",
     "Kotoran kecil latar masuk ke reka bentuk",
     "Kuatkan buang bintik atau betulkan ambang"
    ],
    [
     "Tepi terputus",
     "Kontras lemah memutuskan bentuk di beberapa tempat",
     "Naikkan kontras atau guna gambar lebih bersih"
    ]
   ]
  },
  "bars": {
   "title": "Lebar stensil biasa: tatu hingga papan tanda",
   "cap": "Panduan: lebar ikut permukaan dan jarak melihat. Saiz besar dibahagi PDF berpetak mengikut halaman.",
   "rows": [
    [
     "Garis panduan tatu",
     80
    ],
    [
     "Mug atau botol",
     90
    ],
    [
     "Beg atau baju-T",
     220
    ],
    [
     "Dinding",
     400
    ],
    [
     "Papan tanda kedai",
     600
    ]
   ],
   "max": 600,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Satu lapisan, tengah tidak jatuh",
    "p": [
     "Masalah lama stensil: tengah 0, 8 atau a terasing selepas dipotong dan warna memenuhi tempat yang patut kekal bersih. Alat ini mencari pulau itu dan menyambungnya ke bentuk utama dengan jambatan nipis. Warna akan meninggalkan garisan halus, tetapi huruf boleh dibaca dan kepingan kekal sekeping.",
     "Ini stensil selapis, bukan beberapa warna berlapis. Jika perlu tona dan lapisan, itu kerja <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>. Di sini matlamatnya satu kepingan, satu warna, tiada bahagian jatuh."
    ]
   },
   {
    "h": "Memilih gambar dan ambang",
    "p": [
     "Stensil terbaik datang daripada gambar rata berkontras kuat: logo hitam atas putih, siluet garisan tebal, monogram. Ambang menentukan apa yang dipotong. Terlalu tinggi menghilangkan garisan cerah, terlalu rendah menarik kotoran latar masuk.",
     "Kontras membersihkan tepi, songsangan menukar bahagian dipotong dan ditinggalkan. Buang bintik menghapuskan kotoran kecil, pelicinan mengurangkan gerigi tepi. Ini bukan penambah baik AI: foto kabur tidak menjadi logo bersih. HEIC juga tidak disokong."
    ]
   },
   {
    "h": "Jambatan: kiraan sebelum selepas dan lebar",
    "p": [
     "Alat mengira pulau dahulu, membina jambatan, kemudian mengira semula supaya nampak berapa kepingan telah bersambung. Lebar jambatan diberi dalam milimeter. Nipis nampak ringan tetapi kepingan lemah; lebar kukuh tetapi garisan warna lebih ketara. Kertas dan kepingan nipis biar lebar, mylar tebal boleh nipis.",
     "Jambatan boleh dimatikan jika kepingan terasing memang mahu diletak dengan tangan. Tetapi tengah akan jatuh, jadi lihat kiraan pulau dahulu. Stensil nama mudah dimulakan dengan <a href='/text-to-svg-converter/'>teks ke SVG</a>, kemudian gambar tulisan dibawa ke sini."
    ]
   },
   {
    "h": "Pratetap: tatu, semburan dan kraf",
    "p": [
     "Tiga pratetap mempercepat permulaan. Tatu cenderung garisan nipis bersih, semburan jambatan lebar dan kepingan kukuh, kraf seimbang untuk kertas dan vinil. Ini bukan sihir: selepas pratetap betulkan ambang dan lebar jambatan ikut saiz anda.",
     "Lebar siap diberi tepat, jadi gambar sama boleh jadi corak kecil pada mug dan corak besar pada dinding. Pada saiz kecil awasi amaran garisan nipis: garisan yang elok pada papan boleh tertutup warna dalam saiz mini."
    ]
   },
   {
    "h": "Fail dan cetakan besar berpetak",
    "p": [
     "SVG untuk mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan. Jika reka bentuk lebih besar daripada halaman pencetak, seperti papan tanda atau dinding, buat PDF berpetak. Pada A4 atau Letter reka bentuk dibahagi dengan pertindihan, halaman berlabel dan tanda penjajaran supaya garisan tidak lari semasa dicantum.",
     "PDF juga ada pembaris 50 mm. Selepas cetak ukurlah: jika bukan tepat 50 mm, pencetak telah mengubah skala dan cetakan saiz sebenar mesti dipilih sebelum mencantum. Satu semakan menyelamatkan saiz seluruh papan."
    ]
   },
   {
    "h": "Masalah biasa dan penyelesaian terus",
    "p": [
     "Kebanyakan masalah stensil datang daripada pembersihan gambar atau lebar jambatan:"
    ],
    "list": [
     "Tengah huruf jatuh: hidupkan jambatan dan turunkan kiraan pulau hampir sifar.",
     "Warna menyusup bawah jambatan: jambatan nipis atau kepingan terangkat; lebarkan dan tekan kepingan.",
     "Bintik kecil turut terpotong: kuatkan buang bintik atau betulkan ambang.",
     "Tepi bergerigi: tambah pelicinan dan mulakan dengan gambar lebih besar dan bersih.",
     "Papan cetakan lebih kecil: ukur pembaris 50 mm dan cetak semula pada skala 100%.",
     "Foto tidak menjadi bersih: alat selapis, bukan AI; tukarkan dahulu kepada siluet hitam putih."
    ]
   },
   {
    "h": "Percuma, peribadi, dan alat sebelah",
    "p": [
     "Gambar kekal dalam pelayar: tanpa muat naik atau pendaftaran. Logo pelanggan atau monogram tidak keluar dari peranti anda.",
     "Stensil nama mulakan dengan <a href='/text-to-svg-converter/'>teks ke SVG</a>. DXF sahaja dalam <a href='/png-to-dxf-converter/'>penukar PNG ke DXF</a>, warna berlapis dalam <a href='/layered-svg-maker/'>pembuat lapisan</a>, gambar biasa menjadi vektor dalam <a href='/'>penukar utama</a>. Setiap alat ada tugasnya; stensil menyerahkan sekeping kepingan berjambatan."
    ]
   }
  ],
  "faq": [
   [
    "Foto boleh jadi stensil?",
    "Gambar rata berkontras kuat boleh. Foto sebenar banyak tona dan alat ini selapis, bukan AI; tukarkan dahulu kepada siluet hitam putih."
   ],
   [
    "Jambatan boleh dimatikan?",
    "Boleh, dan lebar boleh diubah dalam milimeter. Tanpa jambatan tengah akan jatuh, jadi lihat kiraan pulau dalam laporan dahulu."
   ],
   [
    "Papan besar dicetak bagaimana?",
    "PDF berpetak membahagi reka bentuk kepada A4 atau Letter dengan pertindihan, label dan tanda penjajaran. Cantumkan, potong, dan sahkan pembaris 50 mm dahulu."
   ],
   [
    "Pratetap mana untuk tatu?",
    "Pratetap tatu untuk garisan nipis bersih. Ambang dan saiz tetap semak ikut lukisan; alat membuat garis panduan, bukan nasihat kulit."
   ],
   [
    "HEIC boleh?",
    "Tidak, HEIC tidak disokong. Tukarkan foto telefon kepada JPG atau PNG dan muatkan itu."
   ],
   [
    "Songsangan buat apa?",
    "Menukar bahagian dipotong dan ditinggalkan. Untuk lukisan cerah atas latar gelap, songsangan memberi kepingan yang betul."
   ],
   [
    "Gambar dimuat naik ke mana?",
    "Tidak ke mana-mana. Semua dikira dalam pelayar, tanpa pendaftaran. SVG, DXF, PNG atau PDF siap dimuat turun terus ke peranti."
   ]
  ]
 }
};
