/* Materi tambahan: persentase, aritmetika sosial, sinonim-antonim, empat topik figural, pasal UUD, lembaga negara, empat konsensus.
   Fakta konstitusi mengacu pada teks UUD NRI 1945 (pasal disebut agar mudah dicek). */
(function () {
  const M = CPNS.materi = CPNS.materi || [];
  const tabel = (h, rows) => `<div class="tw"><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const alur = a => `<div class="alur">${a.map(x => `<span>${x}</span>`).join('<i>→</i>')}</div>`;
  const tiu = o => M.push(Object.assign({ k: 'TIU' }, o));
  const twk = o => M.push(Object.assign({ k: 'TWK' }, o));
  const NON = '<div class="warn">Topik ini <b>tidak tercantum</b> dalam kisi-kisi SKD 2026 (KepmenPANRB 674/2026). Hanya untuk latihan tambahan dan tidak masuk simulasi.</div>';

  /* ---------- TIU numerik ---------- */
  tiu({ id: 'tiu-persentase', s: 'berhitung', judul: 'Pecahan, Desimal & Persentase', level: 'Dasar',
    konsep: 'Persentase artinya "per seratus". Pecahan, desimal, dan persen hanyalah tiga cara menulis bilangan yang sama.' +
      tabel(['Pecahan', 'Desimal', 'Persen'], [['1/2', '0,5', '50%'], ['1/4', '0,25', '25%'], ['1/5', '0,2', '20%'], ['1/10', '0,1', '10%'], ['1/8', '0,125', '12,5%'], ['3/8', '0,375', '37,5%'], ['1/3', '0,333…', '33,33%'], ['1/6', '0,1666…', '16,67%']]),
    rumus: ['Persentase = Bagian ÷ Total × 100%.', 'Bagian = Persen × Total ÷ 100. Contoh: 20% × 200 = 40.', 'Naik p%: nilai baru = nilai lama × (100 + p)/100.', 'Turun p%: nilai baru = nilai lama × (100 − p)/100.', 'Persen perubahan = (nilai baru − nilai lama) ÷ nilai lama × 100%.'],
    cara: 'Ubah semua ke bentuk yang paling mudah dihitung (biasanya pecahan sederhana), hitung, lalu bandingkan dengan opsi.',
    langkah: ['Tentukan mana "bagian" dan mana "total" (kata "dari" menunjuk total).', 'Tulis persen sebagai pecahan (25% = 1/4).', 'Hitung, lalu cek apakah hasilnya masuk akal (bagian tidak mungkin melebihi total, kecuali kenaikan).'],
    trik: '10% = geser koma satu tempat; 5% = setengah dari 10%; 1% = geser dua tempat; 15% = 10% + 5%. Contoh: 15% dari 240 → 24 + 12 = 36.',
    tanpaKalk: 'Hafal tabel pecahan di atas. Untuk a% dari b, boleh dibalik menjadi b% dari a (8% dari 50 = 50% dari 8 = 4).',
    mudah: ['20% dari 200 adalah …', '20/100 × 200 = 40.'], sedang: ['Harga naik dari Rp80.000 menjadi Rp100.000. Naik berapa persen?', 'Selisih 20.000 ÷ nilai lama 80.000 = 25%.'], sulit: ['Harga naik 20% lalu turun 20%. Dibanding harga awal, harga akhir …', '1,2 × 0,8 = 0,96, jadi turun 4% (bukan kembali ke harga awal).'],
    salah: ['Menghitung persen kenaikan terhadap nilai baru, padahal pembaginya nilai lama.', 'Mengira naik 20% lalu turun 20% kembali ke harga awal.', 'Tertukar bagian dan total pada kalimat "a adalah berapa persen dari b".'] });

  tiu({ id: 'tiu-aritsos', s: 'cerita', judul: 'Aritmetika Sosial (Untung-Rugi, Diskon, Bunga, Pajak)', level: 'Menengah',
    konsep: 'Soal cerita tentang uang sehari-hari: jual-beli, potongan harga, bunga tabungan, dan pajak. Hampir semuanya persentase dengan "nilai awal" yang jelas.',
    rumus: ['Untung = Harga Jual − Harga Beli (bila jual > beli).', 'Rugi = Harga Beli − Harga Jual (bila jual < beli).', 'Persen untung/rugi = Untung (atau rugi) ÷ Harga Beli × 100%.', 'Diskon p%: harga bayar = harga × (100 − p)/100.', 'Bunga tunggal: B = M × i × t (M modal, i bunga per tahun, t dalam tahun).', 'Pajak p%: harga setelah pajak = harga × (100 + p)/100.', 'Neto = Bruto − Tara.'],
    cara: 'Tentukan dulu "nilai awal" (harga beli, modal, atau harga sebelum diskon), karena persen selalu dihitung terhadap nilai itu.',
    langkah: ['Tulis semua harga dan persen yang diketahui.', 'Tentukan nilai awal sebagai pembagi.', 'Untuk diskon bertingkat, kalikan berurutan (jangan dijumlahkan).', 'Ubah satuan waktu bunga ke tahun (9 bulan = 9/12 tahun).'],
    trik: 'Diskon bertingkat 30% lalu 10% = 0,7 × 0,9 = 0,63, jadi total diskon 37%, bukan 40%.',
    tanpaKalk: 'Faktor cepat: diskon 25% → ×0,75; diskon 20% → ×0,8; pajak 10% → ×1,1; pajak 11% → ×1,11.',
    mudah: ['Beli Rp50.000, dijual Rp60.000. Untung berapa persen?', 'Untung 10.000 ÷ 50.000 = 20%.'], sedang: ['Baju Rp200.000 diskon 30%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga bayar?', '200.000 × 0,7 = 140.000; 140.000 × 0,9 = Rp126.000.'], sulit: ['Tabungan Rp2.000.000 dengan bunga tunggal 6% per tahun. Setelah 9 bulan, saldonya?', 'Bunga = 2.000.000 × 6% × 9/12 = 90.000, saldo Rp2.090.000.'],
    salah: ['Menjumlahkan diskon bertingkat.', 'Menghitung persen untung terhadap harga jual, bukan harga beli.', 'Lupa mengubah bulan menjadi tahun pada bunga.'] });

  tiu({ id: 'tiu-sinonim', s: 'analogikata', judul: 'Sinonim & Antonim', level: 'Dasar',
    konsep: NON + 'Sinonim adalah persamaan kata, antonim adalah lawan kata. Sinonim jarang benar-benar sama; pilih yang <b>paling dekat</b> maknanya.' +
      tabel(['Kata', 'Sinonim', 'Antonim'], [['Abadi', 'Kekal', 'Fana'], ['Akurat', 'Tepat, cermat', 'Meleset'], ['Cermat', 'Teliti', 'Ceroboh'], ['Relasi', 'Hubungan', 'Terputus'], ['Optimis', 'Penuh harap', 'Pesimis'], ['Progresif', 'Maju', 'Regresif'], ['Statis', 'Tetap, diam', 'Dinamis'], ['Mayor', 'Utama, besar', 'Minor'], ['Konkret', 'Nyata', 'Abstrak']]),
    rumus: ['Sinonim = bermakna sama atau hampir sama dalam konteks yang sama.', 'Antonim = berlawanan makna pada satu sisi (maju × mundur, bukan maju × diam).'],
    cara: 'Gunakan kata itu dalam kalimat pendek, lalu ganti dengan tiap opsi dan lihat mana yang paling wajar.',
    langkah: ['Pahami arti kata soal (cari imbuhan: pro- = maju, anti- = menentang).', 'Coret opsi yang jelas beda kelas kata.', 'Uji dua opsi terakhir dalam kalimat.'],
    trik: 'Kenali akar serapan: Latin/Yunani "re-" = kembali, "pro-" = maju, "in-/im-" = tidak, "ante-" = sebelum.',
    tanpaKalk: '-',
    mudah: ['Sinonim "cermat" adalah …', 'Teliti.'], sedang: ['Antonim "statis" adalah …', 'Dinamis.'], sulit: ['Antonim "progresif" adalah …', 'Regresif (maju berlawanan dengan mundur).'],
    salah: ['Memilih kata yang berhubungan (asosiasi) padahal bukan sinonim.', 'Memilih lawan yang sebenarnya hanya "berbeda" (maju × diam).'] });

  /* ---------- TIU figural ---------- */
  tiu({ id: 'tiu-serialgambar', s: 'serial', judul: 'Figural: Serial Gambar', level: 'Dasar',
    konsep: 'Beberapa gambar berurutan mengikuti satu atau dua pola. Tugasmu menebak gambar berikutnya. Ubah setiap gambar menjadi daftar "sifat": bentuk, jumlah, posisi, arah, warna, ukuran.',
    rumus: ['Rotasi tetap: 45°, 90°, atau 180° per langkah.', 'Jumlah objek bertambah tetap (+1, +2) atau bertingkat (+1, +2, +3).', 'Pola selang-seling: gambar ke-1, 3, 5 punya pola sendiri; ke-2, 4, 6 punya pola lain.', 'Posisi berpindah tetap (satu kotak searah jarum jam).', 'Dua sifat bisa berubah bersamaan dengan siklus berbeda (bentuk siklus 2, warna siklus 3).'],
    cara: 'Amati satu sifat sekali saja, tuliskan perubahannya, lalu gabungkan hasil semua sifat.',
    langkah: ['Daftarkan sifat yang berubah dan yang tetap.', 'Cari aturan tiap sifat dari tiga gambar pertama.', 'Uji aturan pada gambar sisanya.', 'Terapkan ke langkah berikutnya, lalu cocokkan dengan opsi.'],
    trik: 'Jika satu sifat tampak acak, coba baca selang-seling (loncat satu gambar) atau baca per pasangan.',
    tanpaKalk: 'Cocokkan opsi sambil mencoret yang melanggar satu sifat saja (arah salah, warna salah).',
    mudah: ['Panah mengarah atas, kanan, bawah, …. Gambar berikutnya?', 'Panah berputar 90° searah jarum jam, jadi berikutnya mengarah ke kiri.'], sedang: ['Jumlah titik tiap gambar: 1, 2, 4, 7, …. Berikutnya?', 'Tambahannya 1, 2, 3, jadi berikutnya 7 + 4 = 11 titik.'], sulit: ['Urutan: segitiga hitam, lingkaran putih, segitiga abu-abu, lingkaran hitam, …. Berikutnya?', 'Bentuk bergantian (ke-5 segitiga). Warna bersiklus tiga: hitam, putih, abu-abu, jadi ke-5 putih: segitiga putih.'],
    salah: ['Hanya melihat satu sifat dan melewatkan sifat lain yang ikut berubah.', 'Mengira rotasi berlawanan arah jarum jam.'] });

  tiu({ id: 'tiu-analogigambar', s: 'analogigambar', judul: 'Figural: Analogi Gambar', level: 'Menengah',
    konsep: 'Bentuknya "A : B = C : ?". Cari aturan yang mengubah A menjadi B, lalu terapkan aturan <b>yang sama persis</b> pada C.',
    rumus: ['Jenis aturan: rotasi, pencerminan, penambahan atau pengurangan objek, pembalikan warna, perubahan ukuran, perpindahan posisi.', 'Pencerminan horizontal: kiri ↔ kanan; vertikal: atas ↔ bawah.', 'Rotasi 90° searah jarum jam: atas → kanan → bawah → kiri → atas.'],
    cara: 'Tulis aturannya dengan kalimat ("putar 90° searah jarum jam dan hitam menjadi putih"), baru terapkan ke C.',
    langkah: ['Bandingkan A dan B sifat per sifat.', 'Tuliskan aturan sebagai kalimat.', 'Terapkan ke C.', 'Pilih opsi yang cocok; bila dua cocok, periksa sifat yang terlewat.'],
    trik: 'Bila A dan B sama bentuk, aturannya hampir pasti pada warna, posisi, atau ukuran.',
    tanpaKalk: 'Coret opsi yang bentuk dasarnya berbeda dari C lebih dulu.',
    mudah: ['Lingkaran hitam → lingkaran putih. Persegi hitam → …?', 'Persegi putih (warna dibalik).'], sedang: ['Satu segitiga → dua segitiga. Satu persegi → …?', 'Dua persegi (jumlah dua kali lipat).'], sulit: ['Panah atas → panah kanan. Panah kiri → …?', 'Aturannya putar 90° searah jarum jam. Kiri diputar menjadi atas.'],
    salah: ['Menerapkan hanya sebagian aturan (rotasi saja, lupa warna).', 'Salah membedakan rotasi dengan pencerminan.'] });

  tiu({ id: 'tiu-matriks', s: 'matriks', judul: 'Figural: Penalaran Matriks', level: 'Lanjutan',
    konsep: 'Gambar tersusun dalam kotak 3 × 3 dan satu kotak kosong. Aturan berlaku <b>per baris</b>, <b>per kolom</b>, atau antar kotak (kotak 3 = kotak 1 dan 2 digabung).',
    rumus: ['Tiap baris/kolom memuat satu set bentuk yang sama dengan urutan berbeda.', 'Jumlah objek: kotak 3 = kotak 1 + kotak 2 (atau selisihnya).', 'Penggabungan: kotak 3 memuat gabungan kotak 1 dan 2.', 'Penggabungan dengan penghapusan (XOR): bagian yang muncul di kedua kotak hilang.', 'Perubahan konsisten ke kanan (rotasi tetap, warna bergeser).'],
    cara: 'Mulai dari baris atau kolom yang lengkap untuk menemukan aturan, lalu pakai di baris terakhir.',
    langkah: ['Periksa baris 1: cari aturan.', 'Uji di baris 2; jika gagal, coba aturan kolom.', 'Pakai aturan di baris 3 untuk kotak kosong.', 'Cek lagi dengan kolom sebagai verifikasi.'],
    trik: 'Hitung dulu jumlah objek per kotak, karena pola jumlah paling sering muncul dan paling cepat diuji.',
    tanpaKalk: 'Gunakan opsi sebagai penguji: coret yang jumlah objeknya tidak sesuai.',
    mudah: ['Tiap baris berisi persegi, segitiga, dan lingkaran masing-masing satu. Baris 3: persegi, segitiga, …', 'Lingkaran (bentuk yang belum muncul di baris itu).'], sedang: ['Jumlah titik per kotak. Baris 1: 1, 2, 3. Baris 2: 2, 3, 5. Baris 3: 3, 4, …', 'Kotak 3 = kotak 1 + kotak 2, jadi 3 + 4 = 7.'], sulit: ['Kotak 3 = gabungan kotak 1 dan 2, bagian yang muncul di keduanya dihapus. Kotak 1: lingkaran + garis. Kotak 2: garis + titik. Kotak 3?', 'Garis muncul di keduanya sehingga dihapus: lingkaran + titik.'],
    salah: ['Mengunci pada satu aturan lalu memaksakannya ke semua baris.', 'Lupa memeriksa aturan kolom bila aturan baris tidak cocok.'] });

  tiu({ id: 'tiu-bedagambar', s: 'beda', judul: 'Figural: Ketidaksamaan Gambar', level: 'Dasar',
    konsep: NON + 'Dari beberapa gambar, satu gambar berbeda sendiri. Cari sifat yang sama pada sebagian besar gambar, lalu pilih yang melanggarnya.',
    rumus: ['Sifat yang sering dipakai: jumlah sisi, jumlah objek, arah, simetri, warna, posisi objek kecil.'],
    cara: 'Bandingkan gambar secara berpasangan dan hitung sifat yang sama.',
    langkah: ['Hitung jumlah sisi dan objek.', 'Cek arah dan simetri.', 'Cek warna dan posisi.', 'Pilih gambar yang melanggar satu sifat yang dimiliki semua yang lain.'],
    trik: 'Jika tiga gambar simetris dan satu tidak, yang tidak simetris itulah jawabannya.', tanpaKalk: '-',
    mudah: ['Segitiga, segitiga, persegi, segitiga. Yang berbeda?', 'Persegi.'], sedang: ['Empat bintang, tiga di antaranya berujung lima dan satu berujung enam. Yang berbeda?', 'Bintang berujung enam.'], sulit: ['Empat gambar memuat dua objek; tiga di antaranya objek kecilnya di dalam bentuk besar, satu di luar. Yang berbeda?', 'Gambar yang objek kecilnya di luar.'],
    salah: ['Memilih berdasarkan kesan umum, bukan sifat yang dapat dihitung.'] });

  /* ---------- TWK ---------- */
  twk({ id: 'twk-pasalpenting', s: 'uud', judul: 'Pasal-Pasal UUD 1945 yang Sering Keluar', level: 'Dasar',
    pengertian: 'Soal TWK sering menanyakan "hal apa yang diatur Pasal sekian". Bagian ini merangkum pasal yang paling sering ditanyakan, dalam bahasa ringkas.',
    tujuan: 'Menghafal peta pasal kunci supaya mudah menjawab soal yang menyebut nomor pasal.',
    konsep: tabel(['Pasal', 'Mengatur'], [['1 ayat 1', 'Bentuk negara kesatuan berbentuk republik'], ['1 ayat 2', 'Kedaulatan di tangan rakyat, dilaksanakan menurut UUD'], ['1 ayat 3', 'Indonesia adalah negara hukum'], ['27 ayat 1', 'Persamaan kedudukan di hadapan hukum dan pemerintahan'], ['27 ayat 3', 'Hak dan kewajiban ikut serta dalam pembelaan negara'], ['28A', 'Hak untuk hidup dan mempertahankan kehidupan'], ['29 ayat 2', 'Negara menjamin kemerdekaan memeluk agama dan beribadah'], ['30', 'Hak dan kewajiban ikut serta dalam pertahanan dan keamanan negara'], ['31', 'Hak mendapat pendidikan; anggaran pendidikan minimal 20% dari APBN dan APBD'], ['33', 'Perekonomian nasional; bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat'], ['34', 'Fakir miskin dan anak terlantar dipelihara oleh negara'], ['35', 'Bendera negara Sang Merah Putih'], ['36', 'Bahasa negara adalah Bahasa Indonesia'], ['36A', 'Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika']]),
    hafal: ['Pasal 33 = ekonomi, Pasal 34 = kesejahteraan sosial (sering tertukar).', 'Pasal 31 = pendidikan; Pasal 29 = agama; Pasal 28A–28J = hak asasi manusia.', 'Pasal 27 ayat 3 dan Pasal 30 = bela negara dan pertahanan.', 'Pasal 37 ayat 5: bentuk NKRI tidak dapat dilakukan perubahan.'],
    harian: 'Saat kamu mendapat layanan publik tanpa dibeda-bedakan, itu pelaksanaan Pasal 27 ayat 1. Saat sekolah gratis tingkat dasar dibiayai negara, itu terkait Pasal 31.',
    kasus: '<b>Soal contoh:</b> "Kewajiban warga negara ikut serta dalam upaya pembelaan negara diatur dalam …" <b>Jawab:</b> Pasal 27 ayat (3), diperkuat Pasal 30 ayat (1).',
    trik: 'Ucapkan berurutan: <b>1 bentuk, 27 sama, 28 HAM, 29 agama, 30 bela, 31 didik, 33 ekonomi, 34 sosial</b>.',
    kunci: ['pasal', 'hak dan kewajiban', 'kedaulatan rakyat', 'negara hukum'],
    salah: ['Menukar Pasal 33 dan 34.', 'Menganggap Pasal 28 hanya satu hak, padahal 28A sampai 28J adalah satu bab HAM.'],
    ringkas: 'Hafal 10 pasal kunci dahulu, lalu lengkapi ayatnya lewat flashcard.' });

  twk({ id: 'twk-lembaga', s: 'nkri', judul: 'Lembaga Negara Setelah Amandemen', level: 'Menengah',
    pengertian: 'Setelah amandemen UUD 1945, tidak ada lagi lembaga tertinggi negara. MPR, DPR, DPD, Presiden, MA, MK, BPK, dan KY sejajar dan saling mengawasi (<i>checks and balances</i>).',
    tujuan: 'Mengenali tugas dan wewenang tiap lembaga untuk soal tentang sistem ketatanegaraan.',
    konsep: tabel(['Lembaga', 'Dasar', 'Tugas pokok'], [['MPR', 'Pasal 2–3', 'Terdiri atas anggota DPR dan DPD. Mengubah dan menetapkan UUD, melantik Presiden dan Wakil Presiden'], ['DPR', 'Pasal 20–20A', 'Membuat undang-undang bersama Presiden, menetapkan anggaran, mengawasi pemerintah'], ['DPD', 'Pasal 22C–22D', 'Mengajukan dan ikut membahas RUU tertentu yang berkaitan dengan daerah; tidak ikut memutus'], ['Presiden', 'Pasal 4, 6A, 7', 'Memegang kekuasaan pemerintahan; dipilih langsung; masa jabatan 5 tahun dan dapat dipilih kembali hanya satu kali'], ['Mahkamah Agung', 'Pasal 24A', 'Mengadili kasasi; menguji peraturan di bawah undang-undang terhadap undang-undang'], ['Mahkamah Konstitusi', 'Pasal 24C', '9 hakim; menguji undang-undang terhadap UUD; sengketa kewenangan lembaga negara; pembubaran partai politik; perselisihan hasil pemilu'], ['Komisi Yudisial', 'Pasal 24B', 'Mengusulkan pengangkatan hakim agung dan menjaga kehormatan serta perilaku hakim'], ['BPK', 'Pasal 23E', 'Memeriksa pengelolaan dan tanggung jawab keuangan negara']]) + alur(['Dibuat DPR dan Presiden', 'UU', 'Diuji ke MK terhadap UUD']),
    hafal: ['MPR = DPR + DPD.', 'Menguji UU terhadap UUD = Mahkamah Konstitusi; menguji peraturan di bawah UU = Mahkamah Agung.', 'Pemilu dilaksanakan lima tahun sekali (Pasal 22E).', 'Pembentukan UU: DPR memegang kekuasaan membentuk UU, dibahas bersama Presiden (Pasal 20).'],
    harian: 'Berita "UU diuji ke MK" atau "peraturan daerah dibatalkan MA" hampir setiap bulan muncul, dan keduanya menunjukkan pembagian wewenang di atas.',
    kasus: '<b>Kasus:</b> Seorang warga menilai pasal dalam sebuah UU melanggar haknya yang dijamin UUD. <b>Analisis:</b> ia mengajukan permohonan pengujian ke <b>Mahkamah Konstitusi</b>, karena yang diuji adalah UU terhadap UUD.',
    trik: 'Ingat huruf: <b>K</b>onstitusi → <b>M</b>ahkamah <b>K</b>onstitusi; <b>A</b>gung → peraturan di bawah UU.',
    kunci: ['checks and balances', 'pengujian', 'lembaga tinggi negara', 'keuangan negara'],
    salah: ['Menyebut MPR sebagai lembaga tertinggi (itu sebelum amandemen).', 'Mengira DPD ikut memutus UU.', 'Tertukar kewenangan uji MK dan MA.'],
    ringkas: 'Hafal pasangan lembaga dan satu wewenang khasnya, lalu lengkapi detailnya.' });

  twk({ id: 'twk-konsensus', s: 'bhinneka', judul: 'Empat Konsensus Kebangsaan', level: 'Dasar',
    pengertian: 'Empat konsensus kebangsaan (sering disebut empat pilar) adalah kesepakatan dasar bangsa: <b>Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika</b>.',
    tujuan: 'Kisi-kisi 2026 mencantumkan empat konsensus kebangsaan. Kamu perlu paham makna tiap pilar dan kaitan antarpilar.',
    konsep: tabel(['Pilar', 'Kedudukan', 'Contoh penerapan'], [['Pancasila', 'Dasar negara dan pandangan hidup', 'Musyawarah dalam rapat kantor'], ['UUD NRI 1945', 'Hukum dasar tertulis', 'Menaati peraturan yang berlaku'], ['NKRI', 'Bentuk negara kesatuan; bentuknya tidak dapat diubah (Pasal 37 ayat 5)', 'Menolak gerakan yang ingin memisahkan diri'], ['Bhinneka Tunggal Ika', 'Semboyan: berbeda-beda tetapi tetap satu (Pasal 36A)', 'Bergotong royong lintas suku dan agama']]),
    hafal: ['Semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular (masa Majapahit).', 'Hari Lahir Pancasila: 1 Juni. Pancasila ditetapkan sebagai dasar negara 18 Agustus 1945.', 'Pancasila adalah sumber dari segala sumber hukum negara.'],
    harian: 'Rekan satu timmu berbeda suku dan agama dengan kamu. Menghargai perbedaan itu dan tetap bekerja sama adalah wujud Bhinneka Tunggal Ika.',
    kasus: '<b>Kasus:</b> Seorang ASN menyebarkan unggahan yang menyudutkan suku tertentu. <b>Analisis:</b> bertentangan dengan Bhinneka Tunggal Ika dan persatuan Indonesia (sila ke-3); ASN wajib netral dan menjaga persatuan.',
    trik: 'Singkatan <b>P-U-N-B</b>: <b>P</b>ancasila, <b>U</b>UD, <b>N</b>KRI, <b>B</b>hinneka.',
    kunci: ['empat pilar', 'konsensus', 'persatuan', 'dasar negara'],
    salah: ['Menganggap Pancasila bisa diamandemen bersama pasal UUD.', 'Menukar Pembukaan dengan batang tubuh UUD.'],
    ringkas: 'Empat pilar saling menguatkan: Pancasila landasan, UUD aturan, NKRI wadah, Bhinneka cara hidup.' });
})();
