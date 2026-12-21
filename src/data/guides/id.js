// Halaman panduan Bahasa Indonesia; ditulis ulang mengikuti cara pengguna Indonesia mencari, bukan diterjemahkan kata demi kata.
module.exports = {
  convert: {
    title: 'Cara Mengubah PNG ke SVG agar Hasilnya Rapi',
    desc: 'Panduan mengubah PNG ke SVG: memilih preset, jumlah warna, dan kehalusan untuk logo, ikon, maupun sketsa, plus kesalahan yang bikin hasil berantakan.',
    h1: 'Cara mengubah PNG ke SVG tanpa hasil yang berantakan',
    lead: 'PNG tersusun dari piksel, sedangkan SVG tersusun dari bentuk. Mengubah yang satu menjadi yang lain berarti menelusuri piksel-piksel itu menjadi jalur; pengaturanmulah yang menentukan apakah hasilnya logo yang bersih atau ribuan gumpalan bergelombang. Panduan ini mengurutkan pilihan yang perlu kamu buat.',
    crumb: 'Cara mengubah PNG ke SVG',
    cta: { label: 'Buka konverter PNG ke SVG gratis', path: '/' },
    sections: [
      { h: 'Cek dulu: gambarnya cocok ditelusuri atau tidak?', p: [
        'Karya datar paling enak ditelusuri: logo, ikon, klip art, tanda tangan, dan diagram dengan segelintir warna solid. Foto dan gradasi halus hasilnya buruk, karena berkas vektor hanya bisa menyimpan area warna datar — gradasi langit akan berubah jadi pita-pita yang kelihatan jelas. Kalau gambarnya foto dan harus tetap terasa seperti foto, biarkan saja formatnya PNG.',
        'Mulai dari versi terbesar yang kamu punya. Logo selebar 2000 px memberi penelusur tepi yang bersih untuk diikuti; logo yang sama pada 200 px memaksanya menebak letak lengkungan aslinya, dan tebakan itu muncul sebagai benjolan. Kalau ada kotak putih mengelilingi karya, cari versi berlatar transparan — kalau tidak, latarnya ikut ditelusuri menjadi bentuk tersendiri.',
      ] },
      { h: 'Lima langkahnya', list: [
        'Seret PNG ke konverter atau tempel dengan Ctrl+V. Tidak ada yang diunggah; penelusuran berjalan di perambanmu.',
        'Pilih preset yang sesuai karya: Logo untuk tanda datar, Ilustrasi untuk kartun, Seni garis untuk sketsa dan tanda tangan, Foto untuk karya foto bergaya poster.',
        'Samakan jumlah warna dengan warna datar yang benar-benar ada di gambar. Logo dua warna yang ditelusuri dengan 24 warna akan ketambahan lapisan derau; kartun yang ditelusuri dengan 4 warna kehilangan bayangannya.',
        'Geser kehalusan sampai sudutnya terasa pas: makin rendah sudut makin tajam, makin tinggi tangga piksel makin membulat. Ubah satu penggeser dalam satu waktu sambil mengawasi pratinjau langsung.',
        'Bandingkan pada zoom 200–400% memakai gagang seret, periksa jumlah node dan ukuran berkas, lalu unduh SVG-nya atau salin kodenya.',
      ] },
      { h: 'Pengaturan menurut jenis gambar', p: [
        'Nilai awal ini berasal dari preset konverter. Anggap sebagai tebakan pertama, lalu poles berdasarkan pratinjau — angka yang tepat adalah angka ketika tepi berhenti bergelombang dan detail kecil masih selamat.',
      ], table: { cap: 'Pengaturan awal yang disarankan menurut jenis PNG', cols: ['Jenis PNG', 'Preset', 'Warna', 'Detail', 'Kehalusan', 'Hapus bintik'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Ikon', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Ilustrasi datar', 'Ilustrasi', '12–20', '75%', '45%', '8 px²'],
        ['Seni garis / sketsa', 'Seni garis (Mono)', '2 (tinta)', '85%', '35%', '4 px²'],
        ['Tanda tangan', 'Mono, ambang 160', '2 (tinta)', '85%', '55%', '3 px²'],
        ['Dokumen hasil pindai', 'Mono + Penghilang derau 1.5', '2 (tinta)', '85%', '40%', '40 px²'],
        ['Foto', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Empat kesalahan yang merusak hasil', list: [
        'Warna kebanyakan. Tepi anti-alias menyimpan rona di antara; minta 64 warna dan rona itu berubah jadi lapisan halo mengelilingi setiap bentuk. Sesuaikan dengan palet aslinya saja.',
        'Menghaluskan semuanya. Kehalusan tinggi melelehkan sudut logo yang tajam dan goresan huruf yang tipis. Logo biasanya butuh 20–30%, bukan 80%.',
        'Mengabaikan bintik. Debu, derau ala JPEG, dan serat kertas berubah jadi ratusan jalur mungil yang menggemukkan berkas dan bikin mesin potong tersendat. Naikkan Hapus bintik sampai kotorannya lenyap, lalu berhenti — kelewatan dan titik serta titik di atas huruf ikut lenyap.',
        'Menelusuri sumber yang mungil. Memperbesar favicon 64 px tidak bisa mengarang detail. Siap-siap hasil yang lembut, atau gambar ulang tandanya dalam ukuran lebih besar dulu.',
      ] },
      { h: 'Periksa hasil sebelum mengunduh', p: [
        'Perbesar tampilan dan lihat tiga tempat: sudut (tajam di tempat aslinya tajam), lengkungan (halus, bukan bersudut-sudut), dan lubang — bagian dalam huruf seperti O, A, dan e harus kosong, bukan terisi. Lalu lirik angkanya: logo yang cukup dengan beberapa ratus node tetapi menunjukkan beberapa ribu berarti ketelusuran berlebihan — turunkan detail atau jumlah warna, lalu telusuri lagi.',
        'Terakhir, buka SVG hasil unduhan sekali di alat yang sungguh akan kamu pakai — Figma, Illustrator, Inkscape, Cricut Design Space, atau situs webmu. Ukuran yang keliru atau persegi latar tersembunyi akan ketahuan di sana, bukan di pratinjau.',
      ] },
      { h: 'Kapan sebaiknya tidak diubah', p: [
        'Pertahankan PNG untuk foto, tangkapan layar berteks kecil, dan gambar yang gradasinya justru inti. Ubah kalau karyanya datar dan kamu membutuhkannya lebih besar, lebih tajam, bisa disunting per warna, atau dipotong mesin. Kalau ragu format apa yang dibutuhkan proyekmu, perbandingan PNG vs SVG di bawah ini mengupas keputusannya.',
      ] },
    ],
    faq: [
      ['Apakah mengubah PNG ke SVG menaikkan kualitas?', 'Detail yang memang tidak ada tidak akan ditambahkan, tetapi pikselasi hilang: bentuk hasil telusuran bisa diskalakan ke ukuran apa pun tanpa buram. PNG besar yang bersih menghasilkan SVG bersih; PNG kecil yang buram menghasilkan yang halus tetapi disederhanakan.'],
      ['Kenapa SVG saya lebih besar dari PNG-nya?', 'Foto dan gradasi butuh banyak bentuk, yang bisa mengalahkan PNG yang terkompresi rapi. Kurangi warna, turunkan detail, naikkan Hapus bintik, atau terima bahwa gambar ini memang sebaiknya tetap PNG.'],
      ['Apakah teks di PNG saya tetap bisa disunting?', 'Tidak. Huruf ditelusuri sebagai garis luar, jadi skalanya sempurna tetapi bukan teks hidup. Ketik ulang teks penting di alat desainmu kalau nanti perlu disunting.'],
      ['Bisakah mengubah PNG berlatar transparan?', 'Bisa. Piksel transparan tidak pernah jadi bentuk, jadi latar SVG tetap tembus pandang. Untuk latar putih, nyalakan Hapus latar di konverter.'],
      ['Gratis tidak? Berkas saya diunggah ke mana?', 'Konverternya gratis tanpa daftar dan tanpa tanda air, dan PNG ditelusuri sepenuhnya di perambanmu — berkasnya tidak pernah sampai ke server mana pun.'],
    ],
    related: [
      ['PNG vs SVG: format mana yang kamu butuhkan?', '/compare/png-vs-svg/'],
      ['Konverter logo ke SVG', '/logo-to-svg-converter/'],
      ['Konverter gambar transparan ke SVG', '/transparent-image-to-svg-converter/'],
      ['Cara mengurangi node SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG vs SVG — Sebaiknya Pakai yang Mana? (Plus Contoh)',
    desc: 'Perbandingan jujur PNG vs SVG: penskalaan, ukuran berkas, transparansi, penyuntingan, dan cetak. Kapan tiap format menang dan kapan konversi layak.',
    h1: 'PNG vs SVG: sebenarnya pakai yang mana?',
    lead: 'Tidak ada format yang mutlak “lebih baik”. PNG menyimpan piksel dan tak terkalahkan untuk foto; SVG menyimpan bentuk dan tak terkalahkan untuk logo, ikon, dan apa pun yang harus bisa diskalakan. Pilihan yang tepat bergantung pada gambarnya apa dan akan dipakai di mana.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Ubah PNG ke SVG gratis', path: '/' },
    sections: [
      { h: 'Bedanya dalam satu kalimat', p: [
        'PNG adalah kisi piksel berwarna berukuran tetap: perbesar dan pikselnya meregang jadi buram. SVG adalah daftar bentuk matematis — garis, lengkungan, dan isian — yang digambar ulang peramban atau printer pada ukuran berapa pun yang kamu minta, jadi berkas yang sama tajam pada 16 px maupun seukuran papan reklame.',
      ] },
      { h: 'Berdampingan', table: { cap: 'PNG dan SVG dibandingkan pada hal yang menentukan proyek nyata', cols: ['Fitur', 'PNG (raster)', 'SVG (vektor)'], rows: [
        ['Penskalaan', 'Buram atau berpiksel saat diperbesar', 'Diskalakan ke ukuran apa pun tanpa kehilangan'],
        ['Ukuran berkas', 'Membesar mengikuti jumlah piksel dan detail', 'Membesar mengikuti kerumitan bentuk; mungil untuk karya datar'],
        ['Foto', 'Unggul — jutaan warna, gradasi halus', 'Buruk — gradasi jadi pita datar'],
        ['Logo dan ikon', 'Butuh ekspor baru untuk tiap ukuran', 'Satu berkas untuk semua ukuran, sering cuma beberapa KB'],
        ['Transparansi', 'Ya, kanal alfa', 'Ya, ruang kosong memang transparan'],
        ['Penyuntingan', 'Sunting piksel di editor raster', 'Sunting bentuk dan warna di Figma, Illustrator, Inkscape'],
        ['Penataan dengan CSS', 'Tidak bisa', 'Bisa kalau SVG disematkan di halaman'],
        ['Animasi', 'Hanya sebagai APNG atau rangkaian bingkai', 'Bentuk bisa dianimasikan dengan CSS atau JavaScript'],
        ['Mesin potong', 'Pisau tidak punya jalur untuk diikuti', 'Jalur tertutup persis yang dipotong Cricut dan laser'],
        ['Cetak dan papan nama', 'Butuh aslinya beresolusi tinggi', 'Bebas resolusi pada ukuran cetak berapa pun'],
      ] } },
      { h: 'Kapan PNG yang menang', list: [
        'Foto dan karya mirip foto dengan gradasi, bayangan, dan tekstur.',
        'Tangkapan layar dan gambar berteks kecil yang harus tetap persis per piksel.',
        'Di mana pun SVG tidak diterima: banyak platform sosial, klien email, dan perangkat lunak lama masih meminta PNG atau JPG.',
        'Gambar rumit yang telusuran SVG-nya bakal lebih besar dari PNG asalnya.',
      ] },
      { h: 'Kapan SVG yang menang', list: [
        'Logo, ikon, ilustrasi, dan diagram — karya datar apa pun yang tampil dalam beberapa ukuran.',
        'Situs web: satu berkas kecil, tajam di layar retina, bisa diwarnai ulang dengan CSS.',
        'Cetak, papan nama, merchandise, dan bordir, tempat karya yang sama diproduksi dalam banyak ukuran.',
        'Pemotongan dan pengukiran: mesin Cricut, Silhouette, laser, dan vinil membutuhkan jalur vektor.',
      ] },
      { h: 'Mitos ukuran berkas', p: [
        '“SVG selalu lebih kecil” hanya benar untuk karya datar. Logo sederhana bisa 3 KB sebagai SVG dan 80 KB sebagai PNG besar. Tetapi telusuri foto, dan SVG-nya bisa mencapai megabita jalur mungil sementara PNG-nya tetap beberapa ratus kilobita. Kerumitanlah penentunya: bentuk itu murah, piksel juga murah — yang jumlahnya lebih sedikit di gambarmu, itulah yang menang.',
      ] },
      { h: 'Keputusan cepat', list: [
        'Foto atau penuh gradasi? Pertahankan PNG (atau JPG/WebP).',
        'Karya datar yang dipakai dalam lebih dari satu ukuran? Pakai SVG.',
        'Mesin harus memotong atau mengukirnya? SVG, tidak usah diperdebatkan.',
        'Karya datarnya cuma punya versi PNG? Ubah saja — penelusuran membangun ulang bentuknya, dan panduan di bawah menunjukkan pengaturan yang menjaganya tetap rapi.',
      ] },
    ],
    faq: [
      ['Apakah kualitas SVG lebih baik dari PNG?', 'Untuk karya datar, dalam praktiknya ya: tidak pernah berpiksel. Untuk foto, PNG mempertahankan detail yang akan diratakan telusuran SVG menjadi pita. Kualitas bergantung pada gambarnya, bukan formatnya saja.'],
      ['Bisakah PNG dijadikan SVG sungguhan?', 'Bisa, dengan menelusuri: konverter menemukan tiap area warna dan menggambarnya ulang sebagai jalur vektor. Sekadar mengganti nama berkas .png menjadi .svg tidak akan berhasil — pikselnya masih di dalam.'],
      ['Mana yang lebih kecil, PNG atau SVG?', 'Logo dan ikon datar biasanya jauh lebih kecil sebagai SVG. Foto dan ilustrasi detail biasanya lebih kecil sebagai PNG. Cek kedua ukuran berkasnya sebelum memutuskan.'],
      ['Apakah peramban dan ponsel mendukung SVG?', 'Semua peramban modern menampilkan SVG, dan format ini standar untuk ikon dan logo web. Sebagian platform sosial dan klien email masih menolaknya — ekspor PNG untuk yang seperti itu.'],
      ['Logo saya sebaiknya PNG atau SVG?', 'Simpan berkas induknya sebagai SVG supaya bisa diskalakan dari favicon sampai papan nama, lalu ekspor salinan PNG pada ukuran yang diminta platform tertentu.'],
    ],
    related: [
      ['Cara mengubah PNG ke SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Konverter raster ke vektor', '/raster-to-vector-converter/'],
      ['Konverter SVG ke PNG', '/svg-to-png-converter/'],
      ['Cara mengurangi node SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Cara Mengurangi Node SVG Tanpa Merusak Bentuk',
    desc: 'Node kebanyakan bikin SVG lambat, gemuk, dan tidak bisa dipotong. Lima cara mengurangi node SVG, plus cara memastikan bentuknya tidak rusak.',
    h1: 'Cara mengurangi node SVG tanpa merusak bentuk',
    lead: 'Setiap titik pada jalur adalah node. Logo yang rapi cukup dengan beberapa ratus; telusuran yang sembrono bisa menghasilkan puluhan ribu, dan berkasnya jadi lambat ditampilkan, menyiksa saat disunting, dan ditolak perangkat lunak pemotong. Begini cara menurunkan jumlahnya dengan aman.',
    crumb: 'Cara mengurangi node SVG',
    cta: { label: 'Buka pengoptimal SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Kenapa jumlah node itu penting', p: [
        'Node adalah titik jangkar penyusun jalur. Peramban harus menghitung semuanya pada tiap tampilan, editor melambat saat memilihnya, dan Cricut Design Space menolak SVG dengan lebih dari kira-kira 5.000 jalur. Ukuran berkas mengikuti kurva yang sama: tiap node adalah angka di dalam berkas, jadi memangkas node separuhnya kira-kira memangkas data jalur separuhnya juga.',
        'Tujuannya bukan angka sekecil mungkin. Buang kebanyakan dan lengkungan jadi bersudut, sudut membulat, detail tipis ambruk. Tujuannya node sesedikit mungkin yang tetap terlihat sama pada ukuran karya itu akan dipakai.',
      ] },
      { h: 'Pertama, cari tahu node-nya menumpuk di mana', p: [
        'Buka berkasnya di penampil atau editor SVG dan lihat totalnya: jalur, node, dan ukuran berkas. Satu jalur berisi 20.000 node menandakan telusuran yang terlalu detail. Ratusan jalur mungil menandakan derau bintik. Angka desimal panjang di mana-mana menandakan presisi berlebih. Tiap penyebab obatnya beda, jadi diagnosis dulu sebelum mengoptimalkan.',
      ] },
      { h: 'Lima cara mengurangi node, berurutan', list: [
        'Telusuri ulang dengan warna lebih sedikit dan detail lebih rendah. Ini tuas terbesar untuk karya hasil telusuran: tiap lapisan warna dan tiap langkah detail menambah jalur. Logo yang ditelusuri pada 8 warna dibanding 32 sering kehilangan sebagian besar node-nya tanpa perubahan yang kelihatan.',
        'Naikkan Hapus bintik dan kehalusan saat menelusuri. Debu dan rumbai anti-alias berubah jadi jalur mungil; membuangnya saat menelusuri lebih bersih daripada menghapusnya belakangan.',
        'Sederhanakan jalur yang sudah ada. Penyederhanaan jalur (di Inkscape, Illustrator, atau pengoptimal) membuang node yang nyaris tidak mengubah lengkungan. Kerjakan pada salinan dan bandingkan pada zoom 200%.',
        'Bulatkan presisi angka. Koordinat seperti 123.456789 tidak punya makna yang kelihatan; dua angka desimal cukup untuk layar dan sebagian besar cetakan. Cara ini mengecilkan berkas tanpa membuang satu node pun.',
        'Hapus yang tidak dilihat siapa pun: lapisan tersembunyi, grup kosong, metadata editor, dan bentuk yang tertutup penuh oleh bentuk lain. Menggabungkan jalur berisian sama juga memangkas beban tambahan.',
      ] },
      { h: 'Pengoptimal, kompresor, atau peminimal?', table: { cap: 'Alat pembersih mana melakukan apa pada SVG-mu', cols: ['Alat', 'Membuang node?', 'Membulatkan angka?', 'Paling cocok untuk'], rows: [
        ['Pengoptimal SVG', 'Tidak langsung, lewat pembersihan', 'Ya, dengan aman', 'Pembersihan harian yang menjaga karya tetap sama'],
        ['Kompresor SVG', 'Agresif, dengan kehilangan presisi', 'Ya, keras', 'Berkas sekecil mungkin untuk web'],
        ['Peminimal SVG', 'Tidak', 'Opsional', 'Membuang spasi dan komentar tanpa kehilangan'],
        ['Menelusuri ulang gambar sumber', 'Ya, di sumbernya', 'Tidak berlaku', 'Telusuran yang sejak awal terlalu detail'],
      ] } },
      { h: 'Pastikan tidak ada yang rusak', p: [
        'Bandingkan sebelum dan sesudah berdampingan pada ukuran terbesar karya itu akan dipakai, lalu sekali lagi dengan memperbesar lengkungan tersempit dan garis tertipis. Periksa lubang pada huruf, sudut tajam, dan setiap tempat dua bentuk bertemu. Kalau akan dipotong, pastikan jalurnya masih tertutup dan jumlah jalurnya masuk batas perangkat lunak mesinmu sebelum membuang bahan.',
      ] },
    ],
    faq: [
      ['Sebaiknya SVG punya berapa node?', 'Logo sederhana: beberapa ratus. Ilustrasi detail: beberapa ribu. Puluhan ribu biasanya berarti pengaturan telusurannya terlalu detail untuk karya itu.'],
      ['Apakah mengurangi node menurunkan kualitas?', 'Hanya kalau melewati titik ketika node yang dibuang sungguh membentuk lengkungan. Dikerjakan hati-hati, karya terlihat sama pada ukuran normal — selalu bandingkan dalam keadaan diperbesar sebelum menimpa aslinya.'],
      ['Kenapa Cricut menolak SVG saya?', 'Design Space punya batas jalur (kira-kira 5.000 jalur) dan kewalahan menghadapi berkas yang sangat rumit. Telusuri ulang dengan warna lebih sedikit dan penghapusan bintik lebih tinggi, atau sederhanakan jalurnya, lalu unggah lagi.'],
      ['Apakah node lebih sedikit selalu berarti berkas lebih kecil?', 'Hampir selalu, karena tiap node adalah teks koordinat di dalam berkas. Membulatkan presisi angka mengecilkan berkas lebih jauh tanpa menyentuh bentuk.'],
      ['Bisakah mengurangi node tanpa gambar aslinya?', 'Bisa. Penyederhanaan jalur dan pembulatan presisi bekerja pada SVG-nya sendiri. Menelusuri ulang butuh gambar sumber, tetapi biasanya memberi hasil paling rapi.'],
    ],
    related: [
      ['Pengoptimal SVG', '/svg-optimizer/'],
      ['Kompresor SVG', '/svg-compressor/'],
      ['Cara mengubah PNG ke SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
