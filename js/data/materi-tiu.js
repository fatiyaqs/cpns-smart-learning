/* Materi TIU. Kisi-kisi: KepmenPANRB 674/2026. Contoh: [soal, pembahasan]. */
(function () {
  const M = CPNS.materi = CPNS.materi || [];
  const t = o => M.push(Object.assign({ k: 'TIU' }, o));

  t({ id: 'tiu-silogisme', s: 'silogisme', judul: 'Silogisme', level: 'Dasar',
    konsep: 'Menarik SATU kesimpulan yang pasti benar dari premis, tanpa menambah asumsi dari pengetahuanmu sendiri.',
    rumus: ['Modus ponens: p → q; p; maka q.', 'Modus tollens: p → q; bukan q; maka bukan p.', 'Silogisme: p → q; q → r; maka p → r.', 'Ingkaran "semua A adalah B" = "ada A yang bukan B".', 'p → q setara dengan (bukan q → bukan p).'],
    cara: 'Ubah setiap premis menjadi panah, sambungkan panahnya, lalu cek opsi.',
    langkah: ['Tandai kata "semua", "sebagian", "tidak ada", "jika".', 'Gambar lingkaran atau panah.', 'Cari term tengah yang muncul di dua premis lalu buang.', 'Pilih opsi yang tidak bisa dibantah.'],
    trik: 'Ada premis "sebagian" → kesimpulan pasti memakai "sebagian". Ada premis negatif → kesimpulan negatif.',
    tanpaKalk: 'Tidak perlu hitungan; pakai diagram Venn di kertas buram.',
    mudah: ['Semua PNS adalah ASN. Rina PNS. Kesimpulan?', 'Rina adalah ASN (modus ponens).'],
    sedang: ['Jika server mati, layanan manual. Layanan tidak manual. Kesimpulan?', 'Server tidak mati (modus tollens).'],
    sulit: ['Semua auditor teliti. Sebagian pegawai baru adalah auditor. Kesimpulan?', 'Sebagian pegawai baru teliti. Tidak boleh disimpulkan "semua pegawai baru teliti".'],
    salah: ['Membalik "semua A adalah B" menjadi "semua B adalah A".', 'Dari p → q dan q, menyimpulkan p (keliru).'] });

  t({ id: 'tiu-induktif', s: 'induktif', judul: 'Penalaran Induktif', level: 'Menengah',
    konsep: 'Kebalikan deduktif: dari beberapa fakta khusus, rumuskan pola atau perkiraan yang <b>paling berpeluang</b> benar.',
    rumus: ['Pola tambah: nₖ = a + (k−1)b.', 'Pola fungsi: keluaran = m × masukan + c.'],
    cara: 'Cari persamaan di semua data, uji ke setiap data, baru terapkan ke kasus baru.',
    langkah: ['Baca semua data.', 'Hitung selisih atau rasio.', 'Uji dugaan pola ke data lain.', 'Pilih generalisasi dengan tingkat keyakinan wajar.'],
    trik: 'Coret opsi berisi "pasti", "semua", "selalu", "hanya" bila datanya terbatas.',
    tanpaKalk: 'Hitung selisih dulu; hampir selalu lebih cepat daripada mencari rasio.',
    mudah: ['Pengunjung: 40, 45, 50, 55. Perkiraan berikutnya?', '60 (naik 5).'],
    sedang: ['3 → 10, 5 → 16, 7 → 22. Maka 9 → ?', '28 (keluaran = 3×masukan + 1).'],
    sulit: ['Tiga kantor yang memakai antrean daring mengalami penurunan waktu tunggu. Generalisasi?', 'Antrean daring kemungkinan berkaitan dengan turunnya waktu tunggu; belum membuktikan sebab tunggal.'],
    salah: ['Menggeneralisasi terlalu luas.', 'Hanya menguji pola pada satu data.'] });

  t({ id: 'tiu-analitis', s: 'analitis', judul: 'Analitis (Urutan, Posisi, Penjadwalan)', level: 'Lanjutan',
    konsep: 'Menyusun kombinasi yang memenuhi semua syarat.',
    rumus: ['A sebelum B: A ... B.', 'Tepat setelah: AB menempel.', 'Posisi melingkar n orang: (n−1)! susunan.'],
    cara: 'Buat tabel kosong, isi syarat yang pasti dulu, lalu eliminasi.',
    langkah: ['Buat kotak posisi.', 'Isi fakta pasti.', 'Gabungkan syarat berantai.', 'Coba kemungkinan tersisa.', 'Cek semua syarat.'],
    trik: 'Kadang lebih cepat menguji opsi: yang melanggar satu syarat langsung dicoret.',
    tanpaKalk: 'Gunakan singkatan huruf depan dan tanda panah.',
    mudah: ['A lebih tinggi dari B, B lebih tinggi dari C. Siapa terpendek?', 'C.'],
    sedang: ['P, Q, R antre. R tidak pertama. P tepat sebelum R. Jika Q terakhir, siapa kedua?', 'R (urutan P, R, Q).'],
    sulit: ['Lima orang piket Senin–Jumat. D Senin, E tepat setelah D, A Jumat, B sebelum C. Siapa Rabu?', 'B. Sisa Rabu–Kamis untuk B dan C dengan B lebih dulu.'],
    salah: ['Menganggap "sebelum" berarti "tepat sebelum".', 'Lupa mengecek satu syarat negatif.'] });

  t({ id: 'tiu-analogikata', s: 'analogikata', judul: 'Analogi Kata (latihan tambahan)', level: 'Dasar',
    konsep: '<div class="warn">Analogi kata <b>tidak tercantum</b> dalam kisi-kisi SKD 2026 (KepmenPANRB 674/2026). Materi ini hanya untuk melatih logika verbal dan tidak masuk simulasi.</div>Mencari pasangan kata dengan hubungan yang sama.',
    rumus: ['Hubungan umum: alat–fungsi, bagian–keseluruhan, profesi–tempat, sebab–akibat, sinonim, antonim.'],
    cara: 'Buat kalimat: "Dokter bekerja di rumah sakit", lalu pakai kalimat yang sama pada opsi.',
    langkah: ['Buat kalimat hubungan.', 'Uji tiap opsi.', 'Jika dua cocok, persempit kalimatnya.'],
    trik: 'Perhatikan arah hubungan (jangan terbalik).', tanpaKalk: '-',
    mudah: ['Guru : sekolah = dokter : …', 'rumah sakit.'], sedang: ['Lapar : makan = lelah : …', 'istirahat.'], sulit: ['Katalog : buku = menu : …', 'makanan (daftar pilihan dari sesuatu).'],
    salah: ['Terpancing asosiasi kata, bukan hubungannya.'] });

  t({ id: 'tiu-berhitung', s: 'berhitung', judul: 'Berhitung & Aritmetika', level: 'Dasar',
    konsep: 'Operasi hitung: urutan operasi, pecahan, desimal, persen, pangkat.',
    rumus: ['Urutan: kurung → pangkat/akar → × ÷ → + −.', 'a² − b² = (a−b)(a+b).', '(a±b)² = a² ± 2ab + b².', 'a% dari b = b% dari a.'],
    cara: 'Sederhanakan dulu sebelum mengalikan.',
    langkah: ['Lihat apakah ada pola (selisih kuadrat, faktor sama).', 'Ubah persen/desimal ke pecahan.', 'Coret yang sama.', 'Perkirakan hasil untuk membuang opsi.'],
    trik: '×5 = ×10÷2; ×25 = ×100÷4; ×125 = ×1000÷8. Kuadrat akhiran 5: 35² → 3×4=12, tempel 25 → 1225.',
    tanpaKalk: 'Hafal: 1/8 = 12,5%; 1/6 ≈ 16,67%; 3/8 = 37,5%; kuadrat 11–25.',
    mudah: ['25% × 480 = …', '480 ÷ 4 = 120.'], sedang: ['16% × 75 = …', '75% × 16 = 12 (dibalik).'], sulit: ['997² − 3² = …', '(997−3)(997+3) = 994 × 1000 = 994.000.'],
    salah: ['Mengerjakan + sebelum ×.', 'Salah menaruh koma desimal.'] });

  t({ id: 'tiu-deret', s: 'deret', judul: 'Deret Angka', level: 'Menengah',
    konsep: 'Menemukan pola hubungan antarangka.',
    rumus: ['Aritmetika: Uₙ = a + (n−1)b.', 'Geometri: Uₙ = a·rⁿ⁻¹.', 'Bertingkat: selisihnya membentuk deret.', 'Fibonacci: Uₙ = Uₙ₋₁ + Uₙ₋₂.'],
    cara: 'Cek selisih; jika tidak tetap, cek selisih dari selisih, rasio, lalu larik selang-seling.',
    langkah: ['Selisih.', 'Rasio.', 'Selang-seling (ganjil/genap).', 'Jumlah dua suku.', 'Operasi campuran (×2 +1).'],
    trik: 'Deret panjang (≥7 angka) biasanya dua atau tiga larik berselang.',
    tanpaKalk: 'Tulis selisih kecil di atas angka.',
    mudah: ['4, 9, 14, 19, …', '24.'], sedang: ['3, 5, 9, 15, 23, …', '33 (selisih 2,4,6,8,10).'], sulit: ['2, 30, 4, 27, 8, 24, …', '16 (larik ganjil ×2).'],
    salah: ['Berhenti setelah pola cocok pada dua suku saja.'] });

  t({ id: 'tiu-perbandingan', s: 'perbandingan', judul: 'Perbandingan Kuantitatif', level: 'Menengah',
    konsep: 'Membandingkan dua besaran x dan y: lebih besar, lebih kecil, sama, atau tidak dapat ditentukan.',
    rumus: ['Selesaikan x dan y terpisah.', 'x² = a berarti x = ±√a.'],
    cara: 'Hitung secukupnya untuk tahu mana lebih besar.',
    langkah: ['Perhatikan syarat (positif? bulat?).', 'Hitung x.', 'Hitung y.', 'Bandingkan; uji angka negatif dan nol bila variabel bebas.'],
    trik: 'Jika ada variabel tanpa syarat, curigai jawaban "tidak dapat ditentukan".',
    tanpaKalk: 'Bandingkan pecahan dengan kali silang: 5/8 vs 7/11 → 55 vs 56.',
    mudah: ['x = 30% dari 50, y = 50% dari 30', 'x = y = 15.'], sedang: ['x = 7/9, y = 10/13', '7×13 = 91 > 90, jadi x > y.'], sulit: ['x² = 49, y = 5', 'x = ±7, hubungan tidak dapat ditentukan.'],
    salah: ['Lupa nilai negatif.'] });

  t({ id: 'tiu-cerita', s: 'cerita', judul: 'Soal Cerita Matematika', level: 'Lanjutan',
    konsep: 'Menerjemahkan cerita menjadi persamaan.',
    rumus: ['Jarak = kecepatan × waktu.', 'Berpapasan: t = jarak / (v₁+v₂). Menyusul: t = jarak / (v₁−v₂).', 'Kerja bersama: 1/T = 1/a + 1/b.', 'Untung% = (jual − beli)/beli × 100%.', 'Berbalik nilai: a₁b₁ = a₂b₂.'],
    cara: 'Tulis yang diketahui, yang ditanya, lalu pilih rumus.',
    langkah: ['Baca pertanyaan dulu.', 'Catat data.', 'Samakan satuan.', 'Hitung.', 'Cek kewajaran jawaban.'],
    trik: 'Kerja bersama dua orang: T = ab/(a+b). Diskon 20% lalu 10% = bayar 72%, bukan diskon 30%.',
    tanpaKalk: 'Pakai angka ribuan yang disederhanakan (Rp240.000 → 240).',
    mudah: ['Harga Rp80.000 diskon 25%.', 'Rp60.000.'], sedang: ['A 6 jam, B 3 jam. Bersama?', '18/9 = 2 jam.'], sulit: ['Harga naik 20% lalu turun 20%. Perubahan?', '1,2 × 0,8 = 0,96 → turun 4%.'],
    salah: ['Menjumlahkan persen bertingkat.', 'Lupa mengubah menit ke jam.'] });

  const fig = [['serial', 'Serial Gambar', 'Melanjutkan urutan gambar.', 'Amati satu unsur dalam satu waktu: rotasi, jumlah, isi/warna, posisi.', ['Titik bergerak searah jarum jam tiap langkah', 'Panah berputar 45° dan titik bertambah', 'Tiga pola bersamaan: bentuk, warna, posisi'], 'Buang opsi yang salah pada satu unsur, lalu cek unsur berikutnya.'],
    ['analogigambar', 'Analogi Gambar', 'A : B = C : ?', 'Temukan apa yang berubah dari A ke B, lalu lakukan persis sama pada C.', ['Bidang kosong menjadi hitam', 'Gambar diputar 90°', 'Diputar dan jumlah unsur bertambah'], 'Sebutkan perubahan dengan kata-kata: "diputar kanan, titik tambah satu".'],
    ['matriks', 'Penalaran Matriks (Pola Gambar)', 'Melengkapi kotak 3×3.', 'Cek pola per baris, lalu per kolom.', ['Tiap baris satu warna', 'Tiap baris dan kolom memuat tiga bentuk berbeda', 'Jumlah benda 1-2-3 tidak berulang dalam baris/kolom'], 'Metode sudoku: cari unsur yang belum muncul di baris dan kolom terakhir.'],
    ['beda', 'Ketidaksamaan Gambar (latihan tambahan)', 'Mencari satu gambar yang berbeda.', 'Putar gambar dalam bayangan; yang tidak bisa disamakan lewat rotasi adalah cermin.', ['Jumlah sisi berbeda', 'Arah isi berbeda', 'Cerminan vs rotasi'], 'Ikuti arah bendera jarum: searah atau berlawanan.']];
  for (const [s, judul, apa, cara, contoh, trik] of fig) t({ id: 'tiu-' + s, s, judul, level: 'Menengah',
    konsep: (s === 'beda' ? '<div class="warn">Tidak tercantum dalam kisi-kisi 2026 (figural 2026: serial, analogi, penalaran matriks). Hanya latihan.</div>' : '') + apa,
    rumus: ['Rotasi: 45°, 90°, 135°, 180°; searah (+) atau berlawanan (−).', 'Cermin membalik arah, rotasi tidak.'],
    cara, langkah: ['Pilih satu unsur.', 'Tentukan polanya.', 'Eliminasi opsi.', 'Ulangi untuk unsur lain.'], trik, tanpaKalk: 'Tidak ada hitungan; latih ketelitian.',
    mudah: ['Pola mudah', contoh[0] + '.'], sedang: ['Pola sedang', contoh[1] + '.'], sulit: ['Pola sulit', contoh[2] + '.'],
    salah: ['Mengamati semua unsur sekaligus.', 'Tertukar rotasi dengan pencerminan.'] });
})();
