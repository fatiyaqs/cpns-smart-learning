/* Antarmuka: navigasi, dashboard, materi, bank soal, daftar simulasi, evaluasi, progres. */
(function (root) {
  'use strict';
  const C = root.CPNS, S = C.S;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  C.$ = $; C.$$ = $$;
  const app = () => $('#app');
  C.tampil = html => { app().innerHTML = html; window.scrollTo(0, 0); };
  const tabel = (h, rows) => `<div class="tw"><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  C.tabel = tabel;
  const bar = (p, kelas = '') => `<div class="bar ${kelas}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
  C.bar = bar;
  const kartu = (judul, nilai, ket = '') => `<div class="stat"><small>${judul}</small><b>${nilai}</b><span>${ket}</span></div>`;

  C.modal = (html, tombol) => {
    const m = $('#modal');
    m.innerHTML = `<div class="dialog">${html}<div class="aksi">${tombol.map((t, i) => `<button class="${t.utama ? 'utama' : ''}" data-i="${i}">${t.teks}</button>`).join('')}</div></div>`;
    m.hidden = false;
    $$('button[data-i]', m).forEach(b => b.onclick = () => { m.hidden = true; const t = tombol[+b.dataset.i]; if (t.aksi) t.aksi(); });
  };

  /* grafik garis sederhana. seri: [{nama, warna, data:[angka|null]}] */
  C.grafik = (label, seri, max, garis) => {
    const W = 640, H = 230, L = 40, B = 28, x = i => L + (label.length < 2 ? (W - L - 16) / 2 : i * (W - L - 16) / (label.length - 1)), y = v => 10 + (H - B - 10) * (1 - v / max);
    let s = '';
    for (let i = 0; i <= 4; i++) { const v = Math.round(max * i / 4); s += `<line x1="${L}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`; }
    if (garis != null) s += `<line x1="${L}" x2="${W - 8}" y1="${y(garis)}" y2="${y(garis)}" class="ambang"/><text x="${W - 10}" y="${y(garis) - 4}" text-anchor="end">ambang ${garis}</text>`;
    const tiap = Math.ceil(label.length / 12);
    label.forEach((l, i) => { if (i % tiap === 0) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`; });
    for (const r of seri) {
      const pts = r.data.map((v, i) => v == null ? null : [x(i), y(v), v]).filter(Boolean);
      s += `<polyline points="${pts.map(p => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="${r.warna}" stroke-width="2.5"/>`;
      s += pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${r.warna}"><title>${r.nama}: ${p[2]}</title></circle>`).join('');
    }
    return `<figure class="grafik"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${seri.map(r => r.nama).join(', ')}">${s}</svg><figcaption>${seri.map(r => `<span><i style="background:${r.warna}"></i>${r.nama}</span>`).join('')}</figcaption></figure>`;
  };
  const WARNA = { TWK: '#2563eb', TIU: '#d97706', TKP: '#059669', total: '#7c3aed' };
  C.grafikSkor = (hasil, label) => {
    const f = C.RULES.formasi.umum;
    return `<div class="grid2">${['TWK', 'TIU', 'TKP', 'total'].map(k => `<div class="card"><h4>Skor ${k === 'total' ? 'total' : k}</h4>${C.grafik(label, [{ nama: k, warna: WARNA[k], data: hasil.map(h => h ? h.skor[k] : null) }], C.RULES.max[k], f[k])}</div>`).join('')}</div>`;
  };

  /* ---------- data turunan ---------- */
  C.hasilTerakhir = id => [...S.d.hasil].reverse().find(h => h.paket === id);
  C.topikSemua = () => S.d.latihan;
  C.peringkatTopik = (map = S.d.latihan) => Object.entries(map).filter(([s]) => !C.NON_KISI[s])
    .map(([s, t]) => ({ s, t, p: C.persen(t), lv: C.level(C.persen(t), t.n) }));
  C.rekomendasi = (map, n = 3) => C.peringkatTopik(map).filter(x => x.t.n >= 3).sort((a, b) => a.p - b.p || b.t.n - a.t.n).slice(0, n);
  const materiTopik = s => (C.materi || []).filter(m => m.s === s);
  C.tautanMateri = s => materiTopik(s).map(m => `<a href="#/pelajaran/${m.id}">${m.judul}</a>`).join(', ') || C.namaTopik(s);

  function kesiapan() {
    const akhir = ['F1', 'F2', 'F3'].map(C.hasilTerakhir).filter(Boolean);
    const dasar = akhir.length ? akhir : S.d.hasil.slice(-3);
    if (!dasar.length) return { teks: 'Belum dapat dinilai', ket: 'Kerjakan Simulasi 1 untuk memetakan kemampuan awal.', kelas: '' };
    const st = dasar.map(h => C.status(h.skor, h.formasi, S.d.set.target).kode);
    const asal = akhir.length ? `${akhir.length} final exam` : `${dasar.length} simulasi terakhir`;
    if (st.some(k => k === 1)) return { teks: 'Belum siap', ket: `Masih ada hasil di bawah ambang batas pada ${asal}.`, kelas: 'merah' };
    if (st.some(k => k === 2) || dasar.length < 3) return { teks: 'Mendekati siap', ket: `Lolos ambang batas pada ${asal}; kejar target pribadi ${S.d.set.target} secara konsisten.`, kelas: 'kuning' };
    return { teks: 'Siap bersaing (versi simulasi)', ket: `Konsisten melampaui target pribadi pada ${asal}. Ini bukan jaminan lulus.`, kelas: 'hijau' };
  }

  /* ---------- halaman ---------- */
  const H = C.halaman = {};
  H.dashboard = () => {
    const d = S.d, tot = S.total(), dibaca = C.materi.filter(m => d.dibaca[m.id]).length, unik = new Set(d.hasil.filter(h => /^S/.test(h.paket)).map(h => h.paket)).size;
    const rata = d.hasil.length ? Math.round(d.hasil.reduce((a, h) => a + h.skor.total, 0) / d.hasil.length) : null;
    const urut = C.peringkatTopik().filter(x => x.t.n >= 3).sort((a, b) => b.p - a.p);
    const rek = C.rekomendasi(d.latihan), k = kesiapan(), lv = S.level();
    const belum = C.materi.find(m => !d.dibaca[m.id]);
    const next = C.PAKET.find(p => !p.final && !C.hasilTerakhir(p.id));
    C.tampil(`<h1>Dashboard</h1>
      <div class="status ${k.kelas}"><b>Kesiapan: ${k.teks}</b><span>${k.ket}</span></div>
      <div class="stats">
        ${kartu('Materi dipelajari', `${dibaca}/${C.materi.length}`, bar(100 * dibaca / C.materi.length))}
        ${kartu('Soal dikerjakan', tot.n.toLocaleString('id-ID'), `Akurasi ${tot.n ? Math.round(100 * tot.benar / tot.n) : 0}%`)}
        ${kartu('Simulasi selesai', `${unik}/30`, `${['F1', 'F2', 'F3'].filter(C.hasilTerakhir).length}/3 final exam`)}
        ${kartu('Rata-rata skor CAT', rata == null ? '–' : rata, 'dari 550')}
        ${kartu(`Level ${lv.no} · ${lv.nama}`, `${d.xp} XP`, bar(lv.persen) + (lv.atas ? `menuju ${lv.atas} XP` : 'level tertinggi'))}
        ${kartu('Streak belajar', `${S.streak()} hari`, `Skor XP hari ini: ${(d.hari[S.tgl()] || {}).xp || 0}`)}
        ${kartu('Target mingguan', `${S.minggu()}/${d.set.targetMingguan}`, bar(100 * S.minggu() / d.set.targetMingguan) + 'soal minggu ini')}
        ${kartu('Materi terkuat', urut[0] ? C.namaTopik(urut[0].s) : '–', urut[0] ? urut[0].p + '%' : 'butuh ≥3 soal')}
        ${kartu('Materi terlemah', urut.length > 1 ? C.namaTopik(urut[urut.length - 1].s) : '–', urut.length > 1 ? urut[urut.length - 1].p + '%' : '')}
      </div>
      <div class="card"><h3>Langkah belajar berikutnya</h3><ul>
        ${rek.length ? rek.map(x => `<li>Perkuat <b>${C.namaTopik(x.s)}</b> (${x.p}%): baca ${C.tautanMateri(x.s)} lalu <a href="#/main/topik/${x.s}">latihan 10 soal</a>.</li>`).join('') : '<li>Kerjakan <a href="#/cat/S1">Simulasi 1</a> sebagai tes diagnostik.</li>'}
        ${belum ? `<li>Materi belum dibaca: <a href="#/pelajaran/${belum.id}">${belum.judul}</a></li>` : ''}
        ${next ? `<li>Simulasi berikutnya: <a href="#/cat/${next.id}">${next.nama}</a></li>` : ''}
      </ul></div>
      ${d.hasil.length ? '<h3>Grafik perkembangan</h3>' + C.grafikSkor(d.hasil.slice(-12), d.hasil.slice(-12).map(h => h.paket)) : ''}
      <p class="catatan">Aturan yang dipakai: KepmenPANRB 674/2026, diperiksa ${C.RULES.checked}. <a href="#/aturan">Lihat detail & jadwal</a>.</p>`);
  };

  H.belajar = () => C.tampil(`<h1>Mulai Belajar</h1>
    <div class="card"><h3>Alur yang disarankan</h3><div class="alur"><span>Baca Aturan</span><i>→</i><span>Simulasi 1 (diagnostik)</span><i>→</i><span>Materi terlemah</span><i>→</i><span>Quiz harian</span><i>→</i><span>Simulasi & evaluasi</span><i>→</i><span>Final exam</span></div></div>
    <div class="grid3">${['TWK', 'TIU', 'TKP'].map(k => { const l = C.materi.filter(m => m.k === k), n = l.filter(m => S.d.dibaca[m.id]).length; return `<a class="card link" href="#/materi/${k}"><h3>${k}</h3><p>${C.RULES.comp[k]} soal · skor maksimal ${C.RULES.max[k]} · ambang ${C.RULES.formasi.umum[k]}</p>${bar(100 * n / l.length)}<small>${n}/${l.length} materi dibaca</small></a>`; }).join('')}</div>`);

  H.materi = k => C.tampil(`<h1>Materi ${k}</h1>${['Dasar', 'Menengah', 'Lanjutan'].map(lv => { const l = C.materi.filter(m => m.k === k && m.level === lv); return l.length ? `<h3>${lv}</h3><div class="grid3">${l.map(m => { const t = S.d.latihan[m.s]; return `<a class="card link" href="#/pelajaran/${m.id}"><b>${S.d.dibaca[m.id] ? '✅ ' : ''}${m.judul}</b><small>${t ? `Akurasi latihan ${C.persen(t)}%` : 'Belum ada latihan'}</small></a>`; }).join('')}</div>` : ''; }).join('')}`);

  H.pelajaran = id => {
    const m = C.materi.find(x => x.id === id);
    if (!m) return H.belajar();
    let huruf = 0; /* tata letak seperti catatan: judul bertanda A., B., C. tanpa kartu */
    const bagian = (j, isi) => isi ? `<h4>${String.fromCharCode(65 + huruf++)}. ${j.replace(/^[\d–]+\.\s*/, '')}</h4>${isi}` : '';
    const ul = a => a && `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
    let isi;
    if (m.k === 'TWK') isi = bagian('1. Pengertian', m.pengertian) + bagian('2. Tujuan mempelajari', m.tujuan) + bagian('3. Konsep sederhana', m.konsep) + bagian('4. Wajib dihafal', ul(m.hafal)) +
      bagian('5. Dalam kehidupan sehari-hari', m.harian) + bagian('6. Contoh kasus', m.kasus) + bagian('7. Trik mengingat', `<p><b>Tips:</b> ${m.trik}</p>`) +
      bagian('8. Kata kunci soal', m.kunci.map(x => `<span class="chip">${x}</span>`).join(' ')) + bagian('9. Kesalahan umum', ul(m.salah)) + bagian('10. Ringkasan', `<p><b>Ringkasan:</b> ${m.ringkas}</p>`) + (m.ekstra ? `<details><summary>Lampiran hafalan</summary>${m.ekstra()}</details>` : '');
    else if (m.k === 'TIU') isi = bagian('1. Konsep dasar', m.konsep) + bagian('2. Rumus', m.rumus && m.rumus.map(x => `<div class="rumusbox">${x}</div>`).join('')) + bagian('3. Cara mengerjakan', m.cara) + bagian('4. Langkah penyelesaian', `<ol>${m.langkah.map(x => `<li>${x}</li>`).join('')}</ol>`) +
      bagian('5. Trik cepat', `<p><b>Tips:</b> ${m.trik}</p>`) + bagian('6. Tanpa kalkulator', m.tanpaKalk) +
      bagian('7–10. Contoh mudah, sedang, sulit', [['Mudah', m.mudah], ['Sedang', m.sedang], ['Sulit', m.sulit]].map(([l, c]) => `<details><summary><b>${l}:</b> ${c[0]}</summary><p>Pembahasan: ${c[1]}</p></details>`).join('')) + bagian('11. Kesalahan yang sering', ul(m.salah));
    else isi = bagian('1. Kompetensi yang dinilai', m.kompetensi) + bagian('2. Ciri jawaban terbaik', `<p><b>Tips:</b> ${m.ciri}</p>`) + bagian('3. Prinsip memilih', ul(m.prinsip)) + bagian('4. Contoh situasi', m.situasi) +
      bagian('5–6. Analisis tiap pilihan', tabel(['Skor', 'Pilihan', 'Mengapa'], m.opsi.map(o => [`<b>${o[1]}</b>`, o[0], o[2]]))) + bagian('7. Kesalahan memilih', ul(m.salah));
    const latih = C.bank.filter(q => q.s === m.s);
    C.tampil(`<p><a href="#/materi/${m.k}">← Materi ${m.k}</a></p><h1>${m.judul}</h1><article class="catatan-m">${isi}</article>
      <section class="card"><h3>Latihan & pembahasan</h3><p>${latih.length} soal tersedia untuk subtopik ini.</p>
      <p><a class="btn utama" href="#/main/topik/${m.s}">Latihan 10 soal</a> <a class="btn" href="#/bank/${m.k}/${m.s}">Lihat di bank soal</a>
      <button id="tandaBaca">${S.d.dibaca[m.id] ? '✅ Sudah dipelajari' : 'Tandai sudah dipelajari'}</button></p></section>`);
    $('#tandaBaca').onclick = e => { if (!S.d.dibaca[m.id]) { S.d.dibaca[m.id] = S.tgl(); S.xp(30); S.cekBadge(); S.simpan(); C.header(); } e.target.textContent = '✅ Sudah dipelajari'; };
  };

  /* ---------- bank soal ---------- */
  C.kartuSoal = (q, no) => `<div class="card soal"><small>${q.id} · ${q.k} · ${C.namaTopik(q.s)} · ${['', 'Mudah', 'Sedang', 'Sulit'][q.d]}</small>
    <div class="tanya">${no ? no + '. ' : ''}${q.q}</div><ol type="A" class="opsi">${q.o.map(o => `<li>${o}</li>`).join('')}</ol>
    <details><summary>Kunci & pembahasan</summary><p><b>${q.scores ? 'Bobot: ' + q.scores.map((s, i) => 'ABCDE'[i] + '=' + s).join(', ') : 'Kunci: ' + 'ABCDE'[q.a]}</b></p><p>${q.e}</p>
    <p class="catatan">Sumber: ${q.src}. ${C.catatanKunci(q)}</p>
    <button data-tandai="${q.id}">${S.d.tandai[q.id] ? '🚩 Ditandai untuk diverifikasi' : 'Tandai kunci meragukan'}</button></details></div>`;
  C.pasangTandai = () => $$('[data-tandai]').forEach(b => b.onclick = () => {
    const id = b.dataset.tandai;
    if (S.d.tandai[id]) delete S.d.tandai[id]; else S.d.tandai[id] = S.tgl();
    S.simpan(); b.textContent = S.d.tandai[id] ? '🚩 Ditandai untuk diverifikasi' : 'Tandai kunci meragukan';
  });

  H.bank = (k = 'TWK', s = '') => {
    let hal = 0;
    C.tampil(`<h1>Bank Soal</h1><p>${C.bank.length.toLocaleString('id-ID')} soal unik. Soal di sini juga dipakai dalam simulasi; untuk hasil yang jujur, kerjakan simulasi sebelum menelusuri kuncinya.</p>
      <div class="filter"><select id="fk">${['TWK', 'TIU', 'TKP'].map(x => `<option ${x === k ? 'selected' : ''}>${x}</option>`).join('')}</select>
      <select id="fs"></select><select id="fd"><option value="">Semua tingkat</option><option value="1">Mudah</option><option value="2">Sedang</option><option value="3">Sulit</option></select>
      <label><input type="checkbox" id="ft"> Hanya yang ditandai</label><input id="fc" type="search" placeholder="Cari kata…"></div><div id="list"></div>`);
    const isiSub = () => { $('#fs').innerHTML = '<option value="">Semua subtopik</option>' + Object.entries(C.TOPIK[$('#fk').value]).map(([a, b]) => `<option value="${a}">${b}</option>`).join(''); };
    const render = () => {
      const f = { k: $('#fk').value, s: $('#fs').value, d: $('#fd').value, c: $('#fc').value.toLowerCase(), t: $('#ft').checked };
      const l = C.bank.filter(q => q.k === f.k && (!f.s || q.s === f.s) && (!f.d || q.d === +f.d) && (!f.t || S.d.tandai[q.id]) && (!f.c || (q.q + q.id + q.src).toLowerCase().includes(f.c)));
      const maks = Math.max(0, Math.ceil(l.length / 10) - 1); hal = Math.min(hal, maks);
      $('#list').innerHTML = `<p>${l.length} soal · halaman ${hal + 1}/${maks + 1} <button id="prev">‹</button> <button id="next">›</button></p>` + l.slice(hal * 10, hal * 10 + 10).map(q => C.kartuSoal(q)).join('');
      $('#prev').onclick = () => { hal = Math.max(0, hal - 1); render(); };
      $('#next').onclick = () => { hal = Math.min(maks, hal + 1); render(); };
      C.pasangTandai();
    };
    isiSub(); $('#fs').value = s || '';
    $('#fk').onchange = () => { isiSub(); hal = 0; render(); };
    ['#fs', '#fd', '#ft'].forEach(x => $(x).onchange = () => { hal = 0; render(); });
    $('#fc').oninput = () => { hal = 0; render(); };
    render();
  };

  /* ---------- daftar simulasi ---------- */
  const barisPaket = p => {
    const h = C.hasilTerakhir(p.id);
    return `<div class="card paket"><b>${p.nama}</b><small>${p.tujuan}</small><small>TWK 30 · TIU 35 · TKP 45 · ${S.d.set.netra ? 130 : 100} menit · mudah ${Math.round(p.mix[0] * 100)}% / sedang ${Math.round(p.mix[1] * 100)}% / sulit ${Math.round(p.mix[2] * 100)}% (target)</small>
      ${h ? `<small>Terakhir: <b>${h.skor.total}</b> (TWK ${h.skor.TWK} · TIU ${h.skor.TIU} · TKP ${h.skor.TKP}) · <a href="#/hasil/${h.uid}">pembahasan</a></small>` : ''}
      <a class="btn utama" href="#/cat/${p.id}">${h ? 'Ulangi' : 'Mulai'}</a></div>`;
  };
  H.simulasi = () => C.tampil(`<h1>Simulasi CAT 1–30</h1>${Array.from({ length: 10 }, (_, g) => { const l = C.PAKET.filter(p => !p.final && p.tahap === g + 1); return `<h3>Tahap ${g + 1}: ${l[0].fase}</h3><div class="grid3">${l.map(barisPaket).join('')}</div><p><a href="#/evaluasi/${g + 1}">Evaluasi ${g + 1} →</a></p>`; }).join('')}`);
  H.final = () => C.tampil(`<h1>Final Exam 1–3</h1><p>Kondisi ujian: tanpa petunjuk dan pembahasan sampai selesai.</p><div class="grid3">${C.PAKET.filter(p => p.final).map(barisPaket).join('')}</div>`);

  /* ---------- evaluasi ---------- */
  H.evaluasi = n => {
    if (!n) return C.tampil(`<h1>Evaluasi Kemampuan</h1><p>Terbuka setelah tiga simulasi dalam satu tahap selesai.</p><div class="grid3">${Array.from({ length: 10 }, (_, g) => {
      const ids = [1, 2, 3].map(i => 'S' + (g * 3 + i)), x = ids.filter(C.hasilTerakhir).length;
      return `<a class="card link" href="#/evaluasi/${g + 1}"><b>Evaluasi ${g + 1}</b><small>Simulasi ${g * 3 + 1}–${g * 3 + 3}</small>${bar(100 * x / 3)}<small>${x === 3 ? 'Siap dibaca' : `${x}/3 selesai`}</small></a>`; }).join('')}</div>`);
    n = +n;
    const no = [1, 2, 3].map(i => (n - 1) * 3 + i), hs = no.map(i => C.hasilTerakhir('S' + i));
    if (hs.some(h => !h)) return C.tampil(`<h1>Evaluasi ${n}</h1><div class="card"><p>Belum terbuka. Selesaikan:</p><ul>${no.filter((i, x) => !hs[x]).map(i => `<li><a href="#/cat/S${i}">Simulasi ${i}</a></li>`).join('')}</ul></div>`);
    const rata = k => Math.round(hs.reduce((a, h) => a + h.skor[k], 0) / 3);
    const benar = hs.reduce((a, h) => a + h.benar, 0), salah = hs.reduce((a, h) => a + h.salah, 0), kos = hs.reduce((a, h) => a + h.kosong, 0);
    const gab = C.gabungTopik(hs.map(h => h.topik)), per = C.peringkatTopik(gab);
    const tren = s => hs.map(h => h.topik[s] ? C.persen(h.topik[s]) : null);
    const arah = a => { const b = a.filter(x => x != null); if (b.length < 2) return '–'; const d = b[b.length - 1] - b[0]; return d > 5 ? `▲ naik ${d}` : d < -5 ? `▼ turun ${-d}` : '► stabil'; };
    const delta = hs[2].skor.total - hs[0].skor.total;
    const bagian = k => {
      const l = per.filter(x => x.t.k === k).sort((a, b) => b.p - a.p);
      const kuasai = l.filter(x => x.lv.kode >= 4), lemah = l.filter(x => x.lv.kode && x.lv.kode < 4);
      let extra = '';
      if (k === 'TWK') { const w = [...l].sort((a, b) => (b.t.n - b.t.benar) - (a.t.n - a.t.benar))[0]; if (w) extra = `<p>Kesalahan terbanyak: <b>${C.namaTopik(w.s)}</b> (${w.t.n - w.t.benar} salah/kosong dari ${w.t.n}).</p>`; }
      if (k === 'TIU') { const w = [...l].filter(x => x.t.detik).sort((a, b) => b.t.detik / b.t.n - a.t.detik / a.t.n); if (w[0]) extra = `<p>Paling lama: <b>${C.namaTopik(w[0].s)}</b> (rata-rata ${Math.round(w[0].t.detik / w[0].t.n)} detik/soal). Idealnya TIU ≤ 60 detik.</p>`; }
      if (k === 'TKP') {
        const sb = [0, 0, 0, 0, 0, 0]; l.forEach(x => x.t.sebaran.forEach((v, i) => { sb[i] += v; }));
        const tot = sb.reduce((a, b) => a + b, 0) || 1, pc = i => Math.round(100 * sb[i] / tot);
        const pola = pc(5) >= 70 ? 'Respons Anda umumnya sudah proaktif dan tuntas.' : sb[4] >= sb[3] && sb[4] >= sb[1] + sb[2] ? 'Sering memilih respons "baik tetapi belum tuntas" (skor 4): tambahkan tindak lanjut dan pencegahan.' : sb[3] >= sb[1] + sb[2] ? 'Sering memilih jalan aman seperti mengalihkan atau melapor (skor 3): ambil tindakan sendiri sesuai wewenang lebih dulu.' : 'Cukup sering memilih respons pasif atau berisiko (skor 1–2): baca ulang tangga nilai TKP.';
        extra = `<p>Sebaran skor pilihan: 5 = ${pc(5)}%, 4 = ${pc(4)}%, 3 = ${pc(3)}%, 2 = ${pc(2)}%, 1 = ${pc(1)}%, kosong = ${pc(0)}%.</p><p><b>Pola:</b> ${pola}</p>`;
      }
      return `<div class="card"><h3>${k}</h3><p><b>Dikuasai:</b> ${kuasai.map(x => C.namaTopik(x.s)).join(', ') || 'belum ada'}</p><p><b>Perlu ditingkatkan:</b> ${lemah.map(x => C.namaTopik(x.s)).join(', ') || 'tidak ada'}</p>${extra}
        ${tabel(['Subtopik', 'Sim ' + no.join(' / '), 'Gabungan', 'Kategori', 'Tren'], l.map(x => [C.namaTopik(x.s), tren(x.s).map(v => v == null ? '–' : v + '%').join(' / '), x.p + '%', x.lv.nama, arah(tren(x.s))]))}</div>`;
    };
    const rek = per.filter(x => x.t.n >= 3).sort((a, b) => a.p - b.p).slice(0, 3);
    const f = C.RULES.formasi.umum;
    const target = k => Math.min(C.RULES.max[k], Math.max(f[k] + 5, Math.ceil((rata(k) + (k === 'TKP' ? 8 : 10)) / (k === 'TKP' ? 1 : 5)) * (k === 'TKP' ? 1 : 5)));
    const bawah = ['TWK', 'TIU', 'TKP'].filter(k => rata(k) < f[k]);
    const tafsir = `${delta > 10 ? `Skor total naik ${delta} poin dari simulasi pertama ke ketiga: cara belajar saat ini bekerja.` : delta < -10 ? `Skor total turun ${-delta} poin. Periksa apakah tingkat kesulitan, kelelahan, atau waktu menjadi penyebab.` : 'Skor total relatif stabil: fokus pada satu atau dua subtopik terlemah agar tidak mandek.'} ${bawah.length ? `Rata-rata ${bawah.join(' dan ')} masih di bawah ambang batas, jadi itu prioritas sebelum mengejar total.` : 'Rata-rata ketiga komponen sudah di atas ambang batas; sekarang perbesar jarak aman.'} ${kos > 10 ? `Ada ${kos} soal kosong: karena salah tidak mengurangi nilai, selalu isi semua.` : ''}`;
    C.tampil(`<p><a href="#/evaluasi">← Semua evaluasi</a></p><h1>Evaluasi ${n}: Simulasi ${no[0]}–${no[2]}</h1>
      <div class="status"><b>Interpretasi</b><span>${tafsir}</span></div>
      <div class="card"><h3>A. Analisis skor</h3>${tabel(['', 'Sim ' + no[0], 'Sim ' + no[1], 'Sim ' + no[2], 'Rata-rata'], ['TWK', 'TIU', 'TKP', 'total'].map(k => [`<b>${k}</b>`, ...hs.map(h => h.skor[k]), rata(k)]))}
        <p>Perubahan total: ${delta >= 0 ? '+' : ''}${delta}. Akurasi: ${Math.round(100 * benar / (benar + salah + kos))}%. Benar ${benar}, salah ${salah}, tidak dijawab ${kos}. <span class="catatan">Untuk TKP, "benar" berarti memilih opsi bernilai 5.</span></p></div>
      <h2>B & C. Analisis per materi</h2>${['TWK', 'TIU', 'TKP'].map(bagian).join('')}
      <div class="card"><h3>D. Rekomendasi</h3><ol>${rek.map(x => `<li><b>${C.namaTopik(x.s)}</b>: akurasi ${x.p}% dari ${x.t.n} soal (${x.lv.nama}). Baca ulang ${C.tautanMateri(x.s)}, lalu <a href="#/main/topik/${x.s}">latihan tambahan</a>.</li>`).join('')}</ol>
        <p><b>Target 3 simulasi berikutnya:</b> TWK ≥ ${target('TWK')}, TIU ≥ ${target('TIU')}, TKP ≥ ${target('TKP')}.</p>
        <p><b>Strategi:</b> 2 hari materi terlemah pertama, 2 hari kedua, 1 hari ketiga, lalu Weakness Challenge dan satu simulasi penuh. Saat ujian, alokasikan sekitar TKP 35 menit, TWK 20 menit, TIU 40 menit, sisa 5 menit untuk soal yang ditandai.</p></div>
      <h2>E. Grafik perkembangan</h2>${C.grafikSkor(hs, no.map(i => 'Sim ' + i))}
      <div class="card"><h3>Akurasi per materi (tahap ini)</h3>${[...per].sort((a, b) => b.p - a.p).map(x => `<div class="baris"><span>${C.namaTopik(x.s)}</span>${bar(x.p)}<b>${x.p}%</b></div>`).join('')}</div>`);
  };

  /* ---------- progres ---------- */
  H.progress = () => {
    const d = S.d, per = C.peringkatTopik().sort((a, b) => b.p - a.p);
    const hari = Object.keys(d.hari).sort().slice(-14);
    const pribadi = [...d.hasil].sort((a, b) => b.skor.total - a.skor.total).slice(0, 10);
    C.tampil(`<h1>Progress & Statistik</h1>
      ${d.hasil.length ? C.grafikSkor(d.hasil, d.hasil.map(h => h.paket)) : '<div class="card">Belum ada riwayat simulasi.</div>'}
      <div class="card"><h3>Akurasi per materi (semua latihan & simulasi)</h3>${per.map(x => `<div class="baris"><span>${C.namaTopik(x.s)}</span>${bar(x.p)}<b>${x.p}%</b><small>${x.lv.nama} (${x.t.n})</small></div>`).join('') || 'Belum ada data.'}</div>
      <div class="card"><h3>Peringkat pribadi (skor CAT)</h3>${pribadi.length ? tabel(['#', 'Paket', 'Tanggal', 'TWK', 'TIU', 'TKP', 'Total'], pribadi.map((h, i) => [i + 1, `<a href="#/hasil/${h.uid}">${h.paket}</a>`, h.tanggal, h.skor.TWK, h.skor.TIU, h.skor.TKP, h.skor.total])) : 'Belum ada.'}</div>
      <div class="card"><h3>Riwayat simulasi</h3>${d.hasil.length ? tabel(['Tanggal', 'Paket', 'Total', 'Status', 'Durasi'], [...d.hasil].reverse().map(h => [h.tanggal, `<a href="#/hasil/${h.uid}">${h.paket}</a>`, h.skor.total, C.status(h.skor, h.formasi, d.set.target).teks, Math.round(h.durasi / 60) + ' mnt'])) : 'Belum ada.'}</div>
      <div class="card"><h3>Skor XP harian (bukan skor CAT)</h3>${hari.length ? C.grafik(hari.map(x => x.slice(5)), [{ nama: 'XP', warna: '#7c3aed', data: hari.map(x => d.hari[x].xp) }], Math.max(100, ...hari.map(x => d.hari[x].xp))) : 'Belum ada.'}
        <h3>Badge</h3><div class="grid3">${Object.entries(C.BADGE).map(([k, [n, ket]]) => `<div class="badge ${d.badge[k] ? '' : 'kunci'}"><b>${d.badge[k] ? '🏅' : '🔒'} ${n}</b><small>${ket}</small></div>`).join('')}</div></div>
      <div class="card"><h3>Pengaturan</h3>
        <p><label>Nama <input id="snm" maxlength="30" value="${(d.nama || '').replace(/"/g, '&quot;')}"></label></p>
        <p><label>Jenis kebutuhan <select id="sf">${Object.entries(C.RULES.formasi).map(([k, f]) => `<option value="${k}" ${d.set.formasi === k ? 'selected' : ''}>${f.nama}</option>`).join('')}</select></label></p>
        <p><label>Target skor pribadi <input id="st" type="number" min="300" max="550" value="${d.set.target}"></label> <small>Penentu status "siap bersaing". Bukan ketentuan resmi.</small></p>
        <p><label>Target soal per minggu <input id="sm" type="number" min="10" max="2000" value="${d.set.targetMingguan}"></label></p>
        <p><label><input id="sn" type="checkbox" ${d.set.netra ? 'checked' : ''}> Waktu 130 menit (pelamar disabilitas sensorik netra pada formasi disabilitas)</label></p>
        <p><button id="ex">Unduh cadangan</button> <button id="ct">Cadangan teks</button> <button id="rg">Salin ringkasan untuk teman</button> <label class="btn">Pulihkan cadangan<input id="im" type="file" accept=".json" hidden></label> <button id="rs">Hapus semua data</button></p>
        <p class="catatan">${S.awet ? 'Data tersimpan di browser ini. Membersihkan data browser akan menghapusnya, jadi unduh cadangan secara berkala.' : 'Browser ini menolak penyimpanan lokal: data hilang saat halaman ditutup. Unduh cadangan.'}</p></div>`);
    const set = (k, v) => { d.set[k] = v; S.simpan(); };
    $('#snm').onchange = e => { d.nama = e.target.value.trim().slice(0, 30); S.simpan(); C.header(); };
    $('#sf').onchange = e => set('formasi', e.target.value);
    $('#st').onchange = e => set('target', Math.min(550, Math.max(0, +e.target.value || 400)));
    $('#sm').onchange = e => set('targetMingguan', Math.max(10, +e.target.value || 150));
    $('#sn').onchange = e => set('netra', e.target.checked);
    $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S.d)], { type: 'application/json' })); a.download = `cpns-cadangan${d.nama ? '-' + d.nama.replace(/[^\w-]+/g, '_') : ''}-${S.tgl()}.json`; a.click(); URL.revokeObjectURL(a.href); };
    /* cadangan berupa teks: berguna bila unduhan diblokir (mis. dibuka dari halaman online) */
    $('#ct').onclick = () => {
      C.modal('<h3>Cadangan teks</h3><p class="catatan">Salin seluruh isi kotak ini dan simpan di catatan. Untuk memulihkan, tempel cadangan ke kotak lalu tekan Pulihkan.</p><textarea id="ctx" rows="8" style="width:100%"></textarea>',
        [{ teks: 'Tutup' }, { teks: 'Pulihkan dari teks', utama: true, aksi: () => { try { S.impor($('#ctx').value); C.header(); H.progress(); } catch (err) { C.modal('<p>Teks bukan cadangan yang sah.</p>', [{ teks: 'Tutup' }]); } } }]);
      const k = $('#ctx'); k.value = JSON.stringify(S.d); k.onfocus = () => k.select();
    };
    $('#rg').onclick = () => {
      const n = d.hasil.length, tot = d.hasil.map(h => h.skor.total), l = S.level();
      const t = [`CPNS Smart Learning · ${d.nama || 'Tanpa nama'}`, `Simulasi CAT selesai: ${n}${n ? ` · rata-rata ${Math.round(tot.reduce((a, b) => a + b, 0) / n)}/550 · tertinggi ${Math.max(...tot)}/550` : ''}`,
        `Gamifikasi (bukan skor CAT): Lv ${l.no} ${l.nama} · ${d.xp} XP · streak ${S.streak()} hari`].join('\n');
      const selesai = () => C.modal('<h3>Ringkasan siap ditempel</h3><pre style="white-space:pre-wrap">' + t.replace(/</g, '&lt;') + '</pre>', [{ teks: 'Tutup' }]);
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(selesai, selesai);
    };
    $('#im').onchange = async e => { try { S.impor(await e.target.files[0].text()); C.header(); H.progress(); } catch (err) { C.modal(`<p>${err.message}</p>`, [{ teks: 'Tutup' }]); } };
    $('#rs').onclick = () => C.modal('<h3>Hapus semua riwayat?</h3><p>Tidak dapat dibatalkan. Unduh cadangan dulu bila perlu.</p>', [{ teks: 'Batal', utama: true }, { teks: 'Hapus', aksi: () => { S.reset(); C.header(); H.dashboard(); } }]);
  };

  H.aturan = () => C.tampil(`<h1>Aturan CPNS 2026</h1>
    <div class="status kuning"><b>Diperiksa ${C.RULES.checked}</b><span>Ketentuan dan jadwal dapat berubah. Selalu cocokkan dengan pengumuman instansi, SSCASN, dan BKN.</span></div>
    <div class="card"><h3>Dasar hukum</h3>${tabel(['Peraturan', 'Tanggal', 'Status pemeriksaan'], [
      ['Keputusan Menteri PANRB No. 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD TA 2026', 'Ditetapkan dan berlaku 20 November 2026', 'Dibaca penuh dari salinan berstempel jdih.menpan.go.id (file 2026kepmenpanrb674.pdf)'],
      ['Peraturan Menteri PANRB No. 18 Tahun 2026 tentang Pengadaan Pegawai ASN', 'Ditetapkan 16, diundangkan 20 November 2026', 'Hanya dibaca sebagian dari <a href="https://pasal.id/peraturan/permen/permenpanrb-18-2026">pasal.id</a> (bukan sumber resmi); keberadaannya dirujuk oleh Kepmen 674']])}
      <p><a href="https://jdih.menpan.go.id/">JDIH Kementerian PANRB</a> · <a href="https://jdih.bkn.go.id/">JDIH BKN</a> · <a href="https://sscasn.bkn.go.id/">SSCASN</a></p></div>
    <div class="card"><h3>Tahapan</h3><div class="alur"><span>Seleksi administrasi</span><i>→</i><span>SKD</span><i>→</i><span>SKB (maks. 3× kebutuhan jabatan)</span><i>→</i><span>Hasil akhir</span></div>
      <p>Bobot nilai akhir SKD 40% dan SKB 60% (dikutip situs berita dari Permen 18/2026; pasalnya belum saya baca sendiri). Bila nilai SKD sama di batas kuota: urut TKP, lalu TIU, lalu TWK.</p></div>
    <div class="card"><h3>SKD (CAT BKN)</h3>${tabel(['Tes', 'Soal', 'Penilaian', 'Maksimal', 'Ambang umum'], [['TWK', 30, 'benar 5, salah/kosong 0', 150, 65], ['TIU', 35, 'benar 5, salah/kosong 0', 175, 80], ['TKP', 45, '1 sampai 5, kosong 0', 225, 166]])}
      <p>110 soal, 100 menit (130 menit untuk disabilitas sensorik netra pada formasi disabilitas).</p>
      ${tabel(['Kebutuhan khusus', 'Ambang batas'], [['Cum laude & diaspora', 'Total ≥ 311 dan TIU ≥ 85'], ['Disabilitas & putra/putri Papua', 'Total ≥ 286 dan TIU ≥ 60'], ['Olahragawan berprestasi', 'Berdasarkan nilai terendah pelamar kelompok tersebut']])}
      <p>Nilai SKD 2024 dapat dipakai lagi dengan syarat (NIK dan jenjang pendidikan sama, memenuhi ambang batas 2026, lulus administrasi); yang memakainya tidak ikut SKD 2026.</p></div>
    <div class="card"><h3>Kisi-kisi resmi</h3><p><b>TWK:</b> nasionalisme, integritas, bela negara, empat konsensus kebangsaan, Bahasa Indonesia.</p><p><b>TIU:</b> verbal (silogisme, penalaran induktif, analitis); numerik (berhitung, deret, perbandingan kuantitatif, soal cerita); figural (serial, analogi, penalaran matriks).</p><p><b>TKP:</b> pelayanan publik, jejaring kerja, sosial budaya, adaptasi TIK, profesionalisme, anti radikalisme.</p></div>
    <div class="card"><h3>Jadwal (belum terverifikasi resmi)</h3><p>Menurut <a href="https://kedinasan.id/blog/jadwal-cpns-2026-terbaru-pendaftaran-27-november-skd-2027">kedinasan.id</a> yang mengutip Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026: pendaftaran 27 November–21 Desember 2026, SKD 2–21 Februari 2027, SKB 30 Maret–6 April 2027, hasil akhir 15–20 April 2027.</p></div>
    <div class="card"><h3>Tentang tampilan CAT di platform ini</h3><p>Saya tidak menemukan peraturan yang merinci fitur layar CAT BKN. Tombol "ragu" dan kebebasan kembali ke soal sebelumnya adalah rancangan platform untuk latihan.</p></div>`);

  /* ---------- router ---------- */
  const MENU = [['dashboard', '🏠 Dashboard'], ['belajar', '🚀 Mulai Belajar'], ['materi/TWK', '🇮🇩 Materi TWK'], ['materi/TIU', '🧠 Materi TIU'], ['materi/TKP', '🤝 Materi TKP'], ['game', '🎮 Game dan Quiz'], ['bank', '🗂️ Bank Soal'], ['simulasi', '🖥️ Simulasi CAT 1–30'], ['evaluasi', '📊 Evaluasi Kemampuan'], ['final', '🏁 Final Exam 1–3'], ['progress', '📈 Progress dan Statistik'], ['peringkat', '🏆 Peringkat Bersama'], ['aturan', '📜 Aturan CPNS']];
  C.header = () => { const l = S.level(); $('#xpbar').textContent = `${S.d.nama ? S.d.nama + ' · ' : ''}Lv ${l.no} · ${S.d.xp} XP · 🔥 ${S.streak()}`; };
  C.rute = () => {
    if (C.bersihkan) { C.bersihkan(); C.bersihkan = null; }
    let [h, a, b] = location.hash.replace(/^#\/?/, '').split('/');
    /* selama ujian berlangsung semua menu terkunci agar kunci tidak bisa diintip */
    if (S.d.sesi) { $('#nav').innerHTML = ''; document.body.classList.add('ujian'); return C.layarUjian(); }
    document.body.classList.remove('ujian'); document.body.classList.remove('buka');
    h = h || 'dashboard';
    $('#nav').innerHTML = MENU.map(([u, t]) => `<a href="#/${u}" class="${u === h || u === h + '/' + a ? 'aktif' : ''}">${t}</a>`).join('');
    C.header();
    if (h === 'cat') return C.konfirmasiMulai(a);
    if (h === 'hasil') return C.layarHasil(a);
    if (h === 'peringkat') return C.peringkat();
    if (h === 'game') return C.menuGame();
    if (h === 'main') return C.main(a, b);
    (H[h] || H.dashboard)(a, b);
  };
  C.mulai = () => {
    S.muat();
    C.header = C.header || (() => {});
    $('#menu').onclick = () => document.body.classList.toggle('buka');
    window.addEventListener('hashchange', C.rute);
    C.rute();
    /* progres tersimpan per browser, jadi tiap orang cukup memakai namanya sendiri */
    if (!S.d.nama && !S.d.tanyaNama) C.modal('<h3>Selamat datang 👋</h3><p>Siapa nama Anda? Nama tampil di layar dan di ringkasan skor yang bisa dibagikan. Progres tersimpan di browser ini saja.</p><p><input id="nm" maxlength="30" placeholder="Nama panggilan" style="width:100%"></p>',
      [{ teks: 'Lewati', aksi: () => { S.d.tanyaNama = true; S.simpan(); } }, { teks: 'Simpan', utama: true, aksi: () => { S.d.nama = (($('#nm') || {}).value || '').trim().slice(0, 30); S.d.tanyaNama = true; S.simpan(); C.header(); } }]);
  };
})(window);
