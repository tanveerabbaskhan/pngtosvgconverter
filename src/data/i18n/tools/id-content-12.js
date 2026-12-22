// id content-12 — stiker label kemasan, UMKM, papan nama; unduh/pengaturan (distinct from ms).
module.exports = {
 "text-to-svg-converter": {
  "lead": "Ketik nama brand, papan nama toko, atau tulisan untuk topper kue, lalu ubah menjadi SVG jalur siap potong. Huruf menjadi garis luar asli, sehingga berkas tetap sama meski komputer lain tidak punya fon Anda.",
  "desc": "Teks ke SVG gratis: huruf jadi jalur potong, pakai fon sendiri, bentuk melengkung, SVG, DXF, PNG. Tanpa unggah.",
  "def": "Teks ke SVG berarti setiap huruf menjadi jalur vektor, bukan tulisan hidup. Tidak ada elemen <text> di berkas, jadi mesin potong, laser, atau percetakan tidak perlu mencari fon Anda atau menggantinya dengan yang mirip. Untuk stiker label kemasan, gantungan kunci akrilik, dan papan nama UMKM, bentuk ini paling aman.",
  "how": [
   [
    "Ketik tulisan Anda",
    "Satu baris atau banyak baris: nama dan tanggal, nama toko dan slogan. Rata kiri, tengah, atau kanan dapat dipilih.",
    "Banyak baris · perataan",
    "pal"
   ],
   [
    "Pilih atau bawa fon sendiri",
    "Pakai gaya fon sistem perangkat, atau muat berkas TTF, OTF, WOFF, atau WOFF2 milik Anda. Berkas fon tetap di peramban dan tidak dikirim ke mana pun.",
    "Fon sistem · berkas sendiri",
    "vec"
   ],
   [
    "Lengkungan dan ukuran pas",
    "Ukuran huruf, jarak antarhuruf, dan tinggi baris diatur terpisah. Seluruh baris dapat dilengkungkan, warna dipilih, dan lebar jadi diberikan persis dalam sentimeter.",
    "Melengkung · lebar persis",
    "bars:Jalur|Node|Ruang dalam"
   ],
   [
    "Periksa lalu unduh",
    "Laporan praperiksa menampilkan jalur, node, bagian terkecil, dan ruang dalam huruf. Lalu unduh SVG, DXF, atau PNG, gratis tanpa tanda air.",
    "SVG · DXF · PNG",
    "file:SVG|Nama brand"
   ]
  ],
  "why": [
   "Kenapa bukan gambar atau teks hidup",
   [
    [
     "Fon tidak hilang",
     "Huruf berupa jalur, jadi nama tidak berubah bentuk di mesin lain."
    ],
    [
     "Siap dipotong",
     "Penyatuan menyambung huruf yang bersentuhan, ruang dalam tetap terjaga."
    ],
    [
     "Tidak ada yang diunggah",
     "Tulisan dan fon tetap di peramban Anda, tanpa akun."
    ]
   ]
  ],
  "pdef": "Empat langkah: ketik, pilih fon, tetapkan lebar, baca laporan sebelum mengunduh. Melihat bagian terkecil sebelum memotong menghemat lembar vinil.",
  "steps": [
   [
    "Ketik nama atau tulisan",
    "Untuk topper kue, pisahkan nama dan umur atau tanggal per baris. Untuk papan nama, nama toko besar di atas, layanan atau nomor WA kecil di bawah.",
    "Periksa ejaan sebelum mengunduh: jalur tidak dapat disunting seperti teks."
   ],
   [
    "Atur fon dan jarak",
    "Gaya sistem atau berkas sendiri. Ukuran, jarak huruf, dan tinggi baris mengikuti jarak baca. Fon tulisan tangan yang tipis mudah putus pada stiker kecil.",
    "Untuk ukuran kecil, fon tebal dan rapi lebih aman daripada yang berlekuk."
   ],
   [
    "Lengkungan, penyatuan, atau garis luar kosong",
    "Papan bundar cocok dilengkungkan. Nama bersambung yang ingin dikupas selembar perlu penyatuan. Garis luar kosong bila hanya tepi huruf yang dipotong.",
    "Setelah melengkungkan, periksa sambungan huruf pada pratinjau besar."
   ],
   [
    "Beri lebar dan baca laporan",
    "Lebar jadi persis dalam inci, sentimeter, atau milimeter. Laporan menampilkan jalur, node, bagian terkecil, dan ruang dalam. Lalu unduh SVG, DXF, atau PNG.",
    "Bagian di bawah 1,6 mm atau garis di bawah 0,8 mm sebaiknya dibesarkan."
   ]
  ],
  "cdef": "Laporan dihitung pada lebar jadi Anda. Nama yang bersih dipotong pada papan 60 cm bisa sulit dikupas pada stiker 8 cm. Batas di bawah panduan untuk vinil dan akrilik, bukan larangan mutlak.",
  "table": {
   "cap": "Peringatan laporan praperiksa dan caranya (pada ukuran jadi)",
   "cols": [
    "Peringatan",
    "Kapan muncul",
    "Solusi umum"
   ],
   "rows": [
    [
     "Bagian terlalu kecil",
     "Bagian lebih sempit dari 1,6 mm",
     "Besarkan lebar atau buang titik dan lekukan"
    ],
    [
     "Garis tipis",
     "Garis lebih tipis dari 0,8 mm",
     "Pakai fon lebih tebal atau potong lebih besar"
    ],
    [
     "Ruang dalam kecil",
     "Bagian dalam a, 8, atau 0 sempit",
     "Besarkan ukuran; garis luar kosong bisa kehilangan tengahnya"
    ],
    [
     "Huruf terpotong terpisah",
     "Penyatuan mati dan huruf bersentuhan",
     "Nyalakan penyatuan bila ingin selembar"
    ],
    [
     "Sambungan lengkungan putus",
     "Lengkungan memisahkan tulisan bersambung",
     "Kurangi lengkungan atau biarkan baris lurus"
    ]
   ]
  },
  "bars": {
   "title": "Lebar jadi yang umum: label sampai papan nama",
   "cap": "Panduan saja: lebar persis mengikuti tempat dan jarak baca. Di alat ini lebar dapat diberikan dengan persis.",
   "rows": [
    [
     "Label botol atau toples",
     70
    ],
    [
     "Topper kue nama",
     120
    ],
    [
     "Papan sambutan acara",
     450
    ],
    [
     "Papan di meja kasir",
     600
    ],
    [
     "Papan nama toko",
     900
    ]
   ],
   "max": 900,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Huruf sebagai jalur, bukan teks hidup",
    "p": [
     "Bila Anda mengirim teks biasa, mesin orang lain bisa memasang fon lain dan bentuk nama berubah. Di sini garis luar huruf menjadi jalur dan tidak ada elemen <text> tersisa. Mesin potong mengikuti garis yang Anda lihat, dan jasa laser tidak perlu meminta fon.",
     "Sisi sebaliknya juga perlu tahu: sesudah mengunduh, salah ketik tidak dapat diperbaiki di berkas. Kembali ke alat ini dan buat ulang. Nama, tanggal, dan nomor WA bacalah keras-keras sebelum mengunduh. Semenit itu menyelamatkan selembar vinil."
    ]
   },
   {
    "h": "Fon: sistem atau berkas Anda sendiri",
    "p": [
     "Alat ini mulai dari gaya fon sistem perangkat Anda. Bila usaha Anda punya fon tetap, muat TTF, OTF, WOFF, atau WOFF2; berkas dibaca di peramban dan tidak dikirim. Ini bukan perpustakaan fon dan fon tidak dijual atau dibagikan di sini.",
     "Hak memakai fon tanggung jawab Anda. Fon logo pelanggan atau fon acara yang dibeli hanya dimuat bila Anda punya hak memakainya. Tidak ada jaminan lisensi, dan mengubah huruf menjadi jalur tidak membatalkan syarat lisensi."
    ]
   },
   {
    "h": "Baris, jarak, dan lengkungan",
    "p": [
     "Nama dan tanggal, nama toko dan slogan dapat berbagi satu berkas. Ukuran huruf, jarak huruf, dan tinggi baris diatur terpisah, dengan rata kiri, tengah, atau kanan. Papan sambutan bundar atau papan nama melengkung dapat membengkokkan seluruh baris.",
     "Untuk tulisan bersambung seperti Arab atau Urdu, peramban menyusun baris lurus dengan benar, tetapi lengkungan dapat memutus sambungan huruf. Besarkan pratinjau dan periksa tiap sambungan; bila putus, kurangi lengkungan atau biarkan lurus."
    ]
   },
   {
    "h": "Penyatuan dan garis luar kosong beda tugas",
    "p": [
     "Pada fon tulisan tangan huruf saling bersentuhan. Penyatuan menggabungkan bagian yang bersentuhan menjadi satu bentuk agar nama dikupas selembar. Ruang dalam a, 8, dan 0 tetap terjaga dan tidak terisi.",
     "Garis luar kosong memotong tepi huruf saja, cocok untuk diwarnai atau papan ringan. Tetapi ia tidak membangun jembatan stensil. Bagian tengah dapat jatuh sesudah dipotong, jadi periksa ukuran ruang dalam di laporan."
    ]
   },
   {
    "h": "Lebar persis dan pemeriksaan sebelum potong",
    "p": [
     "Lebar jadi dapat diberikan persis dalam inci, sentimeter, atau milimeter agar papan pas di tempatnya. Warna membantu membayangkan vinil putih, emas, atau hitam di latar. SVG untuk mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan ke pelanggan.",
     "Laporan menampilkan jumlah jalur dan node, bagian terkecil, dan ruang dalam. Bagian di bawah 1,6 mm sulit dikupas, garis di bawah 0,8 mm dapat putus saat dipotong. Ini panduan: vinil tebal dan akrilik lebih tahan, film tipis kurang."
    ]
   },
   {
    "h": "Masalah umum dan solusi langsung",
    "p": [
     "Kebanyakan masalah datang dari fon terlalu tipis atau ukuran terlalu terburu-buru:"
    ],
    "list": [
     "Titik dan lekukan hilang saat dipotong: besarkan lebar atau pakai fon lebih tebal, jangan abaikan peringatan bagian kecil.",
     "Nama bersambung terkupas berkeping-keping: nyalakan penyatuan agar huruf yang bersentuhan menjadi satu bentuk.",
     "Tengah huruf kosong jatuh: jembatan tidak dibangun di sini; biarkan huruf berisi atau buat stensil di <a href='/image-to-stencil-generator/'>pembuat stensil</a>.",
     "Sambungan Arab putus di lengkungan: kurangi lengkungan dan periksa pratinjau besar; baris lurus paling aman.",
     "Bentuk berubah di mesin lain: kirim SVG atau DXF, bukan tangkapan layar; jalur sama di mana pun.",
     "Warna tidak sama: warna hanya pratinjau; warna asli datang dari vinil atau akrilik Anda."
    ]
   },
   {
    "h": "Gratis, pribadi, dan alat sebelah",
    "p": [
     "Semua terjadi di peramban: tulisan, fon, dan berkas jadi tidak diunggah. Tanpa pendaftaran, tanpa tanda air. Nama pelanggan atau nama toko tetap di perangkat Anda.",
     "Bila gambar atau logo juga ingin dipotong di sebelah tulisan, ubah di <a href='/'>pengubah utama PNG ke SVG</a>. Lapisan per warna ada di <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>, ukuran Cricut di <a href='/png-to-svg-for-cricut/'>panduan Cricut</a>. Papan nama untuk diwarnai dibuat <a href='/image-to-stencil-generator/'>pembuat stensil</a> lengkap dengan jembatan."
    ]
   }
  ],
  "faq": [
   [
    "Bisakah nama diperbaiki sesudah mengunduh?",
    "Tidak. Berkas berisi jalur, bukan teks yang dapat disunting. Perbaiki tulisan di alat ini dan unduh ulang; sebagai gantinya bentuk tidak bergantung pada fon orang lain."
   ],
   [
    "Apakah fon saya diunggah?",
    "Tidak. TTF, OTF, WOFF, atau WOFF2 dibaca di peramban saja. Tidak ada perpustakaan fon dan tidak ada jaminan lisensi; hak pakai harus ada pada Anda."
   ],
   [
    "Apakah penyatuan mengisi ruang dalam huruf?",
    "Tidak. Penyatuan hanya menyambung bagian yang bersentuhan. Ruang dalam a, 8, dan 0 tetap ada dan dihitung di laporan."
   ],
   [
    "Tulisan Arab dapat dilengkungkan?",
    "Baris lurus disusun peramban dengan benar. Lengkungan dapat memutus sambungan, jadi periksa pratinjau besar dan kurangi bengkokan bila perlu."
   ],
   [
    "Berkas mana untuk apa?",
    "SVG untuk kebanyakan mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan. Ketiganya dari desain yang sama."
   ],
   [
    "Lebar dalam satuan apa?",
    "Inci, sentimeter, atau milimeter. Laporan menghitung bagian terkecil dan garis tipis pada lebar jadi itu."
   ],
   [
    "Benarkah gratis?",
    "Ya: tanpa pendaftaran, unggahan, atau tanda air. Pekerjaan terjadi di peramban Anda, tulisan tetap bersama Anda."
   ]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Muat gambar atau logo dan dapatkan stensil satu lapis yang bagian tengahnya dipegang jembatan. Unduh SVG, DXF, atau PNG, dan untuk ukuran besar PDF berpetak dengan tumpang tindih dan tanda perataan.",
  "desc": "Pembuat stensil gratis: satu lapis dengan jembatan, SVG, DXF, PNG, dan PDF berpetak A4. Tanpa unggah atau pendaftaran.",
  "def": "Stensil adalah selembar bahan yang dipotong agar warna dapat melewatinya. Kesulitan utamanya bagian tengah yang terpisah, seperti di dalam 0 atau a: tanpa jembatan ia jatuh. Alat ini mencari pulau seperti itu dan membangun jembatan sendiri agar lembaran tetap selembar.",
  "how": [
   [
    "Muat gambar",
    "Logo, tulisan, siluet, atau gambar garis yang jelas. Gambar rata berkontras kuat memberi stensil terbaik; foto buram tidak memberi tepi bersih.",
    "Gambar rata · kontras kuat",
    "pal"
   ],
   [
    "Tetapkan ambang dan pembersihan",
    "Ambang menentukan apa yang tetap hitam. Naikkan kontras, balik bila perlu, buang bintik kecil, dan haluskan tepi agar mata pisau tidak tersangkut.",
    "Ambang · buang bintik",
    "vec"
   ],
   [
    "Bangun jembatan",
    "Alat menghitung pulau dan menampilkan jumlah sebelum dan sesudah jembatan. Lebar jembatan dapat diubah dalam milimeter atau jembatan dimatikan sama sekali.",
    "Jembatan · hitungan sebelum sesudah",
    "bars:Pulau|Jembatan|Lebar"
   ],
   [
    "Ukuran dan unduhan",
    "Beri lebar persis dan unduh SVG, DXF, atau PNG. Untuk papan besar buat PDF berpetak A4 atau Letter dengan tumpang tindih dan tanda perataan.",
    "SVG · DXF · PDF berpetak",
    "file:SVG|Stensil"
   ]
  ],
  "why": [
   "Kenapa lebih mudah daripada jembatan manual",
   [
    [
     "Tengah tidak jatuh",
     "Pulau dicari sendiri, jembatan dibangun dengan hitungan sebelum dan sesudah."
    ],
    [
     "Ukuran besar dapat dicetak",
     "PDF berpetak: tumpang tindih, tanda perataan, dan penggaris 50 mm."
    ],
    [
     "Gambar tetap bersama Anda",
     "Semua di peramban: tanpa unggah atau pendaftaran."
    ]
   ]
  ],
  "pdef": "Empat langkah: muat gambar, tetapkan ambang, periksa jembatan, unduh pada lebar yang diinginkan. Menghitung pulau sebelum memotong adalah inti stensil.",
  "steps": [
   [
    "Pilih gambar bersih",
    "Logo, siluet, atau gambar garis tebal. Monogram, tanda toko, dan corak cocok. HEIC tidak didukung: jadikan JPG atau PNG dulu.",
    "Siluet gelap di latar putih memberi hasil paling bersih."
   ],
   [
    "Ambang dan pembersihan",
    "Letakkan ambang agar bentuk utuh dan kotoran latar tidak masuk. Kontras naik, balik bila perlu, buang bintik, dan haluskan tepi.",
    "Mulai dari preset tato, semprot, atau kerajinan, lalu betulkan manual."
   ],
   [
    "Periksa pulau dan jembatan",
    "Laporan menampilkan berapa keping terpisah ada dan berapa tersisa sesudah jembatan. Lebar dalam milimeter biar lembaran kokoh tanpa memberatkan desain.",
    "Sebelum mematikan jembatan, tanya: tengahnya berpaut pada apa?"
   ],
   [
    "Lebar dan berkas",
    "Beri lebar jadi. Pekerjaan kecil SVG, DXF, atau PNG; papan besar PDF berpetak A4 atau Letter berlabel halaman dan tanda perataan.",
    "Sesudah mencetak, ukur penggaris 50 mm untuk memastikan skala."
   ]
  ],
  "cdef": "Pemeriksaan dibuat pada lebar jadi: pulau, jembatan, bagian terkecil, dan peringatan garis tipis. Jembatan yang kokoh pada papan 60 cm dapat memberatkan stensil kecil.",
  "table": {
   "cap": "Peringatan laporan dan caranya",
   "cols": [
    "Peringatan",
    "Kapan muncul",
    "Solusi umum"
   ],
   "rows": [
    [
     "Pulau masih tersisa",
     "Sesudah jembatan masih ada keping terpisah",
     "Nyalakan jembatan atau lebarkan"
    ],
    [
     "Jembatan tipis",
     "Lebar tidak cukup untuk lembaran Anda",
     "Besarkan lebar jembatan dalam milimeter"
    ],
    [
     "Garis tipis",
     "Garis terlalu tipis untuk potong dan warna",
     "Besarkan ukuran atau tebalkan garis asli"
    ],
    [
     "Bintik masih ada",
     "Kotoran kecil latar masuk ke desain",
     "Kuatkan buang bintik atau betulkan ambang"
    ],
    [
     "Tepi terputus",
     "Kontras lemah memutus bentuk di beberapa tempat",
     "Naikkan kontras atau pakai gambar lebih bersih"
    ]
   ]
  },
  "bars": {
   "title": "Lebar stensil yang umum: tato sampai papan nama",
   "cap": "Panduan: lebar mengikuti permukaan dan jarak melihat. Ukuran besar dibagi PDF berpetak per halaman.",
   "rows": [
    [
     "Garis panduan tato",
     80
    ],
    [
     "Mug atau botol",
     90
    ],
    [
     "Tas atau kaus",
     220
    ],
    [
     "Dinding",
     400
    ],
    [
     "Papan nama toko",
     600
    ]
   ],
   "max": 600,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Satu lapis, tengah tidak jatuh",
    "p": [
     "Masalah lama stensil: tengah 0, 8, atau a terpisah sesudah dipotong dan warna memenuhi tempat yang seharusnya tetap bersih. Alat ini mencari pulau itu dan menyambungnya ke bentuk utama dengan jembatan tipis. Warna akan meninggalkan garis halus, tetapi huruf dapat dibaca dan lembaran tetap selembar.",
     "Ini stensil satu lapis, bukan beberapa warna berlapis. Bila perlu nada dan lapisan, itu pekerjaan <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>. Di sini tujuannya selembar, satu warna, tidak ada bagian jatuh."
    ]
   },
   {
    "h": "Memilih gambar dan ambang",
    "p": [
     "Stensil terbaik datang dari gambar rata berkontras kuat: logo hitam di putih, siluet garis tebal, monogram. Ambang menentukan apa yang dipotong. Terlalu tinggi menghilangkan garis terang, terlalu rendah menarik kotoran latar masuk.",
     "Kontras membersihkan tepi, pembalikan menukar bagian dipotong dan ditinggalkan. Buang bintik menghapus kotoran kecil, penghalusan mengurangi gerigi tepi. Ini bukan peningkat AI: foto buram tidak menjadi logo bersih. HEIC juga tidak didukung."
    ]
   },
   {
    "h": "Jembatan: hitungan sebelum sesudah dan lebar",
    "p": [
     "Alat menghitung pulau dulu, membangun jembatan, lalu menghitung lagi agar terlihat berapa keping telah tersambung. Lebar jembatan diberikan dalam milimeter. Tipis tampak ringan tetapi lembaran lemah; lebar kokoh tetapi garis warna lebih kentara. Kertas dan lembaran tipis biar lebar, mylar tebal dapat tipis.",
     "Jembatan dapat dimatikan bila keping terpisah memang ingin diletakkan manual. Tetapi tengah akan jatuh, jadi lihat hitungan pulau dulu. Stensil nama mudah dimulai dengan <a href='/text-to-svg-converter/'>teks ke SVG</a>, lalu gambar tulisan dibawa ke sini."
    ]
   },
   {
    "h": "Preset: tato, semprot, dan kerajinan",
    "p": [
     "Tiga preset mempercepat permulaan. Tato cenderung garis tipis bersih, semprot jembatan lebar dan lembaran kokoh, kerajinan seimbang untuk kertas dan vinil. Ini bukan sihir: sesudah preset betulkan ambang dan lebar jembatan mengikuti ukuran Anda.",
     "Lebar jadi diberikan persis, jadi gambar sama dapat menjadi corak kecil di mug dan corak besar di dinding. Pada ukuran kecil awasi peringatan garis tipis: garis yang bagus di papan dapat tertutup warna dalam ukuran mini."
    ]
   },
   {
    "h": "Berkas dan cetakan besar berpetak",
    "p": [
     "SVG untuk mesin potong, DXF untuk laser dan Silhouette, PNG untuk ditunjukkan. Bila desain lebih besar dari halaman pencetak, seperti papan nama atau dinding, buat PDF berpetak. Pada A4 atau Letter desain dibagi dengan tumpang tindih, halaman berlabel, dan tanda perataan agar garis tidak lari saat disambung.",
     "PDF juga punya penggaris 50 mm. Sesudah mencetak ukurlah: bila bukan persis 50 mm, pencetak telah mengubah skala dan cetakan ukuran sebenarnya harus dipilih sebelum menyambung. Satu pemeriksaan menyelamatkan ukuran seluruh papan."
    ]
   },
   {
    "h": "Masalah umum dan solusi langsung",
    "p": [
     "Kebanyakan masalah stensil datang dari pembersihan gambar atau lebar jembatan:"
    ],
    "list": [
     "Tengah huruf jatuh: nyalakan jembatan dan turunkan hitungan pulau hampir nol.",
     "Warna merembes di bawah jembatan: jembatan tipis atau lembaran terangkat; lebarkan dan tekan lembaran.",
     "Bintik kecil ikut terpotong: kuatkan buang bintik atau betulkan ambang.",
     "Tepi bergerigi: tambah penghalusan dan mulai dengan gambar lebih besar dan bersih.",
     "Papan cetakan lebih kecil: ukur penggaris 50 mm dan cetak ulang pada skala 100%.",
     "Foto tidak menjadi bersih: alat satu lapis, bukan AI; ubah dulu menjadi siluet hitam putih."
    ]
   },
   {
    "h": "Gratis, pribadi, dan alat sebelah",
    "p": [
     "Gambar tetap di peramban: tanpa unggah atau pendaftaran. Logo pelanggan atau monogram tidak keluar dari perangkat Anda.",
     "Stensil nama mulai dengan <a href='/text-to-svg-converter/'>teks ke SVG</a>. DXF saja di <a href='/png-to-dxf-converter/'>pengubah PNG ke DXF</a>, warna berlapis di <a href='/layered-svg-maker/'>pembuat lapisan</a>, gambar biasa menjadi vektor di <a href='/'>pengubah utama</a>. Setiap alat punya tugasnya; stensil menyerahkan selembar bahan berjembatan."
    ]
   }
  ],
  "faq": [
   [
    "Foto dapat jadi stensil?",
    "Gambar rata berkontras kuat dapat. Foto asli banyak nada dan alat ini satu lapis, bukan AI; ubah dulu menjadi siluet hitam putih."
   ],
   [
    "Jembatan dapat dimatikan?",
    "Dapat, dan lebar dapat diubah dalam milimeter. Tanpa jembatan tengah akan jatuh, jadi lihat hitungan pulau di laporan dulu."
   ],
   [
    "Papan besar dicetak bagaimana?",
    "PDF berpetak membagi desain ke A4 atau Letter dengan tumpang tindih, label, dan tanda perataan. Sambungkan, potong, dan pastikan penggaris 50 mm dulu."
   ],
   [
    "Preset mana untuk tato?",
    "Preset tato untuk garis tipis bersih. Ambang dan ukuran tetap periksa mengikuti gambar; alat membuat garis panduan, bukan nasihat kulit."
   ],
   [
    "HEIC dapat?",
    "Tidak, HEIC tidak didukung. Ubah foto ponsel menjadi JPG atau PNG dan muat itu."
   ],
   [
    "Pembalikan buat apa?",
    "Menukar bagian dipotong dan ditinggalkan. Untuk gambar terang di latar gelap, pembalikan memberi lembaran yang benar."
   ],
   [
    "Gambar diunggah ke mana?",
    "Tidak ke mana pun. Semua dihitung di peramban, tanpa pendaftaran. SVG, DXF, PNG, atau PDF jadi diunduh langsung ke perangkat."
   ]
  ]
 }
};
