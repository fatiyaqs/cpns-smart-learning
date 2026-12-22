/* Uji bank soal, perakitan 33 paket, dan penilaian. Jalankan: node tools/test.js */
const path = require('path');
const j = p => path.join(__dirname, '..', 'js', p);
['core.js', 'gen-tiu.js', 'gen-twk.js', 'data/bank-arsip.js', 'data/verifikasi.js', 'data/materi-twk.js', 'data/materi-tiu.js', 'data/materi-tkp.js', 'data/materi-tambahan.js'].forEach(f => require(j(f)));
const C = globalThis.CPNS;
let gagal = 0;
const cek = (ok, pesan) => { if (!ok) { gagal++; console.log('GAGAL:', pesan); } };

/* bank */
const idSet = new Set();
for (const q of C.bank) {
  cek(!idSet.has(q.id), 'id ganda ' + q.id); idSet.add(q.id);
  cek(q.o.length === 5 && new Set(q.o).size === 5, 'opsi tidak 5 unik ' + q.id);
  cek(q.q && q.e && q.src, 'soal tidak lengkap ' + q.id);
  cek(q.scores ? q.scores.includes(5) && q.scores.every(s => s >= 1 && s <= 5) : q.a >= 0 && q.a < 5, 'kunci tidak sah ' + q.id);
  cek(C.TOPIK[q.k][q.s], 'subtopik tidak dikenal ' + q.id + ' ' + q.s);
}

/* hasil tinjauan */
for (const [id, [status]] of Object.entries(C.TINJAUAN)) cek(status === 'salah' ? !idSet.has(id) : idSet.has(id), 'tinjauan tidak cocok ' + id);

/* paket */
const R = C.rakit();
const pakai = new Map();
cek(C.PAKET.length === 33, 'harus 33 paket');
for (const p of C.PAKET) {
  const ids = R[p.id], n = { TWK: 0, TIU: 0, TKP: 0 };
  ids.forEach(id => { n[C.byId(id).k]++; pakai.set(id, (pakai.get(id) || 0) + 1); });
  cek(ids.length === 110 && new Set(ids).size === 110, p.id + ' tidak 110 soal unik');
  cek(n.TWK === 30 && n.TIU === 35 && n.TKP === 45, p.id + ' komposisi ' + JSON.stringify(n));
  cek(ids.every(id => !C.byId(id).cek), p.id + ' memuat kunci meragukan');
  cek(ids.every(id => !C.NON_KISI[C.byId(id).s]), p.id + ' memuat soal di luar kisi-kisi');
}
const ulang = { TWK: [0, 0], TIU: [0, 0], TKP: [0, 0] };
for (const [id, v] of pakai) { const k = C.byId(id).k; ulang[k][0]++; ulang[k][1] = Math.max(ulang[k][1], v); }
const finalIds = ['F1', 'F2', 'F3'].flatMap(f => R[f]);
cek(new Set(finalIds).size === 330, 'soal antar final exam harus berbeda');
C.resetRakit();
cek(JSON.stringify(C.rakit()) === JSON.stringify(R), 'perakitan tidak deterministik');

/* penilaian */
const ids = R.S1, sempurna = {}, salah = {};
ids.forEach(id => { const q = C.byId(id); sempurna[id] = C.kunci(q); salah[id] = q.scores ? q.scores.indexOf(Math.min(...q.scores)) : (q.a + 1) % 5; });
let h = C.nilai(ids, sempurna);
cek(h.skor.TWK === 150 && h.skor.TIU === 175 && h.skor.TKP === 225 && h.skor.total === 550, 'skor sempurna ' + JSON.stringify(h.skor));
h = C.nilai(ids, {});
cek(h.skor.total === 0 && h.kosong === 110, 'skor kosong');
h = C.nilai(ids, salah);
cek(h.skor.TWK === 0 && h.skor.TIU === 0 && h.skor.TKP >= 45 && h.salah === 110, 'skor salah');
const st = (TWK, TIU, TKP, f, t) => C.status({ TWK, TIU, TKP, total: TWK + TIU + TKP }, f, t).kode;
cek(st(65, 80, 166, 'umum', 400) === 2, 'tepat ambang = 2');
cek(st(60, 175, 225, 'umum', 400) === 1, 'TWK kurang = 1');
cek(st(100, 120, 190, 'umum', 400) === 3, 'melampaui target = 3');
cek(st(60, 85, 166, 'cumlaude', 400) === 2, 'cumlaude 311');
cek(st(60, 80, 200, 'cumlaude', 400) === 1, 'cumlaude TIU < 85');
cek(st(60, 60, 166, 'disabilitas', 400) === 2, 'disabilitas 286');

/* materi */
for (const m of C.materi) cek(C.bank.filter(q => q.s === m.s).length >= 10, 'latihan kurang untuk ' + m.id);

const c = {}; C.bank.forEach(q => { c[q.k] = (c[q.k] || 0) + 1; });
console.log('bank', C.bank.length, c, '| materi', C.materi.length, '| [soal dipakai, maks pemakaian]', ulang);
console.log(gagal ? gagal + ' KEGAGALAN' : 'SEMUA LULUS');
process.exit(gagal ? 1 : 0);
