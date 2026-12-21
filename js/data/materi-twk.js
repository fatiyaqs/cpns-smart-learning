/* Materi TWK. Kisi-kisi: KepmenPANRB 674/2026 Lampiran I huruf F. */
(function () {
  const M = CPNS.materi = CPNS.materi || [];
  const tabel = (h, rows) => `<div class="tw"><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const alur = a => `<div class="alur">${a.map(x => `<span>${x}</span>`).join('<i>→</i>')}</div>`;
  const peta = (pusat, cabang) => `<div class="peta"><b>${pusat}</b><div>${cabang.map(([j, isi]) => `<section><h5>${j}</h5>${isi}</section>`).join('')}</div></div>`;
  const garis = a => `<ol class="garis">${a.map(([w, p]) => `<li><b>${w}</b> ${p}</li>`).join('')}</ol>`;
  const F = CPNS.FAKTA;
  const t = o => M.push(Object.assign({ k: 'TWK' }, o));

  t({ id: 'twk-nasionalisme', s: 'nasionalisme', judul: 'Nasionalisme', level: 'Dasar',
    pengertian: 'Nasionalisme adalah sikap mencintai bangsa sendiri dan menempatkan kepentingan bangsa di atas kepentingan pribadi atau golongan, <u>tanpa</u> merendahkan bangsa lain.',
    tujuan: 'Kisi-kisi 2026: mengukur kemampuan memahami dan mengaktualisasikan cinta tanah air, kesadaran berbangsa dan bernegara, penghargaan terhadap keberagaman, serta komitmen menjaga persatuan, sambil mempertahankan identitas nasional.',
    konsep: tabel(['Konsep', 'Artinya dalam bahasa sehari-hari', 'Contoh'], [['Nasionalisme', 'Bangga dan peduli pada bangsa sendiri, tetap hormat pada bangsa lain', 'Memakai produk lokal yang memenuhi syarat'], ['Chauvinisme', 'Cinta bangsa berlebihan sampai merendahkan bangsa lain', 'Menganggap semua produk asing sampah'], ['Patriotisme', 'Rela berkorban untuk tanah air', 'Relawan bencana'], ['Apatisme', 'Tidak peduli urusan bangsa', 'Golput tanpa alasan dan tidak mau tahu']]),
    hafal: ['Sumpah Pemuda 28 Oktober 1928: satu tanah air, satu bangsa, menjunjung bahasa persatuan.', 'Kebangkitan Nasional: 20 Mei (Budi Utomo, 1908).', 'UU No. 24 Tahun 2009 mengatur bendera, bahasa, lambang negara, dan lagu kebangsaan.', 'Tujuan negara (Pembukaan UUD 1945 alinea IV): melindungi bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ikut melaksanakan ketertiban dunia.'],
    harian: 'Kamu panitia 17-an di kantor. Ada usulan lomba hanya untuk pegawai tetap. Sikap nasionalis: libatkan semua, termasuk honorer dan petugas kebersihan, karena persatuan dibangun dari rasa diikutsertakan.',
    kasus: '<b>Kasus:</b> Instansi membeli perangkat. Produk dalam negeri memenuhi spesifikasi dan TKDN, harganya sedikit lebih mahal. <b>Analisis:</b> terapkan preferensi produk dalam negeri <u>sesuai aturan pengadaan</u>. Nasionalisme yang benar tetap taat prosedur: tidak menunjuk langsung, tidak mengabaikan mutu.',
    trik: 'Rumus <b>"CINTA"</b>: <b>C</b>inta produk & budaya, <b>I</b>ngat kepentingan bersama, <b>N</b>etral dari golongan, <b>T</b>aat aturan, <b>A</b>ktif berkontribusi.',
    kunci: ['cinta tanah air', 'kepentingan bangsa', 'persatuan', 'identitas nasional', 'produk dalam negeri'],
    salah: ['Memilih opsi yang paling "keras" membela Indonesia tetapi melanggar aturan atau merendahkan pihak lain.', 'Menolak semua hal asing. Keterbukaan boleh, asal identitas tetap terjaga.'],
    ringkas: 'Cari opsi yang pro kepentingan bangsa, taat aturan, merangkul semua, dan realistis.' });

  t({ id: 'twk-integritas', s: 'integritas', judul: 'Integritas', level: 'Dasar',
    pengertian: 'Integritas adalah selarasnya pikiran, ucapan, sikap, dan tindakan. Jujur tetap jujur, ada atau tidak ada yang mengawasi.',
    tujuan: 'Mengukur kemampuan menerapkan kejujuran, tanggung jawab, konsistensi, keteguhan moral, dan komitmen pada kepentingan bangsa dan negara.',
    konsep: tabel(['Istilah hukum', 'Bahasa sehari-harinya'], [['Gratifikasi', 'Pemberian apa pun (uang, barang, diskon, tiket) yang berkaitan dengan jabatan'], ['Suap', 'Pemberian yang disertai kesepakatan agar pejabat berbuat sesuatu'], ['Benturan kepentingan', 'Kepentingan pribadi bisa memengaruhi keputusan dinas'], ['Whistleblowing', 'Melaporkan pelanggaran lewat kanal resmi']]) + alur(['Ditawari pemberian', 'Tolak dengan sopan', 'Jika terlanjur diterima, lapor ke KPK/UPG', 'Batas lapor ke KPK: 30 hari kerja']),
    hafal: ['UU Tipikor (UU 31/1999 jo. UU 20/2001): gratifikasi yang berhubungan dengan jabatan dianggap suap bila tidak dilaporkan ke KPK paling lambat 30 hari kerja.', 'Core values ASN: <b>BerAKHLAK</b> (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif).', '9 nilai antikorupsi KPK: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil.'],
    harian: 'Parkir dinas tanpa dipakai dinas, atau menitip absen. Kecil, tetapi itulah latihan integritas.',
    kasus: '<b>Kasus:</b> Vendor milik kerabatmu ikut lelang yang kamu nilai. <b>Langkah:</b> nyatakan benturan kepentingan secara tertulis kepada atasan dan mundur dari penilaian, walaupun menurutmu kamu bisa objektif.',
    trik: 'Uji <b>"Kalau difoto dan dimuat berita, aku malu tidak?"</b> Jika malu, itu bukan pilihan berintegritas.',
    kunci: ['jujur', 'transparan', 'gratifikasi', 'benturan kepentingan', 'konsisten', 'akuntabel'],
    salah: ['Menerima pemberian lalu membagikannya ke rekan. Membagi bukan melapor.', 'Langsung menyebarkan tuduhan ke media sosial. Gunakan kanal resmi.'],
    ringkas: 'Tolak, nyatakan, laporkan lewat jalur resmi, tetap sopan.' });

  t({ id: 'twk-belanegara', s: 'belanegara', judul: 'Bela Negara', level: 'Dasar',
    pengertian: 'Bela negara adalah tekad, sikap, dan perilaku warga negara untuk menjaga kedaulatan, keutuhan wilayah, dan keselamatan bangsa. Bukan hanya angkat senjata.',
    tujuan: 'Mengukur pemahaman nilai dasar bela negara dan kemampuan awal bela negara sesuai peran masing-masing.',
    konsep: peta('5 Nilai Dasar Bela Negara', [['1. Cinta tanah air', 'Menjaga lingkungan, bangga produk dan budaya'], ['2. Sadar berbangsa & bernegara', 'Taat hukum, ikut pemilu'], ['3. Setia pada Pancasila', 'Menolak paham yang mengganti ideologi'], ['4. Rela berkorban', 'Waktu dan tenaga untuk kepentingan umum'], ['5. Kemampuan awal', 'Disiplin, sehat fisik dan mental, cakap digital']]),
    hafal: ['UUD 1945 Pasal 27 ayat (3): hak dan kewajiban ikut dalam upaya pembelaan negara.', 'Pasal 30 ayat (1): hak dan kewajiban ikut dalam usaha pertahanan dan keamanan negara.', 'UU 3/2002 Pertahanan Negara, Pasal 9: bela negara lewat pendidikan kewarganegaraan, latihan dasar kemiliteran wajib, pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi.', 'UU 23/2019 tentang Pengelolaan Sumber Daya Nasional (Komponen Cadangan bersifat sukarela).', 'Hari Bela Negara: 19 Desember (PDRI 1948).'],
    harian: 'Guru mengajar di daerah terpencil, programmer menutup celah keamanan server instansi, warga ikut ronda: semuanya bela negara.',
    kasus: '<b>Kasus:</b> Video palsu (deepfake) pimpinan instansi viral. <b>Langkah:</b> verifikasi, koordinasi dengan humas dan otoritas siber, klarifikasi lewat kanal resmi. Membalas dengan akun anonim justru menambah masalah.',
    trik: 'Ingat urutan <b>"CSSRK"</b>: Cinta, Sadar, Setia, Rela, Kemampuan.',
    kunci: ['kedaulatan', 'ancaman militer/nonmiliter', 'sesuai profesi', 'rela berkorban'],
    salah: ['Menganggap bela negara hanya tugas TNI.', 'Tertukar Pasal 27(3) (pembelaan negara) dengan Pasal 30 (pertahanan dan keamanan).'],
    ringkas: 'Setiap profesi bisa membela negara; pilih aksi nyata yang sesuai peran dan taat hukum.' });

  t({ id: 'twk-pancasila', s: 'pancasila', judul: 'Pancasila', level: 'Menengah',
    pengertian: 'Pancasila adalah dasar negara, ideologi nasional, dan pandangan hidup bangsa Indonesia. Kedudukannya sumber segala sumber hukum negara.',
    tujuan: 'Bagian dari empat konsensus kebangsaan: memahami, menganalisis, dan menerapkan nilai Pancasila.',
    konsep: tabel(['Sila', 'Bunyi', 'Lambang', 'Kata kunci'], [['1', F.SILA[0], 'Bintang', 'ibadah, toleransi antaragama'], ['2', F.SILA[1], 'Rantai emas', 'martabat, kemanusiaan, tidak diskriminatif'], ['3', F.SILA[2], 'Pohon beringin', 'persatuan, cinta tanah air'], ['4', F.SILA[3], 'Kepala banteng', 'musyawarah, mufakat, perwakilan'], ['5', F.SILA[4], 'Padi dan kapas', 'keadilan, gotong royong, hak orang lain']]) + garis([['29 Mei 1945', 'Muh. Yamin menyampaikan gagasan dasar negara.'], ['31 Mei 1945', 'Soepomo: negara integralistik.'], ['1 Juni 1945', 'Soekarno mengusulkan nama "Pancasila".'], ['22 Juni 1945', 'Piagam Jakarta (Panitia Sembilan).'], ['18 Agustus 1945', 'PPKI menetapkan rumusan resmi dalam Pembukaan UUD 1945.']]),
    hafal: ['Jumlah butir: sila 1 = 7, sila 2 = 10, sila 3 = 7, sila 4 = 10, sila 5 = 11 (total 45), TAP MPR I/MPR/2003.', 'Nilai dasar (tetap), nilai instrumental (aturan pelaksana), nilai praksis (praktik sehari-hari).', 'Ideologi terbuka punya dimensi realitas, idealisme, dan fleksibilitas.', 'Inpres 12/1968: urutan dan rumusan resmi Pancasila.'],
    harian: 'Rapat RT berbeda pendapat soal iuran: bahas bersama (sila 4), pastikan warga kurang mampu tidak terbebani (sila 5), jangan mengejek pendapat orang (sila 2).',
    kasus: '<b>Kasus:</b> Bantuan sosial justru dinikmati orang mampu karena data usang. Membenahi data adalah pengamalan <b>sila 5</b> (keadilan distributif).',
    trik: 'Cari <b>"korban"</b> utama dalam cerita: hak beribadah → 1; harga diri manusia → 2; perpecahan → 3; cara mengambil keputusan → 4; pembagian yang adil → 5.',
    kunci: ['musyawarah', 'toleransi', 'gotong royong', 'martabat', 'ideologi terbuka'],
    salah: ['Menjawab sila 3 untuk semua kasus yang ada kata "bersama". Gotong royong dalam butir ada di sila 5.', 'Mengira 1 Juni sebagai tanggal pengesahan. Pengesahan: 18 Agustus 1945.'],
    ringkas: 'Hafal lambang dan kata kunci tiap sila, lalu tentukan inti masalah kasusnya.' });

  t({ id: 'twk-uud', s: 'uud', judul: 'UUD NRI Tahun 1945', level: 'Menengah',
    pengertian: 'UUD NRI 1945 adalah hukum dasar tertulis tertinggi. Semua aturan di bawahnya tidak boleh bertentangan dengannya. (Konstitusi = "aturan main" paling dasar sebuah negara.)',
    tujuan: 'Memahami dan menerapkan isi konstitusi dalam kehidupan berbangsa.',
    konsep: tabel(['Alinea Pembukaan', 'Isi pokok'], [['I', 'Kemerdekaan hak segala bangsa; penjajahan harus dihapus'], ['II', 'Perjuangan telah sampai ke pintu gerbang kemerdekaan'], ['III', 'Atas berkat rahmat Allah Yang Maha Kuasa, rakyat menyatakan kemerdekaan'], ['IV', 'Tujuan negara, UUD, bentuk republik, dan Pancasila']]) + alur(['UUD NRI 1945', 'TAP MPR', 'UU / Perppu', 'PP', 'Perpres', 'Perda Provinsi', 'Perda Kab/Kota']) + garis([['18 Agustus 1945', 'UUD 1945 disahkan.'], ['1949', 'Konstitusi RIS.'], ['1950', 'UUDS 1950.'], ['5 Juli 1959', 'Dekrit: kembali ke UUD 1945.'], ['1999–2002', 'Empat kali amandemen.']]),
    hafal: ['Hierarki menurut UU 12/2011 (terakhir diubah UU 13/2022).', 'Setelah amandemen: 37 pasal utama, dengan pasal tambahan berhuruf (6A, 28A–28J, dll).', 'Kesepakatan amandemen: Pembukaan tidak diubah, NKRI dipertahankan, sistem presidensial dipertegas, Penjelasan dimasukkan ke pasal, perubahan dengan cara adendum.', 'Pasal favorit: 1(3), 27, 28A–J, 29, 30, 31, 33, 34.'],
    harian: 'Saat anak di lingkunganmu putus sekolah karena biaya, itu menyentuh hak pendidikan (Pasal 31).',
    kasus: '<b>Kasus:</b> Sebuah Perda bertentangan dengan UU. Perda diuji ke <b>Mahkamah Agung</b>. Kalau UU bertentangan dengan UUD, diuji ke <b>Mahkamah Konstitusi</b>.',
    trik: 'Kelompokkan: 1–3 bentuk & MPR; 4–16 Presiden; 18 daerah; 19–22 DPR, DPD, pemilu; 23 keuangan; 24 kehakiman; 26–34 warga negara; 35–36 simbol; 37 perubahan.',
    kunci: ['konstitusi', 'amandemen', 'checks and balances', 'hak warga negara'],
    salah: ['Tertukar Pasal 33 (ekonomi) dan 34 (kesejahteraan sosial).', 'Mengira Pembukaan bisa diamandemen.'],
    ringkas: 'Hafal peta pasal dulu, detail ayat menyusul lewat flashcard.',
    ekstra: () => '<h4>Tabel pasal untuk dihafal</h4>' + tabel(['Pasal', 'Mengatur'], F.PASAL.map(p => [p[0], p[1]])) });

  t({ id: 'twk-nkri', s: 'nkri', judul: 'NKRI, Sistem Ketatanegaraan & Tata Pemerintahan', level: 'Menengah',
    pengertian: 'NKRI berarti satu negara berdaulat (bukan federasi). Daerah punya otonomi, yaitu wewenang mengurus urusan sendiri, tetapi tetap bagian dari satu negara.',
    tujuan: 'Memahami bentuk negara, pembagian kekuasaan, lembaga negara, dan hubungan pusat-daerah.',
    konsep: peta('Pembagian kekuasaan', [['Legislatif', 'MPR, DPR, DPD'], ['Eksekutif', 'Presiden, Wapres, Menteri'], ['Yudikatif', 'MA, MK (+ KY menjaga etik hakim)'], ['Eksaminatif', 'BPK']]) + tabel(['Urusan pemerintahan (UU 23/2014)', 'Siapa', 'Contoh'], [['Absolut', 'Hanya pusat', 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, agama'], ['Konkuren', 'Dibagi pusat–provinsi–kab/kota', 'Pendidikan, kesehatan, pekerjaan umum'], ['Pemerintahan umum', 'Kewenangan Presiden', 'Pembinaan persatuan bangsa']]),
    hafal: ['Asas: desentralisasi (penyerahan), dekonsentrasi (pelimpahan ke wakil pusat), tugas pembantuan (penugasan).', 'Pasal 37 ayat (5): bentuk NKRI tidak dapat diubah.', 'Wawasan Nusantara: cara pandang kepulauan sebagai satu kesatuan; berakar pada Deklarasi Djuanda 1957.', 'ASN: PNS dan PPPK (UU 20/2023).'],
    harian: 'KTP diurus di dinas daerah (konkuren), paspor di kantor imigrasi (instansi pusat).',
    kasus: '<b>Kasus:</b> Bupati memungut retribusi kapal di jalur pelayaran internasional. Keliru, karena menyentuh urusan yang bukan kewenangan kabupaten.',
    trik: 'Urusan absolut: <b>"PoPeKe Yu-Mo-Ga"</b> (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, Agama).',
    kunci: ['otonomi daerah', 'desentralisasi', 'presidensial', 'checks and balances', 'kedaulatan'],
    salah: ['Mengira Presiden bisa membubarkan DPR (dilarang, Pasal 7C).', 'Mengira MPR masih lembaga tertinggi.'],
    ringkas: 'Tahu siapa berwenang apa: itulah inti soal ketatanegaraan.',
    ekstra: () => '<h4>Lembaga dan wewenangnya</h4>' + tabel(['Lembaga', 'Wewenang/tugas'], F.LEMBAGA) });

  t({ id: 'twk-bhinneka', s: 'bhinneka', judul: 'Bhinneka Tunggal Ika', level: 'Dasar',
    pengertian: '"Berbeda-beda tetapi tetap satu." Diambil dari Kakawin Sutasoma karya Mpu Tantular (masa Majapahit).',
    tujuan: 'Menerapkan persatuan dalam keberagaman di masyarakat dan tempat kerja.',
    konsep: tabel(['Sikap', 'Artinya', 'Hasil'], [['Toleransi', 'Menghormati perbedaan', 'Rukun'], ['Inklusif', 'Semua dilibatkan', 'Rasa memiliki'], ['Primordialisme', 'Terlalu mengutamakan asal-usul sendiri', 'Gesekan'], ['Etnosentrisme', 'Menilai budaya lain pakai ukuran sendiri', 'Prasangka'], ['Stereotip', 'Cap umum pada kelompok', 'Diskriminasi']]),
    hafal: ['Semboyan tertulis pada pita yang dicengkeram Garuda.', 'Pasal 36A UUD 1945.', 'PP 66/1951 tentang Lambang Negara.', 'Integrasi nasional: penyatuan perbedaan menjadi satu kesatuan; disintegrasi: perpecahan.'],
    harian: 'Menjadwalkan rapat tidak bertabrakan dengan waktu ibadah rekan.',
    kasus: '<b>Kasus:</b> Rekan diejek karena logatnya. Tegur pelakunya secara santun, ajak tim menghargai perbedaan, dan dukung rekan tersebut.',
    trik: 'Opsi benar biasanya <b>merangkul + berdialog + setara</b>. Opsi salah: menghindar, memisahkan, atau menyeragamkan.',
    kunci: ['toleransi', 'keberagaman', 'integrasi', 'kesetaraan'],
    salah: ['Menganggap "menghindari topik perbedaan" sebagai toleransi.', 'Menyeragamkan demi praktis.'],
    ringkas: 'Perbedaan dikelola, bukan dihapus.' });

  t({ id: 'twk-sejarah', s: 'sejarah', judul: 'Sejarah Perjuangan Bangsa', level: 'Lanjutan',
    pengertian: 'Rangkaian perjuangan dari perlawanan kedaerahan, pergerakan nasional, proklamasi, hingga mempertahankan kemerdekaan.',
    tujuan: 'Memetik nilai nasionalisme dan bela negara dari peristiwa sejarah.',
    konsep: alur(['Perlawanan kedaerahan (sebelum 1908)', 'Kebangkitan nasional (1908)', 'Persatuan (1928)', 'Proklamasi (1945)', 'Mempertahankan (1945–1949)', 'Mengisi kemerdekaan']) + tabel(['Sebelum 1908', 'Sesudah 1908'], [['Bersifat kedaerahan', 'Bersifat nasional'], ['Bergantung pada pemimpin kharismatik', 'Lewat organisasi modern'], ['Perlawanan fisik', 'Pendidikan, politik, diplomasi']]),
    hafal: ['BPUPKI diketuai Radjiman; PPKI diketuai Soekarno.', 'Teks proklamasi diketik Sayuti Melik di rumah Laksamana Maeda.', 'Diplomasi: Linggarjati → Renville → Roem-Royen → KMB.'],
    harian: 'Berorganisasi di kampus untuk satu tujuan bersama meneruskan pola perjuangan lewat organisasi.',
    kasus: '<b>Kasus:</b> Mengapa Sumpah Pemuda penting? Karena mengubah identitas "orang Jawa, Sumatra, Ambon" menjadi satu bangsa Indonesia.',
    trik: 'Rantai angka: <b>08 – 28 – 45 – 49</b> (bangkit, bersatu, merdeka, diakui).',
    kunci: ['kebangkitan nasional', 'proklamasi', 'diplomasi', 'konfrontasi', 'kedaulatan'],
    salah: ['Tertukar isi Linggarjati, Renville, dan Roem-Royen.', 'Tertukar BPUPKI dengan PPKI.'],
    ringkas: 'Hafal urutan dulu, baru tanggal.',
    ekstra: () => '<h4>Timeline lengkap</h4>' + garis([...F.SEJARAH].sort((a, b) => Date.parse(toISO(a[1])) - Date.parse(toISO(b[1]))).map(x => [x[1], x[0]])) });
  function toISO(s) {
    const B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const p = s.split(' ');
    return p.length === 1 ? `${p[0]}-01-01` : `${p[2]}-${String(B.indexOf(p[1]) + 1).padStart(2, '0')}-${p[0].padStart(2, '0')}`;
  }

  t({ id: 'twk-bahasa', s: 'bahasa', judul: 'Bahasa Indonesia', level: 'Menengah',
    pengertian: 'Kemampuan memahami bacaan dan memakai bahasa Indonesia dengan baik (sesuai situasi) dan benar (sesuai kaidah).',
    tujuan: 'Kisi-kisi 2026: menilai pengetahuan kebahasaan serta kemampuan memahami, menggunakan, mengevaluasi, dan merefleksi informasi.',
    konsep: tabel(['Kalimat efektif', 'Salah', 'Benar'], [['Tidak boros', 'Para pegawai-pegawai hadir', 'Para pegawai hadir'], ['Subjek jelas', 'Bagi peserta harap hadir', 'Peserta diharap hadir'], ['Tidak ganda', 'Agar supaya tertib', 'Agar tertib'], ['Paralel', 'Membaca, penulisan, dan diskusi', 'Membaca, menulis, dan berdiskusi']]) + tabel(['Jenis paragraf', 'Letak gagasan utama'], [['Deduktif', 'Awal'], ['Induktif', 'Akhir'], ['Campuran', 'Awal dan akhir']]),
    hafal: ['Pedoman ejaan: EYD Edisi V (2022).', '"di" dan "ke" sebagai kata depan ditulis terpisah: <i>di kantor</i>; sebagai imbuhan digabung: <i>ditulis</i>.', 'Setelah konjungsi antarkalimat diberi koma: <i>Oleh karena itu, …</i>', 'Sapaan dan jabatan yang diikuti nama ditulis kapital: <i>Bapak Camat</i>.'],
    harian: 'Menulis surel dinas: satu gagasan per kalimat, tanpa singkatan gaul.',
    kasus: '<b>Kasus:</b> "Dalam rapat itu membahas anggaran." Tidak bersubjek. Perbaikan: "Rapat itu membahas anggaran."',
    trik: 'Ide pokok: tanyakan "seluruh paragraf sedang membicarakan apa?" Contoh dan angka biasanya hanya penjelas.',
    kunci: ['gagasan utama', 'simpulan', 'kalimat efektif', 'kata baku', 'konjungsi'],
    salah: ['Memilih simpulan yang benar secara umum tetapi tidak ada di bacaan.', 'Menganggap kata yang sering diucapkan pasti baku.'],
    ringkas: 'Baca soalnya dulu, baru bacaannya.',
    ekstra: () => '<h4>Daftar kata baku</h4>' + tabel(['Baku', 'Tidak baku'], F.BAKU) });

  t({ id: 'twk-isu', s: 'nasionalisme', judul: 'Isu Kebangsaan & Wawasan Kebangsaan', level: 'Lanjutan',
    pengertian: 'Wawasan kebangsaan adalah cara pandang tentang diri dan lingkungan sebagai satu bangsa. Isu kebangsaan adalah tantangan aktual terhadap cara pandang itu.',
    tujuan: 'Menerapkan empat konsensus kebangsaan pada masalah masa kini.',
    konsep: tabel(['Isu', 'Risiko', 'Respons yang tepat'], [['Hoaks dan disinformasi', 'Polarisasi', 'Verifikasi, klarifikasi lewat kanal resmi'], ['Intoleransi & radikalisme', 'Perpecahan', 'Dialog, lapor sesuai prosedur'], ['Korupsi', 'Rusaknya kepercayaan', 'Pencegahan, transparansi'], ['Keamanan data', 'Kebocoran', 'Disiplin kata sandi, lapor insiden'], ['Netralitas ASN', 'Layanan memihak', 'Tidak berkampanye; layani setara']]),
    hafal: ['Empat konsensus: Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika.', 'ASN wajib netral dari politik praktis (UU 20/2023).'],
    harian: 'Sebelum meneruskan pesan di grup keluarga, cek sumbernya.',
    kasus: '<b>Kasus:</b> Rekan ASN mengajak menyukai unggahan kampanye calon. Tolak dengan sopan dan ingatkan kewajiban netral.',
    trik: 'Rumus <b>STOP</b>: Saring, Teliti sumber, Obrolkan dengan yang berwenang, baru Publikasikan klarifikasi.',
    kunci: ['netralitas', 'literasi digital', 'polarisasi', 'moderasi'],
    salah: ['Diam karena "bukan urusan saya".', 'Membalas provokasi dengan provokasi.'],
    ringkas: 'Verifikasi dulu, bertindak lewat jalur resmi, jaga persatuan.' });
})();
