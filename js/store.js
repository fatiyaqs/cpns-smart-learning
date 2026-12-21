/* Penyimpanan hasil di browser (localStorage) + XP, streak, badge. XP tidak pernah memengaruhi skor CAT. */
(function (root) {
  'use strict';
  const C = root.CPNS, KEY = 'cpns-smart-v1';
  const kosong = () => ({ versi: 1, hasil: [], latihan: {}, soalStat: {}, dibaca: {}, nama: '', tanyaNama: false, xp: 0, badge: {}, hari: {}, tandai: {}, kartu: {}, sesi: null,
    set: { formasi: 'umum', target: 400, netra: false, targetMingguan: 150 } });
  const mem = {};
  const ls = (() => { try { const s = root.localStorage; s.setItem('_t', '1'); s.removeItem('_t'); return s; } catch (e) { return null; } })();
  const S = C.S = {};
  S.awet = !!ls;
  S.muat = () => {
    let d = null;
    try { d = JSON.parse(ls ? ls.getItem(KEY) : mem[KEY]); } catch (e) { /* data rusak: mulai baru */ }
    S.d = Object.assign(kosong(), d || {});
    S.d.set = Object.assign(kosong().set, S.d.set);
  };
  S.simpan = () => {
    const v = JSON.stringify(S.d);
    try { if (ls) ls.setItem(KEY, v); else mem[KEY] = v; } catch (e) { S.gagalSimpan = true; }
  };
  S.reset = () => { S.d = kosong(); S.simpan(); };
  S.impor = teks => {
    const d = JSON.parse(teks);
    if (!d || d.versi !== 1 || !Array.isArray(d.hasil)) throw new Error('Berkas bukan cadangan CPNS Smart Learning.');
    S.d = Object.assign(kosong(), d); S.simpan();
  };

  S.tgl = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  const hariIni = () => (S.d.hari[S.tgl()] = S.d.hari[S.tgl()] || { xp: 0, soal: 0, benar: 0 });
  S.streak = () => {
    const t = new Date(); let n = 0;
    if (!S.d.hari[S.tgl(t)]) t.setDate(t.getDate() - 1);
    while (S.d.hari[S.tgl(t)] && S.d.hari[S.tgl(t)].soal > 0) { n++; t.setDate(t.getDate() - 1); }
    return n;
  };
  S.minggu = () => {
    const t = new Date(); let soal = 0;
    for (let i = (t.getDay() + 6) % 7; i >= 0; i--) { const x = S.d.hari[S.tgl(t)]; if (x) soal += x.soal; t.setDate(t.getDate() - 1); }
    return soal;
  };

  C.LEVEL = [[0, 'CPNS Beginner'], [300, 'Junior Learner'], [900, 'Skilled Learner'], [2000, 'Advanced Learner'], [4000, 'CAT Challenger'], [7000, 'CPNS Master']];
  S.level = () => {
    let i = 0; while (i + 1 < C.LEVEL.length && S.d.xp >= C.LEVEL[i + 1][0]) i++;
    const bawah = C.LEVEL[i][0], atas = C.LEVEL[i + 1] ? C.LEVEL[i + 1][0] : null;
    return { no: i + 1, nama: C.LEVEL[i][1], atas, persen: atas ? Math.round(100 * (S.d.xp - bawah) / (atas - bawah)) : 100 };
  };
  S.xp = n => { S.d.xp += n; hariIni().xp += n; };

  C.BADGE = {
    pertama: ['Langkah Pertama', 'Menjawab soal pertama'], seratus: ['100 Soal', 'Mengerjakan 100 soal'], seribu: ['1000 Soal', 'Mengerjakan 1000 soal'],
    streak7: ['Konsisten 7 Hari', 'Streak 7 hari'], cat1: ['Peserta CAT', 'Menyelesaikan 1 simulasi'], cat10: ['Tahan Banting', '10 simulasi selesai'],
    lolos: ['Tembus Ambang Batas', 'Simulasi memenuhi ambang batas'], skor450: ['450+', 'Skor simulasi minimal 450'], baca: ['Kutu Buku', 'Semua materi dibaca'], boss: ['Penakluk Boss', 'Menang Boss Battle']
  };
  S.total = () => Object.values(S.d.latihan).reduce((a, t) => ({ n: a.n + t.n, benar: a.benar + t.benar }), { n: 0, benar: 0 });
  S.cekBadge = () => {
    const d = S.d, n = S.total().n, beri = (k, ok) => { if (ok && !d.badge[k]) d.badge[k] = S.tgl(); };
    beri('pertama', n >= 1); beri('seratus', n >= 100); beri('seribu', n >= 1000); beri('streak7', S.streak() >= 7);
    const unik = new Set(d.hasil.map(h => h.paket));
    beri('cat1', unik.size >= 1); beri('cat10', unik.size >= 10);
    beri('lolos', d.hasil.some(h => h.lolos)); beri('skor450', d.hasil.some(h => h.skor.total >= 450));
    beri('baca', (C.materi || []).every(m => d.dibaca[m.id]));
  };

  /* catat satu jawaban (game, latihan, atau simulasi) */
  S.catat = (q, pilih) => {
    const p = C.poin(q, pilih), ok = p === 5;
    const t = S.d.latihan[q.s] = S.d.latihan[q.s] || { k: q.k, n: 0, benar: 0, poin: 0, detik: 0, sebaran: [0, 0, 0, 0, 0, 0] };
    t.n++; t.poin += p; if (ok) t.benar++; t.sebaran[p]++;
    const st = S.d.soalStat[q.id] = S.d.soalStat[q.id] || [0, 0];
    st[0]++; if (ok) st[1]++;
    const h = hariIni(); h.soal++; if (ok) h.benar++;
  };
})(window);
