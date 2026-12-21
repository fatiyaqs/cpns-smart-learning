/* Generator soal TIU. Kunci dihitung oleh program, jadi konsisten dengan pembahasannya. */
(function (root) {
  'use strict';
  const C = root.CPNS;
  const fmt = n => Number.isInteger(n) ? n.toLocaleString('id-ID') : String(Math.round(n * 100) / 100).replace('.', ',');
  const rp = n => 'Rp' + fmt(n);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);

  /* opsi angka: kunci + 4 pengecoh unik */
  function angka(r, benar, kandidat, format = fmt) {
    const set = [format(benar)];
    const tambah = v => { const s = format(v); if (Number.isFinite(v) && v >= 0 && !set.includes(s) && set.length < 5) set.push(s); };
    r.shuffle(kandidat).forEach(tambah);
    const step = Math.max(1, Math.round(Math.abs(benar) * 0.05));
    for (let i = 1; set.length < 5 && i < 50; i++) { tambah(benar + i * step); tambah(benar - i * step); }
    return { o: set, a: 0 };
  }
  const teks = (benar, salah) => ({ o: [benar, ...salah.slice(0, 4)], a: 0 });

  /* ================= NUMERIK ================= */
  const berhitung = [
    r => { const p = r.pick([10, 20, 25, 40, 50, 60, 75]), n = r.int(4, 48) * 20, q = r.int(3, 19), v = p * n / 100 + q * q;
      return { d: 1, q: `Nilai dari ${p}% × ${fmt(n)} + ${q}² adalah …`, ...angka(r, v, [v + q, v - q, p * n / 100 + 2 * q, v + 10, v - 10]),
        e: `${p}% × ${fmt(n)} = ${fmt(p * n / 100)} dan ${q}² = ${q * q}. Jumlahnya ${fmt(v)}. Trik: 25% = bagi 4, 50% = bagi 2, 75% = tiga perempat.` }; },
    r => { const a = r.int(11, 49) , b = r.int(11, 49), c = r.int(3, 12), v = (a + b) * c - a;
      return { d: 1, q: `(${a} + ${b}) × ${c} − ${a} = …`, ...angka(r, v, [a + b * c - a, v + c, v - c, (a + b) * c, v + 10]),
        e: `Kurung dahulu: ${a + b}. Kalikan ${c}: ${(a + b) * c}. Kurangi ${a}: ${v}.` }; },
    r => { const n = r.pick([25, 50, 125]), k = r.int(3, 30) * 4, v = k * n;
      return { d: 2, q: `Hasil dari ${k} × ${n} adalah …`, ...angka(r, v, [v + n, v - n, v + 100, v - 100, v * 2]),
        e: `Trik tanpa kalkulator: ×${n} = ×${n === 25 ? '100 lalu ÷4' : n === 50 ? '100 lalu ÷2' : '1000 lalu ÷8'}. Hasilnya ${fmt(v)}.` }; },
    r => { const a = r.int(21, 98), v = a * a - (a - 1) * (a + 1) + a;
      return { d: 3, q: `${a}² − (${a - 1} × ${a + 1}) + ${a} = …`, ...angka(r, v, [a, a - 1, a + 2, 2 * a, a * a]),
        e: `(${a} − 1)(${a} + 1) = ${a}² − 1, sehingga ${a}² − (${a}² − 1) = 1. Lalu 1 + ${a} = ${v}.` }; },
    r => { const d = r.pick([4, 5, 8]), x = r.int(1, d - 1), y = r.int(2, 9), n = d * r.int(6, 40), v = x * n / d + n * y / 10;
      return { d: 2, q: `${x}/${d} × ${n} + 0,${y} × ${n} = …`, ...angka(r, v, [v + d, v - d, x * n / d, v + n / 10, v - n / 10]),
        e: `${x}/${d} × ${n} = ${fmt(x * n / d)} dan 0,${y} × ${n} = ${fmt(n * y / 10)}. Jumlah: ${fmt(v)}.` }; }
  ];

  const deret = [
    r => { const a = r.int(2, 30), b = r.int(3, 17), s = [0, 1, 2, 3, 4].map(i => a + i * b), v = a + 5 * b;
      return { d: 1, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [v + 1, v - 1, v + b, v + 2, v - 2]), e: `Selisih tetap +${b}. Suku berikutnya ${s[4]} + ${b} = ${v}.` }; },
    r => { const a = r.int(2, 9), m = r.pick([2, 3]), s = [0, 1, 2, 3].map(i => a * m ** i), v = a * m ** 4;
      return { d: 1, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [v - a, v + a, v + s[3], s[3] + s[2], v * m]), e: `Setiap suku dikali ${m}. ${s[3]} × ${m} = ${v}.` }; },
    r => { const a = r.int(2, 25), d = r.int(2, 7), k = r.int(2, 5); const s = [a]; let step = d; for (let i = 0; i < 4; i++) { s.push(s[i] + step); step += k; }
      const v = s[4] + step;
      return { d: 2, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [v + k, v - k, s[4] + step - k - 1, v + 1, v - 1]), e: `Selisih antarsuku: ${s.slice(1).map((x, i) => x - s[i]).join(', ')} (bertambah ${k}). Selisih berikutnya ${step}, jadi ${s[4]} + ${step} = ${v}.` }; },
    r => { const a = r.int(2, 20), p = r.int(2, 9), b = r.int(40, 90), m = r.int(2, 8);
      const s = []; for (let i = 0; i < 4; i++) s.push(a + i * p, b - i * m); const v = a + 4 * p;
      return { d: 2, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [b - 4 * m, v + p, v - 1, v + 1, s[7] + p]), e: `Dua larik berselang. Posisi ganjil: ${a}, ${a + p}, ${a + 2 * p}, ${a + 3 * p} (+${p}). Suku ke-9 ada di larik ganjil: ${v}.` }; },
    r => { const a = r.int(2, 6), m = 2, t = r.int(1, 6); const s = [a]; for (let i = 0; i < 4; i++) s.push(s[i] * m + t); const v = s[4] * m + t;
      return { d: 3, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [s[4] * 2, s[4] * 2 - t, v + t, v + 2, v - 2]), e: `Pola: ×2 lalu +${t}. ${s[4]} × 2 + ${t} = ${v}.` }; },
    r => { const x = r.int(1, 12), y = r.int(2, 14); const s = [x, y]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); const v = s[5] + s[4];
      return { d: 3, q: `Lanjutkan deret: ${s.join(', ')}, …`, ...angka(r, v, [s[5] * 2, v - s[1], v + x, v + 2, v - 3]), e: `Setiap suku adalah jumlah dua suku sebelumnya: ${s[4]} + ${s[5]} = ${v}.` }; }
  ];

  const REL = ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', '2x = y'];
  function banding(r, x, y, e, d, soal) {
    const k = x > y ? 0 : x < y ? 1 : 2;
    return { d, q: soal, o: REL.slice(0, 5), a: k, e: e + ` Jadi ${REL[k]}.` };
  }
  const perbandingan = [
    r => { const p = r.pick([20, 25, 40, 50]), a = r.int(2, 30) * 20, q = r.pick([10, 30, 60, 75]), b = r.int(2, 30) * 20, x = p * a / 100, y = q * b / 100;
      if (2 * x === y) return null;
      return banding(r, x, y, `x = ${fmt(x)}, y = ${fmt(y)}.`, 1, `Jika x = ${p}% dari ${a} dan y = ${q}% dari ${b}, maka …`); },
    r => { const a = r.int(3, 19), b = r.int(2, 15), c = r.int(2, 9), x = (a * c + b - b) / c, y = r.pick([a - 2, a - 1, a, a + 1, a + 2]);
      if (2 * x === y) return null;
      return banding(r, x, y, `Dari ${c}x + ${b} = ${a * c + b} diperoleh x = ${x}. Dari y − ${b} = ${y - b} diperoleh y = ${y}.`, 2, `Diketahui ${c}x + ${b} = ${a * c + b} dan y − ${b} = ${y - b}. Maka …`); },
    r => { const n = r.int(4, 15), tanda = r.pick(['pos', 'bebas']);
      if (tanda === 'bebas') return { d: 3, q: `Diketahui x² = ${n * n} dan y = ${n - r.int(1, 3)}. Maka …`, o: REL, a: 3, e: `x bisa ${n} atau −${n}. Untuk x = ${n}, x > y; untuk x = −${n}, x < y. Maka hubungan tidak dapat ditentukan.` };
      const y = n + r.int(-2, 2);
      return banding(r, n, y, `Karena x positif, x = ${n}.`, 2, `Diketahui x² = ${n * n}, x > 0, dan y = ${y}. Maka …`); }
  ];

  const NAMA = ['Ani', 'Budi', 'Citra', 'Dodi', 'Eka', 'Fajar', 'Gita', 'Hadi', 'Intan', 'Joko', 'Kiki', 'Lina', 'Maya', 'Nanda', 'Oka', 'Putri', 'Rian', 'Sari', 'Tono', 'Wulan'];
  const BARANG = ['tas', 'sepatu', 'jaket', 'kipas angin', 'printer', 'meja kerja', 'kursi', 'lampu meja', 'jam dinding', 'rak arsip'];
  const cerita = [
    r => { const n = r.pick(NAMA), b = r.pick(BARANG), h = r.int(8, 40) * 10000, d = r.pick([10, 15, 20, 25, 30, 40]), v = h * (100 - d) / 100;
      return { d: 1, q: `${n} membeli ${b} seharga ${rp(h)} dengan diskon ${d}%. Jumlah yang dibayar ${n} adalah …`, ...angka(r, v, [h - d * 1000, h * d / 100, v + 5000, v - 5000, v + h / 10], rp), e: `Bayar = (100 − ${d})% × ${rp(h)} = ${rp(v)}.` }; },
    r => { const o1 = r.pick([4, 6, 8, 10, 12]), h1 = r.pick([6, 9, 12, 15, 18]), o2 = r.pick([3, 4, 6, 9, 12, 16, 18, 24]), v = o1 * h1 / o2;
      if (!Number.isInteger(v) || o1 === o2) return null;
      return { d: 2, q: `Sebuah pekerjaan selesai dalam ${h1} hari oleh ${o1} orang. Jika dikerjakan ${o2} orang dengan kecepatan yang sama, waktu yang diperlukan adalah … hari.`, ...angka(r, v, [h1 * o2 / o1, v + 1, v - 1, v + 2, h1]), e: `Perbandingan berbalik nilai: ${o1} × ${h1} = ${o2} × t, sehingga t = ${fmt(v)} hari.` }; },
    r => { const v1 = r.pick([40, 45, 50, 60]), v2 = r.pick([40, 50, 60, 75, 80]), t = r.int(2, 5), j = (v1 + v2) * t, [n1, n2] = r.shuffle(NAMA);
      return { d: 2, q: `Jarak kota P dan Q ${j} km. ${n1} berangkat dari P dengan kecepatan ${v1} km/jam, dan pada waktu yang sama ${n2} berangkat dari Q menuju P dengan kecepatan ${v2} km/jam. Keduanya berpapasan setelah … jam.`, ...angka(r, t, [t + 1, t - 1, t + 0.5, t + 2, j / v1]), e: `Berlawanan arah: kecepatan dijumlahkan, ${v1} + ${v2} = ${v1 + v2} km/jam. Waktu = ${j} ÷ ${v1 + v2} = ${t} jam.` }; },
    r => { const n = r.int(4, 8), rata = r.int(65, 85), baru = rata + r.int(1, 4), v = baru * (n + 1) - rata * n;
      return { d: 2, q: `Rata-rata nilai ${n} peserta adalah ${rata}. Setelah satu peserta bergabung, rata-ratanya menjadi ${baru}. Nilai peserta tersebut adalah …`, ...angka(r, v, [baru, baru + n, v - n, v + 1, v - 2]), e: `Total baru ${baru} × ${n + 1} = ${baru * (n + 1)}; total lama ${rata} × ${n} = ${rata * n}. Selisihnya ${v}.` }; },
    r => { const a = r.int(2, 5), b = a + r.int(1, 4), k = r.int(4, 15) * 1000, tot = (a + b) * k, v = (b - a) * k;
      return { d: 2, q: `Uang dua orang berbanding ${a} : ${b} dan jumlahnya ${rp(tot)}. Selisih uang mereka adalah …`, ...angka(r, v, [a * k, b * k, tot / 2, v + k, v - k], rp), e: `Satu bagian = ${rp(tot)} ÷ ${a + b} = ${rp(k)}. Selisih ${b - a} bagian = ${rp(v)}.` }; },
    r => { const [p, q, v] = r.pick([[6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [15, 30, 10], [8, 24, 6], [18, 36, 12], [21, 28, 12], [30, 45, 18], [14, 35, 10], [9, 18, 6], [24, 40, 15]]);
      return { d: 3, q: `Pipa A mengisi penuh sebuah bak dalam ${p} menit dan pipa B dalam ${q} menit. Jika keduanya dibuka bersamaan sejak bak kosong, bak penuh dalam … menit.`, ...angka(r, v, [(p + q) / 2, q - p, v + 1, v - 1, v + 3]), e: `Debit gabungan per menit = 1/${p} + 1/${q} = 1/${v}. Jadi ${v} menit.` }; },
    r => { const m = r.int(20, 80) * 1000, u = r.pick([10, 15, 20, 25, 30]), v = m * (100 + u) / 100;
      return { d: 1, q: `Pedagang membeli ${r.pick(BARANG)} seharga ${rp(m)} dan ingin untung ${u}%. Harga jualnya adalah …`, ...angka(r, v, [m + u * 100, v + 1000, v - 1000, m * u / 100, m * (100 - u) / 100], rp), e: `Harga jual = ${100 + u}% × ${rp(m)} = ${rp(v)}.` }; },
    r => { const u = r.int(4, 10), s = r.int(20, 32), t = r.int(2, 8), now = u, ayah = now + s; const v = ayah + t;
      return { d: 3, q: `Usia ayah saat ini ${s} tahun lebih tua daripada anaknya. ${t} tahun lagi jumlah usia keduanya ${ayah + now + 2 * t} tahun. Usia ayah ${t} tahun lagi adalah …`, ...angka(r, v, [ayah, now + t, v + 2, v - 2, v + s]), e: `Jumlah usia sekarang ${ayah + now}. Selisih ${s}, sehingga usia ayah = (${ayah + now} + ${s}) ÷ 2 = ${ayah}. ${t} tahun lagi: ${v}.` }; }
  ];

  /* ================= VERBAL ================= */
  const GOL = [['pegawai instansi', 'peserta apel pagi', 'pengguna kartu identitas'], ['bidan desa', 'tenaga kesehatan', 'peserta pelatihan darurat'], ['arsiparis', 'pengelola dokumen', 'orang yang teliti'],
    ['anggota tim audit', 'pemeriksa laporan', 'penanda tangan pakta integritas'], ['guru penggerak', 'pendidik', 'pembelajar aktif'], ['petugas loket', 'pelayan publik', 'orang yang wajib bersikap ramah'],
    ['analis kebijakan', 'penyusun rekomendasi', 'pembaca data'], ['peserta pelatihan dasar', 'calon PNS', 'penerima modul'], ['pranata komputer', 'pengelola sistem informasi', 'pemegang akses server'],
    ['penyuluh pertanian', 'petugas lapangan', 'pembuat laporan mingguan'], ['pustakawan', 'pengelola koleksi', 'pengguna katalog digital'], ['pengawas sekolah', 'penilai mutu', 'penyusun catatan evaluasi']];
  const ORANG = ['Raka', 'Sinta', 'Bagas', 'Dewi', 'Yusuf', 'Ratna', 'Galih', 'Nisa', 'Arif', 'Melati'];
  const silogisme = [
    r => { const [A, B, Cc] = r.pick(GOL), n = r.pick(ORANG);
      return { d: 1, q: `Semua ${A} adalah ${B}. Semua ${B} adalah ${Cc}. ${n} adalah ${A}. Kesimpulan yang pasti benar adalah …`, ...teks(`${n} adalah ${Cc}.`, [`${n} bukan ${Cc}.`, `Semua ${Cc} adalah ${A}.`, `Semua ${B} adalah ${A}.`, `${n} mungkin bukan ${B}.`]), e: `Rantai: ${n} → ${A} → ${B} → ${Cc}. Jadi ${n} pasti ${Cc}. Membalik "semua A adalah B" menjadi "semua B adalah A" tidak sah.` }; },
    r => { const [A, B, Cc] = r.pick(GOL), n = r.pick(ORANG);
      return { d: 2, q: `Semua ${A} adalah ${B}. Semua ${B} adalah ${Cc}. ${n} bukan ${Cc}. Kesimpulan yang pasti benar adalah …`, ...teks(`${n} bukan ${A}.`, [`${n} adalah ${A}.`, `${n} adalah ${B}.`, `${n} adalah ${B} tetapi bukan ${A}.`, `Sebagian ${A} bukan ${Cc}.`]), e: `Modus tollens: karena ${n} bukan ${Cc}, ia bukan ${B}, sehingga ia juga bukan ${A}.` }; },
    r => { const [A, B, Cc] = r.pick(GOL);
      return { d: 2, q: `Semua ${A} adalah ${B}. Sebagian ${A} adalah ${Cc}. Kesimpulan yang pasti benar adalah …`, ...teks(`Sebagian ${B} adalah ${Cc}.`, [`Semua ${B} adalah ${Cc}.`, `Semua ${Cc} adalah ${B}.`, `Tidak ada ${B} yang merupakan ${Cc}.`, `Semua ${B} adalah ${A}.`]), e: `Sebagian ${A} yang ${Cc} pasti juga ${B}. Maka ada ${B} yang ${Cc}. "Sebagian" tidak boleh diperluas menjadi "semua".` }; },
    r => { const [x, y, z] = r.pick([['hujan deras turun', 'saluran penuh', 'petugas piket disiagakan'], ['server dimatikan', 'aplikasi tidak bisa diakses', 'antrean dilayani manual'], ['anggaran disetujui', 'pelatihan diadakan', 'pegawai mendapat sertifikat'],
        ['berkas lengkap', 'permohonan diproses', 'pemohon menerima notifikasi'], ['listrik padam', 'genset dinyalakan', 'biaya bahan bakar bertambah'], ['target tercapai', 'tim mendapat apresiasi', 'foto tim dipajang']]);
      const bentuk = r.int(0, 1);
      return bentuk
        ? { d: 2, q: `Jika ${x}, maka ${y}. Jika ${y}, maka ${z}. Diketahui tidak benar bahwa ${z}. Kesimpulan yang tepat adalah …`, ...teks(`Tidak benar bahwa ${x}.`, [`Benar bahwa ${x}.`, `Benar bahwa ${y}.`, `${x[0].toUpperCase() + x.slice(1)} tetapi tidak benar ${y}.`, `Tidak dapat ditarik kesimpulan.`]), e: `Modus tollens berantai: tidak ${z} → tidak ${y} → tidak ${x}.` }
        : { d: 2, q: `Jika ${x}, maka ${y}. Jika ${y}, maka ${z}. Diketahui ${x}. Kesimpulan yang tepat adalah …`, ...teks(`Benar bahwa ${z}.`, [`Tidak benar bahwa ${z}.`, `Tidak benar bahwa ${y}.`, `Belum tentu ${y}.`, `Tidak dapat ditarik kesimpulan.`]), e: `Modus ponens berantai: ${x} → ${y} → ${z}.` }; }
  ];

  const induktif = [
    r => { const hari = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], a = r.int(3, 12) * 10, k = r.int(2, 6) * 5, layanan = r.pick(['pemohon KTP', 'pengunjung perpustakaan', 'pasien puskesmas', 'berkas perizinan', 'panggilan pengaduan', 'pengguna aplikasi antrean']);
      const s = hari.slice(0, 4).map((h, i) => `${h} ${a + i * k}`), v = a + 4 * k;
      return { d: 1, q: `Jumlah ${layanan} tercatat: ${s.join(', ')}. Jika pola berlanjut, perkiraan yang paling berpeluang benar untuk Jumat adalah …`, ...angka(r, v, [v + k, v - k, v + 5, v - 5, a * 2]), e: `Kenaikan tetap ${k} per hari, sehingga Jumat diperkirakan ${v}. Penalaran induktif menghasilkan perkiraan, bukan kepastian.` }; },
    r => { const [u, p, h] = r.pick([['unit', 'menerapkan antrean daring', 'waktu tunggu layanan turun'], ['kelurahan', 'membuka kanal pengaduan digital', 'jumlah keluhan yang tertangani naik'], ['sekolah', 'menjadwalkan membaca 15 menit', 'kunjungan perpustakaan naik'],
        ['kantor', 'memakai tanda tangan elektronik', 'penyelesaian surat lebih cepat'], ['puskesmas', 'mengirim pengingat jadwal lewat pesan', 'angka pasien mangkir turun'], ['desa', 'mengumumkan anggaran secara terbuka', 'partisipasi warga dalam musyawarah naik']]);
      const n = r.int(4, 9);
      return { d: 2, q: `Dari ${n} ${u} yang ${p}, seluruhnya melaporkan ${h}. Sementara itu, ${u} lain yang belum melakukannya tidak mengalami perubahan. Generalisasi yang paling tepat adalah …`,
        ...teks(`Kebijakan untuk ${p} kemungkinan berkaitan dengan ${h}.`, [`Semua ${u} di Indonesia pasti akan mengalami hal yang sama.`, `${h[0].toUpperCase() + h.slice(1)} hanya mungkin terjadi karena cara tersebut.`, `${u[0].toUpperCase() + u.slice(1)} yang belum menerapkan pasti berkinerja buruk.`, `Tidak ada hubungan apa pun antara keduanya.`]),
        e: `Kesimpulan induktif yang baik memakai tingkat keyakinan yang wajar ("kemungkinan"). Kata "pasti", "semua", dan "hanya" melampaui data.` }; },
    r => { const m = r.int(2, 5), t = r.int(1, 9), xs = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), v = xs[3] * m + t;
      return { d: 3, q: `Perhatikan pasangan (masukan → keluaran): ${xs.slice(0, 3).map(x => `${x} → ${x * m + t}`).join(', ')}. Berdasarkan pola yang sama, ${xs[3]} → …`, ...angka(r, v, [xs[3] * m, v + m, v - m, v + 1, v - 1]), e: `Aturan umum yang cocok untuk ketiga pasangan: keluaran = ${m} × masukan + ${t}. Maka ${xs[3]} → ${v}.` }; }
  ];

  const analitis = [
    r => { const o = r.shuffle(ORANG).slice(0, 5);
      const [hal, lebih] = r.pick([['tiba di kantor', 'lebih dahulu daripada'], ['menyelesaikan berkas', 'lebih cepat daripada'], ['mendapat giliran presentasi', 'lebih awal daripada']]);
      const klues = r.shuffle([0, 1, 2, 3].map(i => `${o[i]} ${lebih} ${o[i + 1]}`));
      const tanya = r.pick([0, 1, 2, 3, 4]), label = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'][tanya];
      return { d: tanya === 0 || tanya === 4 ? 2 : 3, q: `Lima pegawai ${hal}. Diketahui: ${klues.join('; ')}. Siapa yang berada pada urutan ${label}?`, ...teks(o[tanya], o.filter((_, i) => i !== tanya)), e: `Susun rantainya: ${o.join(' → ')}. Urutan ${label} adalah ${o[tanya]}.` }; },
    r => { const o = r.shuffle(ORANG).slice(0, 5), hari = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], i = r.int(0, 2);
      const tanya = r.int(0, 4);
      return { d: 3, q: `Lima orang (${r.shuffle(o).join(', ')}) piket Senin sampai Jumat, satu orang per hari. ${o[0]} piket hari Senin. ${o[1]} piket tepat sehari setelah ${o[0]}. ${o[4]} piket hari Jumat. ${o[2]} piket sebelum ${o[3]}. Siapa yang piket hari ${hari[tanya]}?`, ...teks(o[tanya], o.filter((_, k) => k !== tanya)), e: `Posisi pasti: Senin ${o[0]}, Selasa ${o[1]}, Jumat ${o[4]}. Sisa Rabu dan Kamis untuk ${o[2]} dan ${o[3]}; karena ${o[2]} lebih dulu, Rabu ${o[2]}, Kamis ${o[3]}.` }; },
    r => { const o = r.shuffle(ORANG).slice(0, 5), bid = r.shuffle(['keuangan', 'kepegawaian', 'hukum', 'humas', 'perencanaan']);
      const t = r.int(1, 3);
      return { d: 3, q: `Lima pegawai ditempatkan di lima bidang berbeda: ${r.shuffle(bid).join(', ')}. ${o[0]} di bidang ${bid[0]}. ${o[1]} tidak di bidang ${bid[2]} maupun ${bid[3]} maupun ${bid[4]}. ${o[2]} tidak di bidang ${bid[3]} maupun ${bid[4]}. ${o[3]} tidak di bidang ${bid[4]}. Di bidang apakah ${o[t]}?`, ...teks(bid[t], bid.filter((_, k) => k !== t)), e: `Eliminasi bertahap: ${o[1]} hanya bisa di ${bid[1]}; ${o[2]} lalu hanya bisa di ${bid[2]}; ${o[3]} di ${bid[3]}; ${o[4]} di ${bid[4]}. Jadi ${o[t]} di ${bid[t]}.` }; }
  ];

  /* ================= FIGURAL (SVG) ================= */
  const SISI = { segitiga: 3, persegi: 4, segilima: 5, segienam: 6 };
  const BENTUK = ['segitiga', 'persegi', 'segilima', 'segienam', 'lingkaran'];
  const ISI = ['none', '#94a3b8', 'currentColor'];
  function bentuk(nama, cx, cy, rad, isi, rot = 0) {
    const gaya = `fill="${ISI[isi]}" stroke="currentColor" stroke-width="2"`;
    if (nama === 'lingkaran') return `<circle cx="${cx}" cy="${cy}" r="${rad}" ${gaya}/>`;
    const n = SISI[nama], off = n === 4 ? Math.PI / 4 : -Math.PI / 2;
    const pts = Array.from({ length: n }, (_, i) => { const a = off + rot * Math.PI / 180 + 2 * Math.PI * i / n; return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`; });
    return `<polygon points="${pts.join(' ')}" ${gaya}/>`;
  }
  /* jarum berbendera (asimetris) + titik */
  function panah(sudut, titik) {
    let s = `<g transform="rotate(${sudut} 30 30)"><line x1="30" y1="30" x2="30" y2="8" stroke="currentColor" stroke-width="3"/><polygon points="30,6 44,12 30,19" fill="currentColor"/></g>`;
    for (let i = 0; i < titik; i++) s += `<circle cx="${10 + i * 9}" cy="52" r="3" fill="currentColor"/>`;
    return s;
  }
  const kotak = isi => `<svg class="fig" viewBox="0 0 60 60" role="img" aria-label="gambar">${isi}</svg>`;
  const tanda = kotak('<text x="30" y="40" text-anchor="middle" font-size="28" fill="currentColor">?</text>');
  const baris = arr => `<span class="figrow">${arr.join('')}</span>`;
  const gugus = (nama, n, isi) => Array.from({ length: n }, (_, i) => bentuk(nama, [30, 17, 43, 17, 43][n === 1 ? 0 : i + (n % 2 ? 0 : 1)], [30, 17, 17, 43, 43][n === 1 ? 0 : i + (n % 2 ? 0 : 1)], n === 1 ? 20 : 10, isi)).join('');
  const unik = (benar, calon) => { const o = [benar]; for (const c of calon) if (!o.includes(c) && o.length < 5) o.push(c); return o.length === 5 ? { o, a: 0 } : null; };

  const serial = [
    r => { const mulai = r.int(0, 7) * 45, step = r.pick([45, 90, 135, -45, -90, -135]), t0 = r.int(0, 1);
      const f = i => kotak(panah(mulai + step * i, t0 + i));
      const v = mulai + step * 4;
      const o = unik(f(4), r.shuffle([kotak(panah(v + 45, t0 + 4)), kotak(panah(v - 45, t0 + 4)), kotak(panah(v + 180, t0 + 4)), kotak(panah(v, t0 + 3)), kotak(panah(v + 90, t0 + 4)), kotak(panah(v, t0 + 2))]));
      return o && { d: 2, q: `Tentukan gambar selanjutnya.<br>${baris([f(0), f(1), f(2), f(3), tanda])}`, ...o, e: `Jarum berputar ${Math.abs(step)}° ${step > 0 ? 'searah' : 'berlawanan arah'} jarum jam tiap langkah, dan jumlah titik bertambah satu.` }; },
    r => { const a = r.pick(BENTUK), isi0 = r.int(0, 2), arah = r.pick([1, 2]);
      const urut = r.shuffle(BENTUK).slice(0, 3);
      const f = i => kotak(bentuk(urut[i % 3], 30, 30, 21, (isi0 + i * arah) % 3) + `<circle cx="${[8, 52, 52, 8][i % 4]}" cy="${[8, 8, 52, 52][i % 4]}" r="4" fill="currentColor"/>`);
      const salah = [];
      for (let s = 0; s < 3; s++) for (let w = 0; w < 3; w++) for (let p = 0; p < 4; p++) salah.push(kotak(bentuk(urut[s], 30, 30, 21, w) + `<circle cx="${[8, 52, 52, 8][p]}" cy="${[8, 8, 52, 52][p]}" r="4" fill="currentColor"/>`));
      const o = unik(f(4), r.shuffle(salah));
      return o && { d: 3, q: `Tentukan gambar selanjutnya.<br>${baris([f(0), f(1), f(2), f(3), tanda])}`, ...o, e: `Tiga pola berjalan sendiri-sendiri: bentuk berulang tiap 3 langkah, warna isi berganti berurutan, dan titik berpindah sudut searah jarum jam.` }; }
  ];

  const analogigambar = [
    r => { const [x, y] = r.shuffle(BENTUK), jenis = r.pick([['isi'], ['dalam'], ['jumlah']])[0], i1 = r.int(0, 1);
      const ubah = (n, i) => jenis === 'isi' ? bentuk(n, 30, 30, 20, i1 ? 2 : 1) : jenis === 'dalam' ? bentuk(n, 30, 30, 22, 0) + bentuk(n, 30, 30, 10, i1 ? 2 : 1) : gugus(n, i1 ? 3 : 2, 0);
      const benar = kotak(ubah(y));
      const calon = [kotak(ubah(x)), kotak(bentuk(y, 30, 30, 20, 0)), kotak(gugus(y, i1 ? 2 : 3, 0)), kotak(bentuk(y, 30, 30, 20, i1 ? 1 : 2)), kotak(bentuk(y, 30, 30, 22, 0) + bentuk(x, 30, 30, 10, i1 ? 2 : 1)), kotak(bentuk(x, 30, 30, 22, 0) + bentuk(y, 30, 30, 10, 2))];
      const o = unik(benar, r.shuffle(calon));
      return o && { d: jenis === 'isi' ? 1 : 2, q: `${baris([kotak(bentuk(x, 30, 30, 20, 0)), '<b class="fs">:</b>', kotak(ubah(x)), '<b class="fs">=</b>', kotak(bentuk(y, 30, 30, 20, 0)), '<b class="fs">:</b>', tanda])}`, ...o, e: `Hubungan pada pasangan pertama: ${jenis === 'isi' ? 'bidang diberi warna' : jenis === 'dalam' ? 'muncul bentuk serupa yang lebih kecil di dalamnya' : 'bentuk digandakan menjadi ' + (i1 ? 3 : 2)}. Terapkan pada gambar ketiga.` }; },
    r => { const s = r.int(0, 7) * 45, t = r.int(0, 7) * 45, putar = r.pick([90, 180, -90]), n = r.int(1, 2);
      const o = unik(kotak(panah(t + putar, n + 1)), r.shuffle([kotak(panah(t, n + 1)), kotak(panah(t - putar, n)), kotak(panah(t + putar, n)), kotak(panah(t + putar + 45, n + 1)), kotak(panah(t + putar - 45, n + 1)), kotak(panah(t + putar, n + 2))]));
      return o && { d: 2, q: `${baris([kotak(panah(s, n)), '<b class="fs">:</b>', kotak(panah(s + putar, n + 1)), '<b class="fs">=</b>', kotak(panah(t, n)), '<b class="fs">:</b>', tanda])}`, ...o, e: `Jarum diputar ${putar === 180 ? '180°' : Math.abs(putar) + '° ' + (putar > 0 ? 'searah' : 'berlawanan') + ' jarum jam'} dan titik bertambah satu.` }; }
  ];

  const matriks = [
    r => { const bs = r.shuffle(BENTUK).slice(0, 3), geser = r.pick([1, 2]), warna = r.shuffle([0, 1, 2]);
      const sel = (i, j) => kotak(bentuk(bs[(j + i * geser) % 3], 30, 30, 21, warna[i]));
      const cells = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cells.push(i === 2 && j === 2 ? tanda : sel(i, j));
      const salah = []; for (const b of bs) for (let w = 0; w < 3; w++) salah.push(kotak(bentuk(b, 30, 30, 21, w)));
      const o = unik(sel(2, 2), r.shuffle(salah));
      return o && { d: 2, q: `Lengkapi matriks berikut.<br><span class="matriks">${cells.join('')}</span>`, ...o, e: `Tiap baris memuat tiga bentuk berbeda (tiap kolom juga), sedangkan warna isi sama dalam satu baris.` }; },
    r => { const bs = r.shuffle(BENTUK).slice(0, 3), isi = r.int(0, 2), urut = r.pick([[1, 2, 3], [3, 1, 2], [2, 3, 1]]);
      const sel = (i, j) => kotak(gugus(bs[i], urut[(i + j) % 3], isi));
      const cells = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cells.push(i === 2 && j === 2 ? tanda : sel(i, j));
      const salah = []; for (const b of bs) for (let n = 1; n <= 3; n++) salah.push(kotak(gugus(b, n, isi)));
      const o = unik(sel(2, 2), r.shuffle(salah));
      return o && { d: 3, q: `Lengkapi matriks berikut.<br><span class="matriks">${cells.join('')}</span>`, ...o, e: `Baris menentukan bentuk. Dalam setiap baris dan kolom, jumlah benda 1, 2, dan 3 masing-masing muncul satu kali.` }; }
  ];

  const beda = [
    r => { const sudut = r.shuffle([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
      const cermin = `<g transform="translate(60 0) scale(-1 1)">${panah(sudut[0], 0)}</g>`;
      return { d: 3, q: 'Manakah gambar yang berbeda dari yang lain?', o: [kotak(cermin), ...sudut.slice(1).map(s => kotak(panah(s, 0)))], a: 0, e: 'Empat gambar merupakan hasil rotasi dari bentuk yang sama. Satu gambar adalah cerminannya (bendera menghadap ke sisi berlawanan).' }; }
  ];

  const GEN = { berhitung, deret, perbandingan, cerita, silogisme, induktif, analitis, serial, analogigambar, matriks, beda };
  /* Jumlah per subtopik cukup untuk 33 paket tanpa mengulang. */
  const KUOTA = { berhitung: 118, deret: 118, perbandingan: 118, cerita: 118, silogisme: 118, induktif: 118, analitis: 118, serial: 118, analogigambar: 118, matriks: 118, beda: 60 };

  C.buatTIU = function () {
    const hasil = [];
    for (const [s, gens] of Object.entries(GEN)) {
      const r = C.rng('tiu:' + s), seen = new Set();
      let n = 0;
      for (let i = 0; n < KUOTA[s] && i < KUOTA[s] * 60; i++) {
        const g = gens[i % gens.length](r);
        if (!g || new Set(g.o).size !== g.o.length) continue;
        const key = s === 'beda' ? g.o.join('') : g.q + '|' + [...g.o].sort().join('|');
        if (seen.has(key)) continue;
        seen.add(key); n++;
        hasil.push(Object.assign({ id: `TIU-${s}-${String(n).padStart(3, '0')}`, k: 'TIU', s, src: 'Generator platform (kunci terhitung program)' }, g));
      }
    }
    return hasil;
  };
  C.addSoal(C.buatTIU());

  /* analogi kata: di luar kisi-kisi 2026, hanya untuk latihan. pasangan|jawaban|pengecoh... */
  C.addSoal(`Guru : Sekolah = Dokter : …|Rumah sakit|Stetoskop|Pasien|Obat|Resep
Lapar : Makan = Lelah : …|Istirahat|Bekerja|Keringat|Lemas|Olahraga
Katalog : Buku = Menu : …|Makanan|Restoran|Koki|Piring|Harga
Pilot : Pesawat = Masinis : …|Kereta api|Stasiun|Rel|Tiket|Penumpang
Benih : Pohon = Telur : …|Ayam|Sarang|Cangkang|Dapur|Kandang
Pena : Menulis = Pisau : …|Memotong|Tajam|Dapur|Besi|Asah
Roda : Sepeda = Daun : …|Pohon|Hijau|Hutan|Gugur|Akar
Gelap : Lampu = Panas : …|Kipas|Matahari|Keringat|Api|Siang
Dahaga : Air = Bodoh : …|Belajar|Sekolah|Guru|Buta|Malas
Nakhoda : Kapal = Dirigen : …|Orkestra|Tongkat|Lagu|Panggung|Penonton
Hulu : Hilir = Sebab : …|Akibat|Alasan|Sungai|Awal|Tanya
Termometer : Suhu = Barometer : …|Tekanan udara|Kecepatan angin|Kelembapan|Curah hujan|Ketinggian air
Petani : Cangkul = Penjahit : …|Jarum|Kain|Baju|Butik|Pola
Kaca : Pecah = Kertas : …|Sobek|Tulis|Putih|Tipis|Buku
Bab : Buku = Adegan : …|Drama|Aktor|Panggung|Sutradara|Tiket
`.trim().split('\n').map((l, i) => { const [p, ...o] = l.split('|'); return { id: `TIU-analogikata-${String(i + 1).padStart(3, '0')}`, k: 'TIU', s: 'analogikata', d: 1, q: p, o, a: 0, e: `Buat kalimat hubungan dari pasangan pertama, lalu pakai pada pasangan kedua: jawabannya "${o[0]}".`, src: 'Disusun platform (latihan, di luar kisi-kisi 2026)' }; }));
})(typeof window !== 'undefined' ? window : globalThis);
