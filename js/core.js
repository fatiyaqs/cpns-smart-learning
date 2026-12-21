/* CPNS Smart Learning - mesin inti: aturan resmi, bank, perakitan paket, skor, analisis. */
(function (root) {
  'use strict';
  const C = root.CPNS = root.CPNS || {};
  C.bank = C.bank || [];

  /* Sumber: KepmenPANRB 674/2026 (ditetapkan 20 November 2026), Lampiran I huruf F dan Lampiran II. */
  C.RULES = {
    checked: '20 Desember 2026',
    comp: { TWK: 30, TIU: 35, TKP: 45 },
    max: { TWK: 150, TIU: 175, TKP: 225, total: 550 },
    minutes: 100,
    minutesNetra: 130,
    formasi: {
      umum: { nama: 'Kebutuhan umum', TWK: 65, TIU: 80, TKP: 166 },
      cumlaude: { nama: 'Cum laude / Diaspora', total: 311, TIU: 85 },
      disabilitas: { nama: 'Penyandang disabilitas / Putra-putri Papua', total: 286, TIU: 60 }
    }
  };

  C.TOPIK = {
    TWK: {
      nasionalisme: 'Nasionalisme', integritas: 'Integritas', belanegara: 'Bela Negara',
      pancasila: 'Pancasila', uud: 'UUD NRI 1945', nkri: 'NKRI & Ketatanegaraan',
      bhinneka: 'Bhinneka Tunggal Ika', sejarah: 'Sejarah Perjuangan', bahasa: 'Bahasa Indonesia'
    },
    TIU: {
      silogisme: 'Silogisme', induktif: 'Penalaran Induktif', analitis: 'Analitis', analogikata: 'Analogi Kata',
      berhitung: 'Berhitung', deret: 'Deret Angka', perbandingan: 'Perbandingan Kuantitatif', cerita: 'Soal Cerita',
      serial: 'Figural: Serial', analogigambar: 'Figural: Analogi', matriks: 'Figural: Penalaran Matriks', beda: 'Figural: Ketidaksamaan'
    },
    TKP: {
      pelayanan: 'Pelayanan Publik', jejaring: 'Jejaring Kerja', sosbud: 'Sosial Budaya',
      tik: 'Teknologi Informasi & Komunikasi', profesional: 'Profesionalisme', antiradikal: 'Anti Radikalisme'
    }
  };
  /* Analogi kata dan ketidaksamaan gambar tidak tercantum dalam kisi-kisi 2026: hanya untuk latihan. */
  C.NON_KISI = { analogikata: true, beda: true };
  C.namaTopik = s => C.TOPIK.TWK[s] || C.TOPIK.TIU[s] || C.TOPIK.TKP[s] || s;

  /* ---------- acak berbibit ---------- */
  C.rng = function (seed) {
    let a = 2166136261;
    for (const ch of String(seed)) a = Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0;
    const f = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = arr => arr[Math.floor(f() * arr.length)];
    f.shuffle = arr => {
      const x = arr.slice();
      for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
      return x;
    };
    return f;
  };

  /* Acak urutan opsi (stabil per id soal) agar posisi kunci tidak berpola. */
  C.acakOpsi = function (q) {
    const r = C.rng('opsi:' + q.id);
    const idx = r.shuffle(q.o.map((_, i) => i));
    const out = Object.assign({}, q, { o: idx.map(i => q.o[i]) });
    if (q.scores) out.scores = idx.map(i => q.scores[i]);
    else out.a = idx.indexOf(q.a);
    /* pembahasan yang menyebut "Opsi B" harus mengikuti urutan baru */
    if (q.e) out.e = q.e.replace(/\b([Oo]psi|[Pp]ilihan|[Jj]awaban)\s+([A-E])\b/g, (_, w, h) => w + ' ' + 'ABCDE'[idx.indexOf('ABCDE'.indexOf(h))]);
    return out;
  };

  C.addSoal = function (list) { for (const q of list) C.bank.push(C.acakOpsi(q)); };

  /* Hasil tinjauan kunci: 'salah' dibuang dari bank; 'ragu' hanya untuk latihan, dengan peringatan. */
  C.terapkanTinjauan = function (daftar) {
    C.bank = C.bank.filter(q => !(daftar[q.id] && daftar[q.id][0] === 'salah'));
    for (const q of C.bank) if (daftar[q.id]) { q.cek = daftar[q.id][1]; q.latihanSaja = true; }
  };
  C.catatanKunci = q => q.cek ? '⚠ Kunci meragukan: ' + q.cek : q.v === 'sumber' ? 'Kunci mengikuti file sumber, belum diverifikasi ahli.' : '';
  let _map = null;
  C.byId = id => {
    if (!_map || _map.size !== C.bank.length) _map = new Map(C.bank.map(q => [q.id, q]));
    return _map.get(id);
  };

  /* ---------- paket simulasi ---------- */
  C.PAKET = [];
  const TUJUAN = [
    ['Fondasi', 'Mengenali kemampuan awal dan materi yang belum dikuasai.', [0.6, 0.4, 0.0]],
    ['Penguatan Dasar', 'Memperkuat materi lemah, mulai melatih kecepatan.', [0.45, 0.4, 0.15]],
    ['Peningkatan Kemampuan', 'Ketepatan, penalaran, dan soal berbasis kasus.', [0.25, 0.6, 0.15]],
    ['Intermediate', 'Mengerjakan dalam batasan waktu.', [0.2, 0.6, 0.2]],
    ['Pengembangan Strategi', 'Menerapkan strategi urutan dan alokasi waktu.', [0.2, 0.55, 0.25]],
    ['Advanced', 'Menghadapi soal tingkat lebih tinggi.', [0.1, 0.5, 0.4]],
    ['Penguasaan Materi', 'Menguji konsistensi seluruh materi.', [0.2, 0.45, 0.35]],
    ['Intensive Practice', 'Ketahanan, konsentrasi, dan manajemen waktu.', [0.15, 0.45, 0.4]],
    ['Persiapan Akhir', 'Kondisi mendekati ujian sebenarnya.', [0.2, 0.5, 0.3]],
    ['Mastery Test', 'Menguji kesiapan sebelum ujian akhir.', [0.15, 0.45, 0.4]]
  ];
  for (let n = 1; n <= 30; n++) {
    const t = TUJUAN[Math.floor((n - 1) / 3)];
    C.PAKET.push({ id: 'S' + n, no: n, tahap: Math.floor((n - 1) / 3) + 1, nama: 'Simulasi ' + n, fase: t[0], tujuan: t[1], mix: t[2] });
  }
  [['F1', 'Realistic CAT Test', 'Mengukur kemampuan menghadapi ujian sebenarnya.', [0.3, 0.5, 0.2]],
   ['F2', 'Competitive CAT Test', 'Kesiapan bersaing: analitis, situasional, manajemen waktu.', [0.15, 0.45, 0.4]],
   ['F3', 'Final Mastery CAT Test', 'Ujian penentu tingkat kesiapan.', [0.2, 0.45, 0.35]]
  ].forEach((f, i) => C.PAKET.push({ id: f[0], no: i + 1, final: true, nama: 'Final Exam ' + (i + 1) + ': ' + f[1], fase: 'Ujian Akhir', tujuan: f[2], mix: f[3] }));

  /*
   * Rakit seluruh paket sekaligus. Soal dengan pemakaian paling sedikit selalu diambil dulu,
   * sehingga pengulangan baru terjadi setelah stok subtopik habis. Hasilnya deterministik.
   */
  let _rakit = null;
  C.rakit = function () {
    if (_rakit) return _rakit;
    const used = new Map(), out = {};
    const pools = {};
    for (const q of C.bank) {
      if (C.NON_KISI[q.s] || q.latihanSaja) continue;
      ((pools[q.k] = pools[q.k] || {})[q.s] = pools[q.k][q.s] || []).push(q);
    }
    /* final exam dirakit lebih dulu agar mendapat soal yang belum terpakai */
    for (const p of [...C.PAKET].sort((a, b) => !!b.final - !!a.final)) {
      const r = C.rng('paket:' + p.id), ids = [], dalam = new Set();
      for (const k of ['TWK', 'TIU', 'TKP']) {
        const subs = Object.keys(pools[k] || {}).sort();
        const antre = {};
        for (const s of subs) antre[s] = r.shuffle(pools[k][s]);
        const bag = [], ambil = Object.fromEntries(subs.map(s => [s, 0]));
        for (let i = 0; i < C.RULES.comp[k] && subs.length; i++) {
          /* jatah subtopik sebanding dengan stoknya agar tidak ada stok kecil yang terus diulang */
          const s = subs.reduce((m, x) => (ambil[x] + 0.5) / antre[x].length < (ambil[m] + 0.5) / antre[m].length ? x : m);
          ambil[s]++;
          const d = (x => x < p.mix[0] ? 1 : x < p.mix[0] + p.mix[1] ? 2 : 3)(r());
          let best = null, skor = Infinity;
          for (const q of antre[s]) {
            if (dalam.has(q.id)) continue;
            const v = (used.get(q.id) || 0) * 100 + Math.abs((q.d || 2) - d);
            if (v < skor) { skor = v; best = q; }
          }
          if (!best) continue;
          dalam.add(best.id); used.set(best.id, (used.get(best.id) || 0) + 1); bag.push(best.id);
        }
        ids.push(...bag);
      }
      out[p.id] = ids;
    }
    _rakit = out;
    return out;
  };
  C.resetRakit = () => { _rakit = null; };

  /* ---------- penilaian ---------- */
  C.poin = (q, pilih) => pilih == null ? 0 : q.scores ? q.scores[pilih] : (pilih === q.a ? 5 : 0);
  C.kunci = q => q.scores ? q.scores.indexOf(Math.max(...q.scores)) : q.a;

  C.nilai = function (ids, jawab, waktu) {
    const h = { skor: { TWK: 0, TIU: 0, TKP: 0, total: 0 }, benar: 0, salah: 0, kosong: 0, topik: {}, rinci: [] };
    for (const id of ids) {
      const q = C.byId(id);
      if (!q) continue;
      const c = jawab[id] == null ? null : jawab[id], p = C.poin(q, c);
      h.skor[q.k] += p; h.skor.total += p;
      const ok = c != null && p === 5;
      if (c == null) h.kosong++; else if (ok) h.benar++; else h.salah++;
      const t = h.topik[q.s] = h.topik[q.s] || { k: q.k, n: 0, benar: 0, poin: 0, detik: 0, sebaran: [0, 0, 0, 0, 0, 0] };
      t.n++; t.benar += ok ? 1 : 0; t.poin += p; t.detik += (waktu && waktu[id]) || 0; t.sebaran[p]++;
    }
    return h;
  };

  C.status = function (skor, formasiKey, target) {
    const f = C.RULES.formasi[formasiKey] || C.RULES.formasi.umum;
    const cek = f.total
      ? [{ nama: 'Total', nilai: skor.total, min: f.total }, { nama: 'TIU', nilai: skor.TIU, min: f.TIU }]
      : ['TWK', 'TIU', 'TKP'].map(k => ({ nama: k, nilai: skor[k], min: f[k] }));
    cek.forEach(c => { c.lolos = c.nilai >= c.min; });
    const lolos = cek.every(c => c.lolos);
    const kode = !lolos ? 1 : skor.total >= (target || 400) ? 3 : 2;
    const teks = ['', 'BELUM MEMENUHI SYARAT SKD', 'MEMENUHI AMBANG BATAS, TETAPI BELUM MEMASTIKAN LOLOS PERINGKAT', 'MEMENUHI SYARAT SIMULASI DAN SIAP BERSAING'][kode];
    return { kode, teks, cek, formasi: f.nama };
  };

  /* Kekuatan topik: TWK/TIU = persentase benar; TKP = persentase dari poin maksimum. */
  C.persen = t => t.n ? Math.round(100 * (t.k === 'TKP' ? t.poin / (5 * t.n) : t.benar / t.n)) : 0;
  C.level = function (p, n) {
    if (n < 3) return { kode: 0, nama: 'Data belum cukup' };
    if (p >= 85) return { kode: 5, nama: 'Sangat baik' };
    if (p >= 72) return { kode: 4, nama: 'Baik' };
    if (p >= 60) return { kode: 3, nama: 'Cukup' };
    if (p >= 45) return { kode: 2, nama: 'Perlu ditingkatkan' };
    return { kode: 1, nama: 'Prioritas utama' };
  };
  C.gabungTopik = function (listTopik) {
    const g = {};
    for (const map of listTopik) for (const [s, t] of Object.entries(map)) {
      const x = g[s] = g[s] || { k: t.k, n: 0, benar: 0, poin: 0, detik: 0, sebaran: [0, 0, 0, 0, 0, 0] };
      x.n += t.n; x.benar += t.benar; x.poin += t.poin; x.detik += t.detik || 0;
      (t.sebaran || []).forEach((v, i) => { x.sebaran[i] += v; });
    }
    return g;
  };

  if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
