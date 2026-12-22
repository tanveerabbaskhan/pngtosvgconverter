module.exports = {
  "bulk-png-to-svg": {
    lead: "Masukkan sekumpulan gambar label kemasan sekaligus dan ubah semuanya menjadi berkas potong yang rapi, bukan satu per satu. Satu pengaturan dipakai bersama untuk seluruh kelompok, laporan praperiksa menampilkan tiap berkas sebelum diunduh, dan ZIP akhirnya berisi satu folder bersih untuk tiap desain.",
    desc: "Konverter PNG ke SVG massal gratis: banyak gambar sekaligus, laporan praperiksa per berkas, ZIP berfolder berisi SVG, SVG berlapis, dan DXF.",
    def: "Konverter massal memproses banyak gambar datar dalam satu kali jalan dengan pengaturan yang sama, lalu memeriksa tiap hasil sebelum Anda mengunduh apa pun. Ini berguna saat pesanan label datang sebagai tiga puluh varian rasa, logo kemasan, dan stiker segel yang semuanya harus selebar sama, tetapi membuka gambar satu demi satu menghabiskan sore Anda. Berkas asli tidak dikirim ke mana pun: penelusuran terjadi di browser Anda.",
    how: [
      ["Masukkan seluruh kelompok", "Seret banyak gambar PNG, JPG, WebP, GIF, BMP, atau AVIF sekaligus. Berkas SVG dilewati dan alasannya dituliskan, karena SVG sudah vektor dan tidak perlu ditelusuri ulang.", "PNG · JPG · WebP · GIF · BMP · AVIF", "pal"],
      ["Atur sekali untuk semua", "Pilih 2 sampai 12 warna, penghalusan, buang bintik kecil, bertumpuk atau sejajar, hapus latar, dan tanda penyelarasan. Pengaturan itu berlaku untuk tiap gambar dalam kelompok.", "2–12 warna · satu lebar jadi", "wire"],
      ["Baca laporan praperiksa", "Sebelum unduh, tabel menampilkan status, lapisan, jalur, node, dan fitur terkecil dalam mm untuk tiap berkas, plus peringatan yang sebaiknya diperbaiki dulu.", "Praperiksa sebelum potong", "compare:Stacked|Knockout"],
      ["Unduh ZIP berfolder", "Tiap desain mendapat foldernya sendiri berisi SVG datar, SVG berlapis, DXF, serta berkas SVG dan DXF per lapisan. Nama asli dipertahankan agar pesanan mudah ditemukan lagi.", "ZIP · SVG · DXF", "file:SVG|bulk"]
    ],
    why: ["Mengapa diproses massal di sini, bukan mengulang pengaturan tiga puluh kali", [
      ["Satu keputusan, banyak berkas", "Warna, lebar jadi, dan pilihan latar diatur sekali, jadi label varian rasa dalam satu pesanan tidak berubah ukuran satu sama lain."],
      ["Masalah terlihat sebelum bahan terbuang", "Laporan praperiksa menandai huruf terlalu kecil atau jalur terlalu banyak saat Anda masih bisa memperbaiki gambar aslinya."],
      ["ZIP yang siap diserahkan", "Folder menurut desain dan nama berkas asli dipertahankan, jadi Anda atau rekan produksi bisa menemukan berkas pelanggan tanpa menebak."]
    ]],
    pdef: "Empat langkah dari folder gambar pelanggan ke ZIP yang siap potong. Langkah yang paling menguntungkan adalah membaca laporan praperiksa, bukan langsung mengunduh.",
    steps: [
      ["Kumpulkan gambar satu pesanan", "Taruh semua gambar untuk satu pekerjaan dalam satu folder dulu, lalu masukkan semuanya. Belum punya gambar? Kelompok contoh tiga desain menunjukkan tampilannya.", "Kelompokkan menurut pesanan, jangan campur semua pelanggan."],
      ["Pilih pengaturan bersama", "Atur jumlah warna, penghalusan, dan buang bintik, nyalakan hapus latar bila latar transparan atau putih tidak boleh ikut terpotong, lalu pilih bertumpuk atau sejajar.", "Label vinyl biasanya rapi pada 2 sampai 5 warna."],
      ["Periksa laporan, perbaiki yang ditandai", "Lihat status tiap berkas, jumlah lapisan, jalur, dan node, serta fitur terkecilnya. Peringatan berarti berkas itu perlu perhatian sebelum dipotong, bukan otomatis gagal.", "Huruf di bawah 1,6 mm mudah terlepas saat membuang sisa."],
      ["Unduh dan potong per folder", "ZIP memberi satu folder per desain berisi SVG datar, SVG berlapis, DXF, dan berkas per lapisan. Buka foldernya, potong warna demi warna.", "Silhouette Studio Basic tidak membuka SVG; pakai DXF di sana."]
    ],
    cdef: "Satu lebar jadi berlaku untuk seluruh kelompok, jadi pilih lebar menurut kemasan yang paling sempit dulu. Tabel berikut panduan memilih lebar untuk pekerjaan label dan stiker yang umum, bukan batas mesin.",
    table: {
      cap: "Panduan lebar jadi menurut produk label dan stiker (periksa kemasan Anda)",
      cols: ["Produk", "Lebar jadi umum", "Catatan kelompok"],
      rows: [
        ["Segel tutup toples", "35–50 mm", "Teks melingkar cepat memicu peringatan; sederhanakan dulu"],
        ["Label pouch kopi dan camilan", "60–80 mm", "Satu lebar untuk semua varian rasa agar rak terlihat seragam"],
        ["Stiker die-cut jualan daring", "70–100 mm", "Pilih sejajar agar stiker rata dan mudah ditempel"],
        ["Logo polyflex kaos komunitas", "200–260 mm", "Periksa fitur terkecil pada logo yang paling rumit"]
      ]
    },
    bars: {
      title: "Ukuran kelompok yang nyaman menurut jenis pekerjaan",
      cap: "Panduan saja, bukan batas terukur: tidak ada batas buatan untuk jumlah berkas, tetapi memori browser adalah batas praktisnya, jadi kelompok sangat besar lebih nyaman dibagi dua.",
      rows: [["Varian label satu produk", 18], ["Pesanan stiker segel", 30], ["Kumpulan logo kemasan", 10], ["Desain kaos satu komunitas", 14]],
      max: 35,
      unit: "gambar"
    },
    sections: [
      { h: "Label varian rasa: pekerjaan yang menjadi alasan alat ini", p: [
        "Usaha kemasan jarang memesan satu desain. Yang datang adalah label yang sama dalam belasan varian rasa, stiker segel untuk tutup toples, dan logo yang harus muncul sama besar di semua pouch. Menelusurinya satu per satu berarti mengatur lebar, warna, dan latar berulang kali, dan satu berkas yang lupa pengaturannya akan keluar berbeda ukuran dari saudaranya.",
        "Di sini Anda masukkan semuanya, atur sekali, dan tiap gambar menerima perlakuan yang sama. Lebar jadi yang dipakai bersama adalah bagian pentingnya: satu seri label terlihat seperti satu seri karena memang semuanya dibuat pada lebar yang sama, bukan karena Anda berhati-hati tiga puluh kali berturut-turut."
      ]},
      { h: "Pengaturan bersama: yang dibagi, yang tidak", p: [
        "Jumlah warna 2 sampai 12, penghalusan, buang bintik, bertumpuk atau sejajar, hapus latar, tanda penyelarasan, dan satu lebar jadi dalam inci, cm, atau mm berlaku untuk seluruh kelompok. Itu disengaja: konsistensi adalah alasan Anda memproses massal. Bila satu gambar butuh perlakuan lain, keluarkan dan jalankan terpisah, misalnya lewat <a href='/layered-svg-maker/'>pembuat SVG berlapis</a> untuk kendali lapisan yang lebih halus.",
        "Pilih bertumpuk bila lapisan atas boleh duduk di atas lapisan bawah, seperti polyflex pada kaos. Pilih sejajar bila stiker harus rata, seperti segel toples atau label pouch, supaya tidak ada tepi berlapis yang mudah terangkat saat kemasan ditumpuk."
      ]},
      { h: "Laporan praperiksa: baca sebelum mengunduh", p: [
        "Tabel praperiksa adalah bagian yang menghemat bahan. Untuk tiap berkas ia menampilkan status, jumlah lapisan, jalur, dan node, serta fitur terkecil dalam mm pada lebar jadi pilihan Anda. Berkas yang dilewati atau gagal dicantumkan beserta alasannya, jadi tidak ada yang hilang diam-diam dari kelompok Anda.",
        "Peringatan yang perlu diperhatikan: fitur di bawah 1,6 mm, garis lebih tipis dari 0,8 mm, lebih dari 5.000 jalur, jalur terbuka, dan jalur ganda. Peringatan bukan larangan; artinya desain itu mungkin sulit dibuang sisanya atau lambat dipotong. Perbaiki gambar aslinya, atau terima dengan sadar, sebelum mesin berjalan."
      ]},
      { h: "Format yang diterima, dan mengapa SVG dilewati", p: [
        "PNG, JPG, WebP, GIF, BMP, dan AVIF bisa dimasukkan bersama, jadi folder campuran dari pelanggan tidak perlu diubah formatnya dulu. Gambar berlatar transparan paling rapi bila hapus latar dinyalakan, karena latar transparan tidak berubah menjadi persegi panjang yang ikut terpotong.",
        "Berkas SVG dilewati dengan alasan yang dituliskan. Itu bukan kesalahan: SVG sudah vektor, dan menelusurinya ulang hanya akan merusak jalur yang bersih. Bila SVG Anda perlu dipisah menjadi lapisan warna, gunakan <a href='/layered-svg-maker/'>pembuat SVG berlapis</a>; bila hanya satu gambar, <a href='/'>konverter PNG ke SVG</a> di halaman utama lebih cepat."
      ]},
      { h: "Isi ZIP: satu folder untuk tiap desain", p: [
        "Tiap desain mendapat foldernya sendiri berisi SVG datar untuk potongan sederhana, SVG berlapis dengan satu grup per warna, DXF untuk perangkat lunak yang tidak membuka SVG, serta berkas SVG dan DXF per lapisan bila Anda memotong warna demi warna. Untuk pekerjaan Cricut, panduan <a href='/png-to-svg-for-cricut/'>PNG ke SVG untuk Cricut</a> menjelaskan cara berkas berlapis dibuka di Design Space.",
        "Nama berkas asli dipertahankan, jadi nama varian pada gambar tetap melekat pada foldernya. Bila dua nama bertabrakan, berkas kedua mendapat akhiran -2 dan berkas _report.txt di dalam ZIP memetakan nama mana menjadi apa, supaya tidak ada desain yang tertimpa diam-diam."
      ]},
      { h: "Berapa banyak sekaligus? Memori browser, bukan batas buatan", p: [
        "Tidak ada batas buatan untuk jumlah gambar dan tidak ada tanda air, pendaftaran, atau unggahan: semuanya diproses di browser Anda, jadi berkas pelanggan tidak meninggalkan komputer Anda. Batas praktisnya adalah memori browser, yang bergantung pada ukuran gambar dan komputer Anda.",
        "Kelompok beberapa puluh gambar biasa umumnya lancar. Bila browser melambat, bagi pekerjaan menurut pesanan atau produk dan jalankan dua kelompok; pengaturan yang sama mudah diulang. Gambar yang sangat besar dan rumit memakan memori lebih banyak daripada label sederhana, jadi hitung ukurannya, bukan sekadar jumlah berkas."
      ]},
      { h: "Bila satu berkas dalam kelompok bermasalah", p: [
        "Satu gambar yang rusak tidak menggagalkan seluruh proses. Ia muncul di laporan sebagai dilewati atau gagal beserta alasannya, dan sisanya tetap dihasilkan. Perbaiki berkas itu lalu jalankan lagi, sendiri atau bersama kelompok berikutnya.",
        "Masalah paling umum adalah teks terlalu kecil pada lebar jadi, logo JPG yang tepinya berbulu, dan latar yang tidak sepenuhnya transparan. Naikkan lebar, sederhanakan teks, atau minta PNG berlatar transparan dari pelanggan. Untuk berkas DXF saja dari satu desain, <a href='/png-to-dxf-converter/'>konverter PNG ke DXF</a> adalah jalan yang lebih pendek."
      ]}
    ],
    faq: [
      ["Berapa banyak gambar bisa saya ubah sekaligus?", "Tidak ada batas buatan. Batas praktisnya memori browser Anda, jadi kelompok yang sangat besar atau gambar yang sangat rumit lebih nyaman dibagi menjadi dua kali jalan."],
      ["Format apa saja yang diterima dalam satu kelompok?", "PNG, JPG, WebP, GIF, BMP, dan AVIF bisa dicampur dalam satu kali masuk. Berkas SVG dilewati dengan alasan tertulis karena sudah vektor."],
      ["Apakah semua gambar mendapat pengaturan yang sama?", "Ya: warna, penghalusan, buang bintik, bertumpuk atau sejajar, hapus latar, tanda penyelarasan, dan satu lebar jadi dipakai bersama seluruh kelompok. Gambar yang butuh perlakuan lain jalankan terpisah."],
      ["Apa yang ditampilkan laporan praperiksa?", "Status, lapisan, jalur, node, dan fitur terkecil dalam mm untuk tiap berkas, dengan peringatan untuk fitur di bawah 1,6 mm, garis di bawah 0,8 mm, lebih dari 5.000 jalur, jalur terbuka atau ganda, serta alasan berkas dilewati atau gagal."],
      ["Apa isi ZIP yang diunduh?", "Satu folder per desain: SVG datar, SVG berlapis, DXF, serta SVG dan DXF per lapisan. Nama asli dipertahankan; nama yang bertabrakan mendapat -2 dan dipetakan di _report.txt."],
      ["Apakah gambar saya diunggah ke server?", "Tidak. Penelusuran terjadi di browser Anda, tanpa pendaftaran dan tanpa tanda air, jadi berkas pelanggan tetap di komputer Anda."],
      ["Bisakah saya mencoba dulu tanpa berkas sendiri?", "Bisa, kelompok contoh tiga desain menunjukkan pengaturan, laporan praperiksa, dan struktur ZIP sebelum Anda memakai gambar pelanggan sungguhan."]
    ]
  }
};
