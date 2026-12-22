/*
 * Pengimpor soal TWK dan TKP dari teks PDF pengguna.
 * Hanya soal dengan 5 opsi utuh dan kunci/bobot yang terbaca jelas yang diterima.
 * Kunci TIDAK diubah; semuanya ditandai berasal dari sumber dan belum diverifikasi ahli.
 * Pakai: node tools/import-soal.js <folder-kerja berisi u.json, txt/ (pdftotext -layout), txtraw/ (pdftotext -raw)>
 */
const fs = require('fs'), path = require('path');
const W = process.argv[2];
const files = JSON.parse(fs.readFileSync(path.join(W, 'u.json'), 'utf8'))
  .filter(r => /Arsip_Latihan|TO \d+ CPNS TKP|TO \d+ CPNS TWK/i.test(r.p));

const bersih = s => s.replace(/\s+/g, ' ').replace(/[­]/g, '').trim();
const NOISE = /(XCOM\/SEBELAH|Halaman \d+|Arsip Latihan Soal CPNS|XXCCOOMM|^SIMULASI CAT BKN|^Pembahasan TO \d|^20\d\d$|^-- \d+ of)/i;
const QNUM = /^(?:(?:Nomor|SOAL|Soal)\s+)?0*(\d{1,3})(?:\s*[.)](?!\d)|\s+(?=\S)|$)/;
const OPT = /^\(?([A-E])[.)]\s+(.*)$/;
const KEYLINE = /^(?:(?:No\.?|Nomor|Soal|SOAL)\s*)?0*(\d{1,3})(?:\s*[.):]|\s|$)/;

function baris(file, mode) {
  return fs.readFileSync(path.join(W, mode, file.h + '.txt'), 'utf8')
    .split(/\r?\n/).map(s => s.replace(/\f/g, '').trim()).filter(s => s && !NOISE.test(s));
}

/* cari blok opsi A..E berurutan */
function blokOpsi(L) {
  const blok = [];
  for (let i = 0; i < L.length; i++) {
    let m = L[i].match(OPT);
    if (!m || m[1] !== 'A') continue;
    const o = [m[2]]; let j = i + 1, huruf = 'BCDE', k = 0;
    while (j < L.length && j < i + 60) {
      const n = L[j].match(OPT);
      if (n) { if (n[1] !== huruf[k]) break; o.push(n[2]); k++; j++; continue; }
      if (/^(Jawaban|Jawab|Pembahasan|Kunci|BAGIAN|BAB)\b/i.test(L[j])) break;
      if (KEYLINE.test(L[j]) && /^(?:(?:Nomor|SOAL|Soal)\s+)?\d{1,3}(\s*[.)]|\s+[A-Z[]|$)/.test(L[j])) break;
      /* baris sambungan opsi; setelah E hanya disambung bila kalimat belum selesai */
      if (o.length === 5 && /[.?!]["')]?$/.test(o[4].replace(/\s*\(\s*skor.*$/i, ''))) break;
      o[o.length - 1] += ' ' + L[j]; j++;
    }
    if (o.length === 5) { blok.push({ mulai: i, akhir: j, o: o.map(bersih) }); i = j - 1; }
  }
  return blok;
}

function soalDariBlok(L, blok) {
  let batas = 0, prev = 0;
  return blok.map(b => {
    let n = null, s = null, cocok = null;
    for (let i = b.mulai - 1; i >= Math.max(batas, b.mulai - 30); i--) {
      const m = L[i].match(QNUM);
      if (m && +m[1] >= 1 && +m[1] <= 110) {
        if (n == null) { n = +m[1]; s = i; }
        /* daftar pernyataan "1) ... 6)" di dalam soal juga cocok dengan pola nomor soal. Bila ada baris bernomor
           sama dengan nomor soal yang diharapkan (nomor sebelumnya + 1), pakai yang paling awal sebagai kepala soal. */
        if (+m[1] === prev + 1) cocok = { n: +m[1], s: i };
      }
    }
    if (cocok) {
      /* hanya bila di antara kepala soal dan opsi memang ada daftar bernomor 1, 2, ..., k */
      const urut = [];
      for (let i = cocok.s + 1; i < b.mulai; i++) { const m = L[i].match(QNUM); if (m) urut.push(+m[1]); }
      if (urut.length >= 2 && urut.every((v, i) => v === i + 1)) { n = cocok.n; s = cocok.s; }
    }
    batas = b.akhir; if (n != null) prev = n;
    if (n == null) return null;
    const kepala = L[s].replace(QNUM, '');
    return Object.assign(b, { n, s, teks: bersih([kepala, ...L.slice(s + 1, b.mulai)].join(' ')) });
  }).filter(Boolean);
}

const TOPIK = {
  TWK: [
    ['bahasa', /(ejaan|kalimat|paragraf|gagasan utama|ide pokok|kata baku|penulisan|bacaan|konjungsi|imbuhan|tanda baca|simpulan teks)/i],
    ['bhinneka', /(bhinneka|keberagaman|toleransi|multikultur|suku|keragaman)/i],
    ['belanegara', /(bela negara|pertahanan|komponen cadangan|siskamling|kedaulatan|ancaman)/i],
    ['integritas', /(integritas|gratifikasi|korupsi|suap|jujur|kejujuran|benturan kepentingan|konflik kepentingan)/i],
    ['sejarah', /(bpupki|ppki|proklamasi|sumpah pemuda|budi utomo|penjajah|kolonial|sejarah|1945\b.*perjuangan|pahlawan|diplomasi|perundingan|orde)/i],
    ['pancasila', /(pancasila|sila ke|sila )/i],
    ['uud', /(uud|pasal \d|amandemen|konstitusi|undang-undang dasar)/i],
    ['nkri', /(nkri|negara kesatuan|otonomi|presiden|dpr\b|mpr\b|mahkamah|pemerintah daerah|wilayah|lembaga negara)/i],
    ['nasionalisme', /(nasionalisme|cinta tanah air|produk dalam negeri|bangsa)/i]
  ],
  TKP: [
    ['antiradikal', /(radikal|ekstrem|intoleran|baiat|ideologi|kekerasan|paham )/i],
    ['pelayanan', /(pelayanan publik|loket|pemohon|masyarakat yang|warga|antrean|nasabah|pelanggan|pengunjung|layanan)/i],
    ['jejaring', /(jejaring|mitra|kolaborasi|kerja sama|lintas|koordinasi|instansi lain)/i],
    ['sosbud', /(sosial budaya|adat|budaya|daerah baru|suku|agama|logat|keberagaman|perbedaan)/i],
    ['tik', /(teknologi|aplikasi|digital|sistem informasi|data|komputer|siber|media sosial|daring)/i],
    ['profesional', /./]
  ]
};
const TAG = [[/anti[- ]?radikal/i, 'antiradikal'], [/pelayanan/i, 'pelayanan'], [/jejaring/i, 'jejaring'], [/sosial[- ]?budaya/i, 'sosbud'],
  [/teknologi|\bTIK\b/i, 'tik'], [/profesional/i, 'profesional'], [/nasionalisme/i, 'nasionalisme'], [/integritas/i, 'integritas'],
  [/bela[- ]?negara/i, 'belanegara'], [/bhinneka/i, 'bhinneka'], [/bahasa indonesia/i, 'bahasa'], [/pancasila/i, 'pancasila'],
  [/uud|konstitusi/i, 'uud'], [/nkri|ketatanegaraan/i, 'nkri'], [/sejarah/i, 'sejarah']];

function topik(k, teks, opsi) {
  const awal = teks.slice(0, 60);
  const tag = (awal.match(/^\[([^\]]+)\]/) || [])[1] || awal;
  for (const [re, s] of TAG) if (re.test(tag) && TOPIK[k].some(t => t[0] === s)) return s;
  const semua = teks + ' ' + opsi.join(' ');
  for (const [s, re] of TOPIK[k]) if (re.test(semua)) return s;
  return k === 'TWK' ? 'nasionalisme' : 'profesional';
}

/* bersihkan label di awal soal, mis. "[HOTS - Integritas]" atau "Nasionalisme" */
const rapikan = t => bersih(t.replace(/^\[[^\]]{1,80}\]\s*/, '')
  .replace(/^(?:•\s*)?(?:TWK|TKP)\s*(?:\([^)]*\)|•[^)]{0,30}\))?\s*/, '')
  .replace(/^(Nasionalisme|Integritas|Bela Negara|Pilar Negara|Bahasa Indonesia|Pelayanan Publik|Jejaring Kerja|Sosial Budaya|Teknologi Informasi (?:dan|&) Komunikasi|Profesionalisme|Anti[- ]Radikalisme)\s*(?=[A-Z])/, '')
  .replace(/^(?:Pilar Negara\s*)?(?:\([^)]{0,30}\)\s*)?/i, '').replace(/^(SEDANG|MUDAH|SULIT|Skor 1–5)\s+/i, ''));

function entriKunci(L, dari, sampai, nomor) {
  const e = {};
  let cur = null;
  for (let i = dari; i < sampai; i++) {
    const m = L[i].match(KEYLINE);
    if (m && nomor.has(+m[1])) { cur = +m[1]; (e[cur] = e[cur] || []).push({ teks: L[i].replace(KEYLINE, ''), baris: L[i].replace(KEYLINE, ''), tabel: /^0*\d{1,3}\s{2,}/.test(L[i]) }); continue; }
    if (/^(Kunci|KUNCI|C\. Kunci|B\. Kunci|BAGIAN|BAB)\b/.test(L[i])) { cur = null; continue; }
    const x = cur != null && e[cur][e[cur].length - 1];
    if (x && x.teks.length < 700) x.teks += ' ' + L[i];
  }
  return e;
}

function bobot(teks) {
  const s = {};
  const re = /(?<![A-Za-z])([A-E])\s*(?:[:=]\s*|\(\s*(?:Skor|Poin)?\s*[:=]?\s*)([1-5])(?!\d)/g;
  let m;
  while ((m = re.exec(teks))) if (s[m[1]] == null) s[m[1]] = +m[2];
  const v = 'ABCDE'.split('').map(h => s[h]);
  if (v.some(x => x == null) || !v.includes(5) || new Set(v).size < 4) return null;
  return { scores: v, sisa: bersih(teks.replace(re, '').replace(/[\[\]()|•]+/g, ' ')) };
}
function kunciTunggal(teks) {
  const m = teks.match(/^\s*(?:\[?(?:TWK|TIU|TKP)\]?)?\s*(?:\([^)]{0,30}\))?\s*(?:[—–\-:]\s*)?(?:(?:Kunci|KUNCI|Jawaban)\s*(?:Jawaban)?\s*:?\s*)?(?:Opsi\s+)?([A-E])(?![A-Za-z])[.):]?\s*(.*)$/);
  if (!m) return null;
  return { a: 'ABCDE'.indexOf(m[1]), sisa: bersih(m[2].replace(/^\([^)]{0,40}\)\s*/, '').replace(/^(TWK|TKP)\b/, '')) };
}

function rapikanBahas(t) {
  t = t.replace(/^[A-E]\s+(?=Skor)/, '').replace(/^\s*Skor(?: Tertinggi 5)?\s*:?\s*([A-E]\s*)?[,.\s—–-]*/i, '');
  t = t.split(/\bSkor\s*:/i)[0].replace(/(\s,)+\s*\.?/g, ' ');
  return bersih(t).slice(0, 600);
}

/* ambil deret nomor naik terpanjang: nomor yang menyimpang biasanya angka di dalam soal */
function urutNaik(qs) {
  const best = qs.map(() => 1), prev = qs.map(() => -1);
  let ujung = 0;
  for (let i = 0; i < qs.length; i++) {
    for (let j = 0; j < i; j++) if (qs[j].n < qs[i].n && best[j] + 1 > best[i]) { best[i] = best[j] + 1; prev[i] = j; }
    if (best[i] > best[ujung]) ujung = i;
  }
  const out = [];
  for (let i = ujung; i >= 0 && qs.length; i = prev[i]) out.unshift(qs[i]);
  return out;
}

let bentrok = 0;
const hasil = [], catatan = [];
function proses(f, mode, hasil) {
  const L = baris(f, mode), nama = f.p.split('\\').pop().replace(/\.pdf$/i, '');
  const soal = soalDariBlok(L, blokOpsi(L));
  let ok = 0;
  if (/^TO \d/i.test(nama)) {
    /* format pembahasan: daftar kedua memuat "(skor n)" di tiap opsi */
    let asal = null;
    for (const q of soalDariBlok(L, blokOpsi(L)).concat(blokOpsi(L).map(b => Object.assign(b, { skorSaja: true })))
      .sort((a, b) => a.mulai - b.mulai || (a.skorSaja ? 1 : -1))) {
      const s = q.o.map(o => +((o.match(/\(\s*skor\s*([1-5])\s*\)/i) || [])[1] || 0));
      if (s.every(Boolean)) {
        if (asal && new Set(s).size >= 4) {
          const teks = rapikan(asal.teks);
          const awal = L.slice(asal.akhir, q.mulai).join(' ');
          const pb = bersih((awal.split(/Pembahasan\s*:/i)[1] || ''));
          hasil.push({ k: 'TKP', teks, o: asal.o, scores: s, e: pb, src: `${nama}, no. ${asal.n}` }); ok++; asal = null;
        }
      } else if (!q.skorSaja) asal = q;
    }
    if (/TWK/i.test(nama)) {
      soal.forEach((q, x) => {
        const batas = soal[x + 1] ? soal[x + 1].s : q.akhir + 25;
        const sesudah = L.slice(q.akhir, Math.min(batas, q.akhir + 25)).join('\n');
        const RE = /\b(?:Jawab|Jawaban|Kunci)\s*:\s*([A-E])\b/i;
        const m = q.o[4].match(RE) || sesudah.match(RE);
        if (!m) return;
        const o = q.o.map(t => t.replace(/\s*\b(?:Jawab|Jawaban|Kunci)\s*:.*$/i, ''));
        const pb = bersih((sesudah.split(/Pembahasan\s*:?/i)[1] || '').split(/\n\s*\d{1,2}\.\s/)[0]);
        hasil.push({ k: 'TWK', teks: rapikan(q.teks), o, a: 'ABCDE'.indexOf(m[1].toUpperCase()), e: pb.slice(0, 700), src: `${nama}, no. ${q.n}` }); ok++;
      });
    }
  } else {
    /* bab baru = nomor kembali kecil setelah bab sebelumnya hampir selesai */
    const bab = [[]];
    let maks = 0;
    for (const q of soal) {
      if (q.n <= 2 && maks >= 90) { bab.push([]); maks = 0; }
      bab[bab.length - 1].push(q); maks = Math.max(maks, q.n);
    }
    /* bagian kunci per bab; bila tidak berlabel BAB, hanya ada satu */
    const kepala = [], sudah = new Set();
    L.forEach((t, i) => {
      const m = t.match(/KUNCI JAWABAN.*?\bBAB\s*(\d+)\s*(?:\(\d+ Soal\))?\s*(?:\(Paket.*)?$/i);
      if (m && !sudah.has(m[1])) { sudah.add(m[1]); kepala.push(i); }
    });
    if (!kepala.length) {
      const i = L.findIndex((t, x) => x > 100 && /^(BAGIAN IV:\s*)?(Kunci Jawaban|KUNCI JAWABAN)/.test(t));
      if (i >= 0) kepala.push(i);
      else if (soal.length) kepala.push(soal[soal.length - 1].akhir);
    }
    if (bab.length !== kepala.length) {
      catatan.push(`DITOLAK ${nama}: ${bab.length} bab soal tetapi ${kepala.length} bagian kunci`);
    } else for (let p = 0; p < bab.length; p++) {
      const qs = urutNaik(bab[p]);
      if (!qs.length) continue;
      const dari = kepala[p];
      let sampai = p + 1 < kepala.length ? kepala[p + 1] : L.length;
      const berikut = bab[p + 1] && bab[p + 1][0];
      if (berikut && berikut.s > dari && berikut.s < sampai) sampai = berikut.s;
      const nomor = new Set(qs.map(q => q.n));
      const ent = entriKunci(L, dari, sampai, nomor);
      const format100 = !qs.some(q => q.n > 100);
      const batasTWK = format100 && /^0?[1-5]_|^Arsip/i.test(nama) ? 40 : 30;
      for (const q of qs) {
        const k = q.n <= batasTWK ? 'TWK' : (q.n >= 66 && !(batasTWK === 40)) ? 'TKP' : null;
        if (!k || !ent[q.n]) continue;
        const terbaca = [];
        for (const kandidat of ent[q.n]) {
          const label = (kandidat.baris.match(/^\s*\[?(TWK|TIU|TKP)\b/) || [])[1];
          if (label && label !== k) continue;
          /* pada tata letak tabel, baris di bawah nomor bisa milik soal lain: pakai baris nomornya saja */
          const r = k === 'TKP' ? bobot(kandidat.tabel ? kandidat.baris : kandidat.teks) : kunciTunggal(kandidat.teks);
          if (r) terbaca.push({ r, tabel: kandidat.tabel });
        }
        if (!terbaca.length) continue;
        /* dua entri yang tidak sepakat: tolak, jangan menebak */
        if (new Set(terbaca.map(x => JSON.stringify(k === 'TKP' ? x.r.scores : x.r.a))).size > 1) { bentrok++; continue; }
        const x = terbaca.find(t => !t.tabel && t.r.sisa.length > 25) || terbaca[0];
        let e = x.tabel ? '' : rapikanBahas(x.r.sisa);
        /* buang sisa rekap kunci atau entri nomor lain yang ikut tersambung */
        if (/\d{1,3}\.\s*[A-E]\s+(TWK|TIU|TKP)\b|\bcm2\b/.test(e)) e = "";
        e = e.split(/\bNo\.? Subtes\b|\bNo\.?\s*\d{1,3}\s*\[|(?:\b\d{1,3}\s+[A-E]\s+){3}/)[0];
        hasil.push({ k, teks: rapikan(q.teks), o: q.o, a: x.r.a, scores: x.r.scores, e, src: `${nama}${bab.length > 1 ? ', bab ke-' + (p + 1) : ''}, no. ${q.n}` });
        ok++;
      }
    }
  }
  catatan.push(`${nama} [${mode}]: ${soal.length} blok soal, ${ok} diterima`);
  return L;
}

/* Tiap file dibaca dua kali: pdftotext -layout (txt/) dan -raw (txtraw/). Pada tabel kunci, -layout
 * kerap menggeser huruf kunci ke baris nomor lain, sedangkan -raw menyimpan satu baris utuh per nomor.
 * Arsip: pakai -raw bila hasilnya tidak lebih sedikit; selain itu -layout, tanpa soal yang tidak sepakat.
 * Berkas TO (bukan tabel): -layout, tanpa soal yang tidak sepakat. */
const sidik = q => q.src + "|" + q.k;
/* opsi selalu berurutan A-E, jadi cukup bandingkan huruf kunci atau deret bobotnya */
const jawab = q => q.scores ? q.scores.join() : String(q.a);
let selisih = 0;
for (const f of files) {
  const tata = [], mentah = [];
  proses(f, "txt", tata);
  proses(f, "txtraw", mentah);
  if (!/(^|\\)TO \d/i.test(f.p) && mentah.length && mentah.length >= tata.length) { hasil.push(...mentah); continue; }
  const lain = new Map(mentah.map(q => [sidik(q), jawab(q)]));
  for (const q of tata) {
    if (lain.has(sidik(q)) && lain.get(sidik(q)) !== jawab(q)) { selisih++; continue; }
    hasil.push(q);
  }
}

/* saring mutu dan duplikat */
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const kata = q => new Set((q.teks.replace(/(?<!^)(?<![.?!] )\b[A-Z][a-zA-Z]+\b/g, ' ') + ' ' + q.o.join(' ')).toLowerCase().match(/[a-z]{4,}/g) || []);
const indeks = new Map(), bersihList = [];
let buang = 0, dup = 0;
for (const q of hasil) {
  if (q.teks.length < 40 || q.teks.length > 1400 || q.o.some(o => !o || o.length > 450) || new Set(q.o.map(norm)).size !== 5 ||
      /(\{p\d\}|perhatikan gambar|gambar berikut|BAGIAN [IV]+|BAB \d|Nomor \d|Soal \d)/i.test(q.teks + q.o.join(' ')) ||
      /* soal hitungan atau silogisme (TIU) yang salah masuk, soal tergabung, opsi merujuk huruf */
      (q.k === 'TWK' && /(logika deduktif|sah secara logika|silogisme|premis|km\/jam|keuntungan bersih|orang pekerja|liter adalah)/i.test(q.teks)) ||
      /\sA\.\s.+\sB\.\s.+\sC\.\s/.test(q.teks) ||
      q.o.some(o => /\b[A-E] (dan|&) [A-E]\b.*benar|semua (jawaban )?benar|Jawab(an)?\s*:/i.test(o)) ||
      (/(oleh|kalimat|pada) nomor\b/i.test(q.teks) && !/(\(1\)|(^|\s)1[.)]\s)/.test(q.teks)) ||
      /* merujuk bacaan yang tidak ikut terambil */
      (q.teks.length < 420 && /(teks|paragraf|bacaan|wacana|tabel|ilustrasi|kalimat) (di ?atas|tersebut)/i.test(q.teks))) { buang++; continue; }
  const w = kata(q);
  const kunciBucket = [...w].sort((a, b) => b.length - a.length || a.localeCompare(b)).slice(0, 6);
  let sama = false;
  for (const t of kunciBucket) {
    for (const o of indeks.get(t) || []) {
      let i = 0; for (const x of w) if (o.has(x)) i++;
      if (i / (w.size + o.size - i) > 0.72) { sama = true; break; }
    }
    if (sama) break;
  }
  if (sama) { dup++; continue; }
  for (const t of kunciBucket) { if (!indeks.has(t)) indeks.set(t, []); indeks.get(t).push(w); }
  bersihList.push(q);
}

const num = {};
const out = bersihList.map(q => {
  const s = topik(q.k, q.teks, q.o);
  num[q.k] = (num[q.k] || 0) + 1;
  const e = q.e && q.e.length > 25 ? q.e : (q.k === 'TKP' ? 'Sumber hanya memberi bobot skor. Pilihan berbobot 5 adalah respons yang paling solutif, taat aturan, dan proaktif sesuai kompetensi yang diukur.' : 'Kunci diambil dari file sumber; uraiannya tidak dapat dipasangkan dengan andal, jadi periksa konsepnya di menu Materi.');
  const r = { id: `${q.k}-A-${String(num[q.k]).padStart(4, '0')}`, k: q.k, s, d: q.teks.length > 420 ? 3 : q.teks.length > 220 ? 2 : 1, q: q.teks.replace(/</g, '&lt;').replace(/\s(?=\d\)\s)/g, '\n'), o: q.o.map(o => o.replace(/\s*\(\s*skor\s*\d\s*\)\s*\.?/ig, '').replace(/</g, '&lt;').trim()), e: e.replace(/</g, '&lt;'), src: q.src, v: 'sumber' };
  if (q.scores) r.scores = q.scores; else r.a = q.a;
  return r;
});
fs.writeFileSync(path.join(__dirname, '..', 'js', 'data', 'bank-arsip.js'),
  '/* Dihasilkan oleh tools/import-soal.js dari file milik pengguna. Jangan disunting manual. */\nCPNS.addSoal(' + JSON.stringify(out) + ');\n');
fs.writeFileSync(path.join(W, 'import-log.txt'), catatan.join('\n'));
const c = {}; for (const q of out) c[q.k + '.' + q.s] = (c[q.k + '.' + q.s] || 0) + 1;
console.log('selisih layout/raw', selisih, 'kunci bentrok', bentrok, catatan.filter(x => x.startsWith('DITOLAK')));
console.log('mentah', hasil.length, 'dibuang', buang, 'duplikat', dup, 'masuk', out.length, num);
console.log(c);
