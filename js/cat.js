/* Mode ujian CAT dan layar hasil. */
(function (root) {
  'use strict';
  const C = root.CPNS, S = C.S, $ = C.$, $$ = C.$$;

  C.konfirmasiMulai = id => {
    const p = C.PAKET.find(x => x.id === id);
    if (!p) return C.halaman.simulasi();
    const menit = S.d.set.netra ? C.RULES.minutesNetra : C.RULES.minutes;
    C.tampil(`<h1>${p.nama}</h1><div class="card"><p>${p.tujuan}</p><ul>
      <li>110 soal: TWK 30, TIU 35, TKP 45.</li><li>Waktu ${menit} menit. Waktu terus berjalan walau halaman ditutup.</li>
      <li>TWK/TIU: benar 5, salah/kosong 0. TKP: 1–5, kosong 0.</li><li>Menu lain terkunci dan pembahasan baru muncul setelah selesai.</li></ul>
      <button class="utama" id="go">Mulai ujian</button></div>`);
    $('#go').onclick = () => {
      const ids = C.rakit()[id];
      S.d.sesi = { paket: id, ids, jawab: {}, ragu: {}, waktu: {}, i: 0, mulai: Date.now(), habis: Date.now() + menit * 60000 };
      S.simpan(); C.rute();
    };
  };

  C.layarUjian = () => {
    const se = S.d.sesi, p = C.PAKET.find(x => x.id === se.paket);
    if (Date.now() >= se.habis) return selesai();
    let masuk = Date.now(), timer = null;
    const catatWaktu = () => { const id = se.ids[se.i]; se.waktu[id] = (se.waktu[id] || 0) + (Date.now() - masuk) / 1000; masuk = Date.now(); };
    const bersih = () => { clearInterval(timer); };
    C.bersihkan = bersih;
    const render = () => {
      const q = C.byId(se.ids[se.i]);
      if (!q) { bersih(); S.d.sesi = null; S.simpan(); location.hash = '#/simulasi'; return; }
      const terjawab = se.ids.filter(id => se.jawab[id] != null).length;
      C.tampil(`<div class="cathead"><b>${p.nama}</b><span id="jam"></span><button id="selesai" class="utama">Selesai ujian</button></div>
        <div class="catbody"><div class="card"><small>Soal ${se.i + 1} dari ${se.ids.length} · ${q.k}</small><div class="tanya">${q.q}</div>
          <div class="pilihan">${q.o.map((o, i) => `<label class="${se.jawab[q.id] === i ? 'dipilih' : ''}"><input type="radio" name="o" value="${i}" ${se.jawab[q.id] === i ? 'checked' : ''}><b>${'ABCDE'[i]}</b><span>${o}</span></label>`).join('')}</div>
          <div class="aksi"><button id="prev" ${se.i ? '' : 'disabled'}>← Sebelumnya</button><label><input type="checkbox" id="ragu" ${se.ragu[q.id] ? 'checked' : ''}> Ragu-ragu</label><button id="hapus">Hapus jawaban</button><button id="next" class="utama" ${se.i < se.ids.length - 1 ? '' : 'disabled'}>Simpan & lanjut →</button></div></div>
        <div class="card navsoal"><p><i class="ok"></i>Dijawab ${terjawab} <i></i>Belum ${se.ids.length - terjawab} <i class="rg"></i>Ragu ${Object.values(se.ragu).filter(Boolean).length}</p>
          <div>${se.ids.map((id, i) => `<button data-n="${i}" class="${se.ragu[id] ? 'rg' : se.jawab[id] != null ? 'ok' : ''} ${i === se.i ? 'kini' : ''}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join('')}</div></div></div>`);
      const pindah = i => { catatWaktu(); se.i = i; S.simpan(); render(); };
      $$('input[name=o]').forEach(x => x.onchange = () => { se.jawab[q.id] = +x.value; S.simpan(); const y = window.scrollY; render(); window.scrollTo(0, y); });
      $('#ragu').onchange = e => { se.ragu[q.id] = e.target.checked; S.simpan(); render(); };
      $('#hapus').onclick = () => { delete se.jawab[q.id]; S.simpan(); render(); };
      $('#prev').onclick = () => pindah(se.i - 1);
      $('#next').onclick = () => pindah(se.i + 1);
      $$('[data-n]').forEach(b => b.onclick = () => pindah(+b.dataset.n));
      $('#selesai').onclick = () => {
        const kosong = se.ids.filter(id => se.jawab[id] == null).length, ragu = Object.values(se.ragu).filter(Boolean).length;
        C.modal(`<h3>Akhiri ujian?</h3><p>${kosong} soal belum dijawab, ${ragu} ditandai ragu. Jawaban tidak bisa diubah lagi.</p>`,
          [{ teks: 'Kembali mengerjakan', utama: true }, { teks: 'Akhiri ujian', aksi: () => { catatWaktu(); selesai(); } }]);
      };
      jam();
    };
    const jam = () => {
      const s = Math.max(0, Math.ceil((se.habis - Date.now()) / 1000)), el = $('#jam');
      if (el) { el.textContent = `⏱ ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; el.className = s < 600 ? 'kritis' : ''; }
      if (!s) { catatWaktu(); selesai(); }
    };
    timer = setInterval(jam, 500);
    render();
  };

  function selesai() {
    const se = S.d.sesi;
    if (!se) return;
    if (C.bersihkan) { C.bersihkan(); C.bersihkan = null; }
    $('#modal').hidden = true;
    const n = C.nilai(se.ids, se.jawab, se.waktu);
    const formasi = S.d.set.formasi, st = C.status(n.skor, formasi, S.d.set.target);
    const rec = { uid: se.paket + '-' + se.mulai, paket: se.paket, tanggal: S.tgl(), durasi: Math.round((Math.min(Date.now(), se.habis) - se.mulai) / 1000), formasi,
      lolos: st.kode > 1, skor: n.skor, benar: n.benar, salah: n.salah, kosong: n.kosong, topik: n.topik, ids: se.ids, jawab: se.jawab };
    S.d.hasil.push(rec);
    for (const id of se.ids) if (se.jawab[id] != null) { const q = C.byId(id); if (q) S.catat(q, se.jawab[id]); }
    S.xp(100 + n.benar);
    S.d.sesi = null; S.cekBadge(); S.simpan();
    location.hash = '#/hasil/' + rec.uid;
    C.rute();
  }

  C.layarHasil = uid => {
    const h = S.d.hasil.find(x => x.uid === uid);
    if (!h) return C.halaman.progress();
    const p = C.PAKET.find(x => x.id === h.paket), st = C.status(h.skor, h.formasi, S.d.set.target);
    const grup = !p.final && ['1', '2', '3'].every((_, i) => C.hasilTerakhir('S' + ((p.tahap - 1) * 3 + i + 1)));
    C.tampil(`<h1>Hasil ${p.nama}</h1>
      <div class="status ${['', 'merah', 'kuning', 'hijau'][st.kode]}"><b>${st.teks}</b><span>Kelompok: ${st.formasi}. Status "siap bersaing" memakai target pribadi ${S.d.set.target}, bukan ketentuan resmi.</span></div>
      <div class="stats">${['TWK', 'TIU', 'TKP', 'total'].map(k => `<div class="stat"><small>${k === 'total' ? 'Skor total' : k}</small><b>${h.skor[k]}</b><span>maks ${C.RULES.max[k]}</span></div>`).join('')}</div>
      <div class="card">${C.tabel(['Komponen', 'Skor', 'Ambang resmi', 'Status'], st.cek.map(c => [c.nama, c.nilai, c.min, c.lolos ? '✅ Memenuhi' : '❌ Belum memenuhi']))}
        <p>Benar ${h.benar} · salah ${h.salah} · kosong ${h.kosong} · waktu ${Math.floor(h.durasi / 60)} menit ${h.durasi % 60} detik.</p>
        <p class="catatan">Memenuhi ambang batas SKD <b>tidak otomatis lolos seleksi</b>: masih ada pemeringkatan (maksimal 3× kebutuhan jabatan), SKB, dan pengolahan hasil akhir.</p></div>
      <div class="card"><h3>Akurasi per materi</h3>${Object.entries(h.topik).map(([s, t]) => `<div class="baris"><span>${C.namaTopik(s)}</span>${C.bar(C.persen(t))}<b>${C.persen(t)}%</b></div>`).join('')}
        ${grup ? `<p><a class="btn utama" href="#/evaluasi/${p.tahap}">Buka Evaluasi ${p.tahap}</a></p>` : ''}</div>
      <h2>Pembahasan</h2><div class="filter"><select id="f"><option value="salah">Salah / kosong / belum skor 5</option><option value="semua">Semua soal</option></select></div><div id="list"></div>`);
    const render = () => {
      const semua = $('#f').value === 'semua';
      $('#list').innerHTML = h.ids.map((id, i) => {
        const q = C.byId(id); if (!q) return '';
        const c = h.jawab[id], poin = C.poin(q, c);
        if (!semua && poin === 5) return '';
        return `<div class="card soal"><small>No. ${i + 1} · ${C.namaTopik(q.s)} · poin ${poin}</small><div class="tanya">${q.q}</div>
          <ol type="A" class="opsi">${q.o.map((o, j) => `<li class="${j === C.kunci(q) ? 'benar' : j === c ? 'salah' : ''}">${o}${j === c ? ' <b>(jawabanmu)</b>' : ''}${q.scores ? ` <em>[${q.scores[j]}]</em>` : ''}</li>`).join('')}</ol>
          <p>${q.e}</p><p class="catatan">${q.id} · ${q.src}</p>${C.catatanKunci(q) ? `<p class="catatan">${C.catatanKunci(q)}</p>` : ''}
          <button data-tandai="${q.id}">${S.d.tandai[q.id] ? '🚩 Ditandai untuk diverifikasi' : 'Tandai kunci meragukan'}</button></div>`;
      }).join('') || '<p>Semua jawaban sempurna.</p>';
      C.pasangTandai();
    };
    $('#f').onchange = render; render();
  };
})(window);
