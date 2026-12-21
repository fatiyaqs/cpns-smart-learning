/* Soal TWK berbasis fakta (UUD NRI 1945, TAP MPR I/MPR/2003, sejarah, kaidah bahasa). Tabel fakta juga dipakai materi dan flashcard. */
(function (root) {
  'use strict';
  const C = root.CPNS;
  const F = C.FAKTA = {};
  const pisah = s => s.trim().split('\n').map(l => l.trim().split('|'));

  F.SILA = ['Ketuhanan Yang Maha Esa', 'Kemanusiaan yang adil dan beradab', 'Persatuan Indonesia',
    'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', 'Keadilan sosial bagi seluruh rakyat Indonesia'];
  /* 45 butir pengamalan, TAP MPR No. I/MPR/2003 (diringkas) */
  F.BUTIR = [
    ['Menyatakan kepercayaan dan ketakwaan kepada Tuhan Yang Maha Esa', 'Percaya dan takwa sesuai agama dan kepercayaan masing-masing', 'Saling menghormati dan bekerja sama antarpemeluk agama dan penganut kepercayaan', 'Membina kerukunan hidup antarumat beragama', 'Memandang agama sebagai urusan hubungan pribadi manusia dengan Tuhan', 'Menghormati kebebasan orang lain menjalankan ibadah', 'Tidak memaksakan agama atau kepercayaan kepada orang lain'],
    ['Memperlakukan manusia sesuai harkat dan martabatnya', 'Mengakui persamaan derajat, hak, dan kewajiban asasi tanpa membeda-bedakan', 'Mengembangkan sikap saling mencintai sesama manusia', 'Mengembangkan tenggang rasa dan tepa selira', 'Tidak semena-mena terhadap orang lain', 'Menjunjung tinggi nilai kemanusiaan', 'Gemar melakukan kegiatan kemanusiaan', 'Berani membela kebenaran dan keadilan', 'Merasa sebagai bagian dari seluruh umat manusia', 'Menghormati dan bekerja sama dengan bangsa lain'],
    ['Menempatkan kepentingan bangsa di atas kepentingan pribadi dan golongan', 'Sanggup dan rela berkorban untuk bangsa dan negara', 'Mengembangkan rasa cinta tanah air dan bangsa', 'Bangga berkebangsaan dan bertanah air Indonesia', 'Memelihara ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial', 'Mengembangkan persatuan atas dasar Bhinneka Tunggal Ika', 'Memajukan pergaulan demi persatuan dan kesatuan bangsa'],
    ['Menyadari setiap warga mempunyai kedudukan, hak, dan kewajiban yang sama', 'Tidak memaksakan kehendak kepada orang lain', 'Mengutamakan musyawarah dalam mengambil keputusan bersama', 'Bermusyawarah mencapai mufakat dengan semangat kekeluargaan', 'Menghormati dan menjunjung tinggi setiap keputusan musyawarah', 'Melaksanakan hasil musyawarah dengan iktikad baik dan tanggung jawab', 'Mendahulukan kepentingan bersama di dalam musyawarah', 'Bermusyawarah dengan akal sehat dan hati nurani yang luhur', 'Mengambil keputusan yang dapat dipertanggungjawabkan secara moral kepada Tuhan', 'Memberikan kepercayaan kepada wakil-wakil untuk melaksanakan permusyawaratan'],
    ['Mengembangkan perbuatan luhur yang mencerminkan kekeluargaan dan gotong royong', 'Bersikap adil terhadap sesama', 'Menjaga keseimbangan antara hak dan kewajiban', 'Menghormati hak orang lain', 'Suka menolong orang lain agar dapat berdiri sendiri', 'Tidak menggunakan hak milik untuk pemerasan terhadap orang lain', 'Tidak menggunakan hak milik untuk pemborosan dan gaya hidup mewah', 'Tidak menggunakan hak milik untuk merugikan kepentingan umum', 'Suka bekerja keras', 'Menghargai hasil karya orang lain', 'Mewujudkan kemajuan yang merata dan berkeadilan sosial']
  ];

  F.PASAL = pisah(`1 ayat (1)|bentuk negara kesatuan dan bentuk pemerintahan republik
1 ayat (2)|kedaulatan di tangan rakyat
1 ayat (3)|Indonesia sebagai negara hukum
2 ayat (1)|susunan keanggotaan MPR
2 ayat (2)|sidang MPR sedikitnya sekali dalam lima tahun
3 ayat (1)|wewenang MPR mengubah dan menetapkan Undang-Undang Dasar
4 ayat (1)|Presiden memegang kekuasaan pemerintahan
5 ayat (1)|hak Presiden mengajukan rancangan undang-undang
5 ayat (2)|Presiden menetapkan peraturan pemerintah
6 ayat (1)|syarat calon Presiden dan Wakil Presiden
6A ayat (1)|pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat
7|masa jabatan Presiden dan Wakil Presiden
7A|alasan pemberhentian Presiden dalam masa jabatannya
7C|Presiden tidak dapat membekukan atau membubarkan DPR
8|penggantian Presiden yang berhalangan tetap
9|sumpah atau janji Presiden dan Wakil Presiden
10|kekuasaan tertinggi Presiden atas Angkatan Darat, Laut, dan Udara
11 ayat (1)|pernyataan perang dan pembuatan perdamaian dengan persetujuan DPR
12|pernyataan keadaan bahaya
13|pengangkatan duta dan konsul
14 ayat (1)|pemberian grasi dan rehabilitasi
14 ayat (2)|pemberian amnesti dan abolisi
15|pemberian gelar dan tanda jasa
16|dewan pertimbangan yang memberi nasihat kepada Presiden
17|kementerian negara
18 ayat (1)|pembagian NKRI atas provinsi, kabupaten, dan kota
18B|pengakuan satuan pemerintahan daerah khusus dan masyarakat hukum adat
19 ayat (1)|anggota DPR dipilih melalui pemilihan umum
20 ayat (1)|DPR memegang kekuasaan membentuk undang-undang
20A ayat (1)|fungsi legislasi, anggaran, dan pengawasan DPR
22 ayat (1)|peraturan pemerintah pengganti undang-undang
22D|wewenang Dewan Perwakilan Daerah
22E|pemilihan umum yang langsung, umum, bebas, rahasia, jujur, dan adil
23 ayat (1)|Anggaran Pendapatan dan Belanja Negara
23A|pajak dan pungutan yang bersifat memaksa
23D|bank sentral
23E|Badan Pemeriksa Keuangan
24 ayat (1)|kekuasaan kehakiman yang merdeka
24A|wewenang Mahkamah Agung
24B|Komisi Yudisial
24C|Mahkamah Konstitusi
25A|negara kepulauan yang berciri Nusantara
26|warga negara dan penduduk
27 ayat (1)|persamaan kedudukan warga negara di dalam hukum dan pemerintahan
27 ayat (2)|hak atas pekerjaan dan penghidupan yang layak
27 ayat (3)|hak dan kewajiban ikut serta dalam upaya pembelaan negara
28|kemerdekaan berserikat dan berkumpul
28A|hak untuk hidup dan mempertahankan kehidupan
28B|hak membentuk keluarga dan hak anak
28F|hak berkomunikasi dan memperoleh informasi
28H ayat (1)|hak hidup sejahtera lahir batin dan memperoleh pelayanan kesehatan
28I ayat (1)|hak asasi yang tidak dapat dikurangi dalam keadaan apa pun
28J|kewajiban menghormati hak asasi orang lain dan pembatasan hak
29 ayat (1)|negara berdasar atas Ketuhanan Yang Maha Esa
29 ayat (2)|jaminan negara atas kemerdekaan beragama dan beribadat
30 ayat (1)|hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara
30 ayat (2)|sistem pertahanan dan keamanan rakyat semesta
31 ayat (4)|anggaran pendidikan sekurang-kurangnya 20 persen
32 ayat (1)|pemajuan kebudayaan nasional Indonesia
32 ayat (2)|penghormatan dan pemeliharaan bahasa daerah
33 ayat (1)|perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan
33 ayat (2)|cabang produksi yang penting dikuasai oleh negara
33 ayat (3)|bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat
34 ayat (1)|fakir miskin dan anak terlantar dipelihara oleh negara
34 ayat (2)|pengembangan sistem jaminan sosial
35|Bendera Negara Sang Merah Putih
36|Bahasa Indonesia sebagai bahasa negara
36A|lambang negara Garuda Pancasila dan semboyan Bhinneka Tunggal Ika
36B|lagu kebangsaan Indonesia Raya
37 ayat (5)|bentuk Negara Kesatuan Republik Indonesia tidak dapat diubah`);

  F.LEMBAGA = pisah(`MPR|mengubah dan menetapkan Undang-Undang Dasar
MPR|melantik Presiden dan/atau Wakil Presiden
DPR|memegang kekuasaan membentuk undang-undang
DPR|menjalankan hak interpelasi, hak angket, dan hak menyatakan pendapat
DPD|mengajukan kepada DPR rancangan undang-undang yang berkaitan dengan otonomi daerah
BPK|memeriksa pengelolaan dan tanggung jawab keuangan negara
Mahkamah Agung|mengadili perkara pada tingkat kasasi
Mahkamah Agung|menguji peraturan di bawah undang-undang terhadap undang-undang
Mahkamah Konstitusi|menguji undang-undang terhadap Undang-Undang Dasar
Mahkamah Konstitusi|memutus pembubaran partai politik
Mahkamah Konstitusi|memutus perselisihan tentang hasil pemilihan umum
Komisi Yudisial|mengusulkan pengangkatan hakim agung
Presiden|menetapkan peraturan pemerintah untuk menjalankan undang-undang
Presiden|mengangkat dan memberhentikan menteri-menteri
Komisi Pemilihan Umum|menyelenggarakan pemilihan umum yang bersifat nasional, tetap, dan mandiri
Bank Indonesia|menjalankan kewenangan sebagai bank sentral
Komisi Pemberantasan Korupsi|melakukan pencegahan serta penindakan tindak pidana korupsi
Ombudsman Republik Indonesia|mengawasi penyelenggaraan pelayanan publik dan menangani maladministrasi
Komnas HAM|melakukan pemantauan dan penyelidikan pelanggaran hak asasi manusia
Badan Kepegawaian Negara|menyelenggarakan manajemen teknis ASN termasuk seleksi berbasis CAT
Kementerian PANRB|merumuskan kebijakan pendayagunaan aparatur negara dan reformasi birokrasi
Bawaslu|mengawasi penyelenggaraan pemilihan umum`);

  F.SEJARAH = pisah(`Berdirinya Budi Utomo|20 Mei 1908
Berdirinya Sarekat Dagang Islam di Surakarta|1905
Berdirinya Indische Partij|25 Desember 1912
Berdirinya Muhammadiyah|18 November 1912
Berdirinya Perhimpunan Nasional Indonesia (kelak Partai Nasional Indonesia)|4 Juli 1927
Berdirinya Taman Siswa|3 Juli 1922
Berdirinya Nahdlatul Ulama|31 Januari 1926
Kongres Pemuda II yang melahirkan Sumpah Pemuda|28 Oktober 1928
Kongres Perempuan Indonesia I|22 Desember 1928
Jepang menerima penyerahan Belanda melalui Perjanjian Kalijati|8 Maret 1942
Sidang pertama BPUPKI dimulai|29 Mei 1945
Pidato Soekarno tentang lahirnya Pancasila|1 Juni 1945
Panitia Sembilan menyepakati Piagam Jakarta|22 Juni 1945
Peristiwa Rengasdengklok|16 Agustus 1945
Proklamasi Kemerdekaan Indonesia|17 Agustus 1945
PPKI mengesahkan UUD 1945 dan memilih Presiden|18 Agustus 1945
Pertempuran Surabaya|10 November 1945
Bandung Lautan Api|23 Maret 1946
Perjanjian Linggarjati ditandatangani|25 Maret 1947
Agresi Militer Belanda I|21 Juli 1947
Perjanjian Renville|17 Januari 1948
Pemberontakan PKI di Madiun|18 September 1948
Agresi Militer Belanda II|19 Desember 1948
Pemerintah Darurat Republik Indonesia dibentuk di Sumatra|22 Desember 1948
Serangan Umum di Yogyakarta|1 Maret 1949
Perjanjian Roem-Royen|7 Mei 1949
Konferensi Meja Bundar dibuka di Den Haag|23 Agustus 1949
Pengakuan kedaulatan Indonesia oleh Belanda|27 Desember 1949
Indonesia kembali menjadi negara kesatuan dari RIS|17 Agustus 1950
Konferensi Asia Afrika di Bandung|18 April 1955
Pemilihan umum pertama untuk memilih anggota DPR|29 September 1955
Deklarasi Djuanda|13 Desember 1957
Dekrit Presiden kembali ke UUD 1945|5 Juli 1959
Pengumuman Trikora|19 Desember 1961
Pengumuman Dwikora|3 Mei 1964
Peristiwa Gerakan 30 September|30 September 1965
Surat Perintah Sebelas Maret|11 Maret 1966
Pembentukan ASEAN melalui Deklarasi Bangkok|8 Agustus 1967
Presiden Soeharto menyatakan berhenti|21 Mei 1998
Amandemen pertama UUD 1945 ditetapkan|19 Oktober 1999
Amandemen keempat UUD 1945 ditetapkan|10 Agustus 2002
Pemilihan Presiden langsung pertama (putaran pertama)|5 Juli 2004`);

  F.TOKOH = pisah(`Dr. Soetomo|pendiri organisasi Budi Utomo pada 1908
H. Samanhudi|pendiri Sarekat Dagang Islam di Surakarta
Ki Hajar Dewantara|pendiri Taman Siswa dan pelopor pendidikan nasional
K.H. Ahmad Dahlan|pendiri Muhammadiyah
K.H. Hasyim Asy'ari|pendiri Nahdlatul Ulama
Wage Rudolf Supratman|pencipta lagu Indonesia Raya
Sugondo Djojopuspito|ketua Kongres Pemuda II
Dr. K.R.T. Radjiman Wedyodiningrat|ketua BPUPKI
Mr. Soepomo|pengusul gagasan negara integralistik dalam sidang BPUPKI
Sayuti Melik|pengetik naskah proklamasi
Fatmawati|penjahit bendera pusaka Merah Putih
Latief Hendraningrat|pengibar bendera pada upacara proklamasi
Laksamana Tadashi Maeda|pemilik rumah tempat perumusan naskah proklamasi
Bung Tomo|pembakar semangat arek Surabaya melalui siaran radio
Jenderal Soedirman|panglima besar yang memimpin perang gerilya
Sjafruddin Prawiranegara|pemimpin Pemerintah Darurat Republik Indonesia
Sutan Sjahrir|Perdana Menteri yang memimpin delegasi Indonesia di Linggarjati
Amir Sjarifuddin|ketua delegasi Indonesia dalam Perundingan Renville
Mohammad Roem|ketua delegasi Indonesia dalam Perjanjian Roem-Royen
Mohammad Hatta|ketua delegasi Indonesia dalam Konferensi Meja Bundar
Ir. H. Djuanda Kartawidjaja|Perdana Menteri yang mendeklarasikan konsep negara kepulauan 1957
Ali Sastroamidjojo|Perdana Menteri Indonesia saat Konferensi Asia Afrika 1955
Adam Malik|Menteri Luar Negeri Indonesia penanda tangan Deklarasi Bangkok
R.A. Kartini|pelopor emansipasi perempuan melalui surat-suratnya
Pangeran Diponegoro|pemimpin Perang Jawa 1825-1830
Tuanku Imam Bonjol|pemimpin Perang Padri di Sumatra Barat
Pattimura|pemimpin perlawanan rakyat Maluku 1817
Cut Nyak Dhien|pejuang perempuan dalam Perang Aceh
Sultan Hasanuddin|raja Gowa yang melawan VOC dan dijuluki Ayam Jantan dari Timur
Sisingamangaraja XII|pemimpin perlawanan di Tanah Batak`);

  /* baku|tidak baku */
  F.BAKU = pisah(`apotek|apotik
aktivitas|aktifitas
analisis|analisa
antre|antri
asas|azas
atlet|atlit
cabai|cabe
cedera|cidera
daftar|daptar
diagnosis|diagnosa
ekstrem|ekstrim
elite|elit
embus|hembus
februari|pebruari
foto|photo
frekuensi|frekwensi
hakikat|hakekat
hierarki|hirarki
ijazah|ijasah
imbau|himbau
izin|ijin
jadwal|jadual
jenazah|jenasah
karier|karir
komoditas|komoditi
konkret|konkrit
kualitas|kwalitas
kuitansi|kwitansi
legalisasi|legalisir
lembap|lembab
makhluk|mahluk
manajemen|managemen
metode|metoda
miliar|milyar
mukjizat|mujizat
napas|nafas
nasihat|nasehat
november|nopember
objek|obyek
paham|faham
persentase|prosentase
praktik|praktek
provinsi|propinsi
rapor|raport
respons|respon
risiko|resiko
saksama|seksama
silakan|silahkan
sistem|sistim
standardisasi|standarisasi
subjek|subyek
survei|survey
teknik|tehnik
teladan|tauladan
terampil|trampil
utang|hutang
wujud|ujud
zaman|jaman
andal|handal
sekadar|sekedar
detail|detil
ubah|rubah
pikir|fikir
efektivitas|efektifitas
ambulans|ambulan
akuarium|aquarium
kategori|katagori
kreativitas|kreatifitas
museum|musium
zona|zone`);

  const soal = (arr, id, s, d, q, benar, salah, e, src) => arr.push({ id, k: 'TWK', s, d, q, o: [benar, ...salah], a: 0, e, src: src || 'Disusun platform', v: 'fakta' });
  const lain = (r, daftar, kecuali, n = 4) => r.shuffle([...new Set(daftar)].filter(x => !kecuali.includes(x))).slice(0, n);

  C.buatTWK = function () {
    const out = [], r = C.rng('twk');
    let i = 0; const id = s => `TWK-F-${s}-${String(++i).padStart(3, '0')}`;
    const semuaButir = F.BUTIR.flatMap((b, s) => b.map(t => ({ t, s })));
    const namaSila = n => `Sila ke-${n + 1}: ${F.SILA[n]}`;
    semuaButir.forEach(b => soal(out, id('pancasila'), 'pancasila', 1, `"${b.t}" merupakan pengamalan Pancasila, khususnya …`, namaSila(b.s),
      [0, 1, 2, 3, 4].filter(x => x !== b.s).map(namaSila), `Butir ini termasuk pengamalan ${namaSila(b.s)} menurut TAP MPR No. I/MPR/2003.`, 'TAP MPR No. I/MPR/2003'));
    semuaButir.forEach(b => soal(out, id('pancasila'), 'pancasila', 2, `Manakah yang merupakan pengamalan sila "${F.SILA[b.s]}"?`, b.t,
      lain(r, semuaButir.filter(x => x.s !== b.s).map(x => x.t), []), `"${b.t}" adalah butir sila ke-${b.s + 1}. Pilihan lain milik sila yang berbeda.`, 'TAP MPR No. I/MPR/2003'));

    const bersihPasal = F.PASAL.map(p => p[0]);
    F.PASAL.forEach(([p, isi]) => {
      soal(out, id('uud'), 'uud', 1, `Ketentuan mengenai ${isi} diatur dalam UUD NRI Tahun 1945 pada …`, `Pasal ${p}`,
        lain(r, bersihPasal, [p]).map(x => `Pasal ${x}`), `Pasal ${p} UUD NRI 1945 mengatur ${isi}.`, 'UUD NRI Tahun 1945');
      soal(out, id('uud'), 'uud', 2, `Pasal ${p} UUD NRI Tahun 1945 mengatur tentang …`, isi,
        lain(r, F.PASAL.map(x => x[1]), [isi]), `Pasal ${p}: ${isi}.`, 'UUD NRI Tahun 1945');
    });

    const namaL = F.LEMBAGA.map(x => x[0]);
    F.LEMBAGA.forEach(([l, w]) => {
      soal(out, id('nkri'), 'nkri', 1, `Lembaga yang berwenang atau bertugas ${w} adalah …`, l, lain(r, namaL, [l]), `${l} berwenang/bertugas ${w}.`);
      soal(out, id('nkri'), 'nkri', 2, `Manakah yang termasuk wewenang atau tugas ${l}?`, w,
        lain(r, F.LEMBAGA.filter(x => x[0] !== l).map(x => x[1]), []), `${w[0].toUpperCase() + w.slice(1)} adalah wewenang/tugas ${l}.`);
    });

    const tgl = F.SEJARAH.map(x => x[1]);
    F.SEJARAH.forEach(([ev, t]) => {
      soal(out, id('sejarah'), 'sejarah', 2, `${ev} terjadi pada …`, t, lain(r, tgl, [t]), `${ev}: ${t}.`);
      soal(out, id('sejarah'), 'sejarah', 2, `Peristiwa penting yang terjadi pada ${/^\d{4}$/.test(t) ? 'tahun' : 'tanggal'} ${t} adalah …`, ev,
        lain(r, F.SEJARAH.filter(x => x[1] !== t).map(x => x[0]), []), `Pada ${t}: ${ev}.`);
    });
    F.TOKOH.forEach(([n, p]) => {
      soal(out, id('sejarah'), 'sejarah', 1, `Tokoh yang dikenal sebagai ${p} adalah …`, n, lain(r, F.TOKOH.map(x => x[0]), [n]), `${n} adalah ${p}.`);
      soal(out, id('sejarah'), 'sejarah', 2, `Peran ${n} dalam sejarah perjuangan bangsa Indonesia adalah sebagai …`, p, lain(r, F.TOKOH.map(x => x[1]), [p]), `${n} adalah ${p}.`);
    });

    const salahSemua = F.BAKU.map(x => x[1]);
    F.BAKU.forEach(([b, s]) => soal(out, id('bahasa'), 'bahasa', 1, `Di antara kata berikut, manakah yang merupakan bentuk baku menurut KBBI?`, b,
      lain(r, salahSemua, [s]), `Bentuk baku: "${b}" (bukan "${s}"). Pilihan lain adalah bentuk tidak baku.`, 'KBBI'));
    return out;
  };
  C.addSoal(C.buatTWK());

  if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
