/* Game dan quiz. Poin game hanya menjadi XP, tidak memengaruhi skor CAT. */
(function (root) {
  'use strict';
  const C = root.CPNS, S = C.S, $ = C.$, $$ = C.$$;
  const acak = a => C.rng(Date.now() + ':' + Math.random()).shuffle(a);
  const kisi = () => C.bank.filter(q => !C.NON_KISI[q.s]);
  /* utamakan soal yang belum pernah dikerjakan */
  const ambil = (l, n) => acak(l).sort((a, b) => (S.d.soalStat[a.id] ? 1 : 0) - (S.d.soalStat[b.id] ? 1 : 0)).slice(0, n);

  C.menuGame = () => {
    const w = C.rekomendasi(S.d.latihan);
    C.tampil(`<h1>Game dan Quiz</h1><div class="grid3">
      ${[['quick', '⚡ Quick Quiz', '10 soal, 6 menit, penjelasan langsung.'], ['daily', '📅 Daily Challenge', 'Tema hari ini: ' + C.namaTopik(temaHari()) + '. Jaga streak.'], ['time', '⏱ Time Attack', '90 detik. Cepat dan tepat = poin besar.'], ['boss', '🐉 Boss Battle', '10 soal sulit campuran, 3 nyawa.'], ['weakness', '🎯 Weakness Challenge', w.length ? 'Fokus: ' + w.map(x => C.namaTopik(x.s)).join(', ') : 'Butuh data latihan dulu.'], ['kartu', '🃏 Flashcard', 'Pasal, sejarah, istilah, rumus.']]
        .map(([m, j, d]) => `<a class="card link" href="#/main/${m}"><h3>${j}</h3><p>${d}</p></a>`).join('')}</div>`);
  };
  function temaHari() {
    const l = [...new Set(kisi().map(q => q.s))].sort(), t = new Date();
    return l[Math.floor((t.getTime() - t.getTimezoneOffset() * 60000) / 86400000) % l.length];
  }

  C.main = (mode, arg) => {
    if (mode === 'kartu') return flashcard();
    let daftar = [], opsi = { judul: 'Latihan', detik: 0 };
    if (mode === 'quick') { daftar = ambil(kisi(), 10); opsi = { judul: 'Quick Quiz', detik: 360 }; }
    else if (mode === 'daily') { const t = temaHari(); daftar = ambil(C.bank.filter(q => q.s === t), 10); opsi = { judul: 'Daily Challenge · ' + C.namaTopik(t), detik: 0, bonus: 50 }; }
    else if (mode === 'time') { daftar = ambil(kisi().filter(q => q.k !== 'TKP' && q.q.length < 260), 60); opsi = { judul: 'Time Attack', detik: 90, cepat: true }; }
    else if (mode === 'boss') { daftar = ambil(kisi().filter(q => q.d === 3), 10); opsi = { judul: 'Boss Battle', detik: 600, nyawa: 3 }; }
    else if (mode === 'weakness') {
      const w = C.rekomendasi(S.d.latihan).map(x => x.s);
      if (!w.length) return C.tampil('<h1>Weakness Challenge</h1><div class="card">Kerjakan minimal satu quiz atau simulasi dulu agar kelemahan bisa dipetakan. <a href="#/main/quick">Mulai Quick Quiz</a></div>');
      daftar = acak(w.flatMap(s => ambil(C.bank.filter(q => q.s === s), 4))).slice(0, 10); opsi = { judul: 'Weakness Challenge', detik: 0 };
    } else if (mode === 'topik') { daftar = ambil(C.bank.filter(q => q.s === arg), 10); opsi = { judul: 'Latihan ' + C.namaTopik(arg), detik: 0 }; }
    else return C.menuGame();
    jalankan(daftar, opsi);
  };

  function jalankan(daftar, o) {
    let i = 0, benar = 0, poin = 0, nyawa = o.nyawa, timer = null, mulaiSoal = Date.now(), usai = false;
    const habis = o.detik ? Date.now() + o.detik * 1000 : 0;
    const stop = () => clearInterval(timer);
    C.bersihkan = stop;
    const akhir = sebab => {
      if (usai) return; usai = true; stop();
      const menang = o.nyawa && nyawa > 0 && i >= daftar.length;
      if (menang) S.d.badge.boss = S.d.badge.boss || S.tgl();
      if (o.bonus && i >= daftar.length && !S.d.kartu['daily-' + S.tgl()]) { S.d.kartu['daily-' + S.tgl()] = 1; S.xp(o.bonus); }
      S.cekBadge(); S.simpan(); C.header();
      C.tampil(`<h1>${o.judul}: selesai</h1><div class="card"><p>${sebab || ''}</p><div class="stats"><div class="stat"><small>Benar</small><b>${benar}</b></div><div class="stat"><small>Dijawab</small><b>${i}</b></div><div class="stat"><small>Poin game</small><b>${poin}</b></div></div>
        ${o.nyawa ? `<p>${menang ? '🏆 Boss dikalahkan!' : 'Boss menang kali ini. Coba lagi.'}</p>` : ''}<p><a class="btn utama" href="#/game">Menu game</a> <button id="lagi">Main lagi</button></p></div>`);
      $('#lagi').onclick = C.rute;
    };
    const render = () => {
      if (i >= daftar.length) return akhir();
      const q = daftar[i];
      mulaiSoal = Date.now();
      C.tampil(`<div class="cathead"><b>${o.judul}</b><span id="jam"></span><span>${o.nyawa ? '❤️'.repeat(Math.max(0, nyawa)) + ' · ' : ''}${poin} poin</span></div>
        <div class="card"><small>${i + 1}/${daftar.length} · ${C.namaTopik(q.s)}</small>${C.bar(100 * i / daftar.length)}<div class="tanya">${q.q}</div>
        <div class="pilihan">${q.o.map((x, j) => `<button data-j="${j}"><b>${'ABCDE'[j]}</b><span>${x}</span></button>`).join('')}</div><div id="bahas"></div></div>`);
      jam();
      $$('[data-j]').forEach(b => b.onclick = () => jawab(+b.dataset.j));
    };
    const jawab = j => {
      const q = daftar[i], p = C.poin(q, j), ok = p === 5, lama = (Date.now() - mulaiSoal) / 1000;
      S.catat(q, j);
      const dapat = q.scores ? p * 2 : ok ? 10 + (o.cepat ? Math.max(0, Math.round(15 - lama)) : 0) : 0;
      poin += dapat; S.xp(dapat); i++; if (ok) benar++; else if (o.nyawa && (!q.scores || p <= 3)) nyawa--;
      S.simpan(); C.header();
      if (o.cepat) return render();
      $$('[data-j]').forEach(b => { const x = +b.dataset.j; b.disabled = true; if (x === C.kunci(q)) b.classList.add('benar'); else if (x === j) b.classList.add('salah'); if (q.scores) b.insertAdjacentHTML('beforeend', `<em>[${q.scores[x]}]</em>`); });
      $('#bahas').innerHTML = `<div class="tip"><b>${q.scores ? `Skor pilihanmu: ${p}/5` : ok ? 'Benar!' : 'Belum tepat.'}</b><p>${q.e}</p>${C.catatanKunci(q) ? `<small>${C.catatanKunci(q)}</small>` : ''}</div><button class="utama" id="lanjut">Lanjut →</button>`;
      $('#lanjut').onclick = () => { if (o.nyawa && nyawa <= 0) return akhir('Nyawa habis.'); render(); };
    };
    const jam = () => {
      if (!habis) return;
      const s = Math.max(0, Math.ceil((habis - Date.now()) / 1000)), el = $('#jam');
      if (el) el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      if (!s) akhir('Waktu habis.');
    };
    if (habis) timer = setInterval(jam, 500);
    render();
  }

  function flashcard() {
    const F = C.FAKTA;
    const dek = {
      'Pasal UUD 1945': F.PASAL.map(([p, i]) => [`Pasal ${p} mengatur apa?`, i]),
      'Butir Pancasila': F.BUTIR.flatMap((b, s) => b.map(t => [t, `Sila ke-${s + 1}: ${F.SILA[s]}`])),
      'Lembaga negara': F.LEMBAGA.map(([l, w]) => [`Siapa yang ${w}?`, l]),
      'Sejarah': F.SEJARAH.map(([e, t]) => [e, t]),
      'Tokoh': F.TOKOH.map(([n, p]) => [n, p]),
      'Kata baku': F.BAKU.map(([b, s]) => [`"${b}" atau "${s}"?`, b]),
      'Rumus & konsep TIU': C.materi.filter(m => m.k === 'TIU').flatMap(m => m.rumus.map(r => [`Sebutkan rumus/konsep: ${m.judul}`, r]))
    };
    C.tampil(`<h1>Flashcard</h1><div class="filter"><select id="dek">${Object.keys(dek).map(k => `<option>${k}</option>`).join('')}</select><span id="ket"></span></div>
      <button class="flash" id="kartu"></button><p class="aksi"><button id="ulang">Belum hafal</button><button id="hafal" class="utama">Sudah hafal ✓</button></p>`);
    let antre = [], kini = null, balik = false;
    const kunci = c => $('#dek').value + '|' + c[0] + '|' + c[1];
    const tampil = () => {
      kini = antre[0]; balik = false;
      const nama = $('#dek').value, hafal = dek[nama].filter(c => S.d.kartu[kunci(c)]).length;
      $('#ket').textContent = `${hafal}/${dek[nama].length} hafal`;
      $('#kartu').textContent = kini ? kini[0] : 'Semua kartu di dek ini sudah hafal. 🎉';
    };
    const muat = () => { antre = acak(dek[$('#dek').value].filter(c => !S.d.kartu[kunci(c)])); tampil(); };
    $('#dek').onchange = muat;
    $('#kartu').onclick = () => { if (!kini) return; balik = !balik; $('#kartu').textContent = balik ? kini[1] : kini[0]; };
    $('#hafal').onclick = () => { if (!kini) return; S.d.kartu[kunci(kini)] = 1; S.xp(2); S.simpan(); C.header(); antre.shift(); tampil(); };
    $('#ulang').onclick = () => { if (!kini) return; antre.shift(); antre.splice(Math.min(5, antre.length), 0, kini); tampil(); };
    muat();
  }
})(window);
