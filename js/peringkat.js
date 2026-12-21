/* Peringkat bersama. Dua penyimpanan:
   - di artifact Claude: penyimpanan bersama bawaan (claude.use('db'));
   - di situs biasa (GitHub Pages): Supabase lewat REST (tabel hanya bisa ditulis lewat fungsi kirim_skor).
   Skor CAT dan XP gamifikasi dipisah. Hanya ringkasan skor yang dikirim, dan hanya saat pemain menekan tombol. */
(function (root) {
  'use strict';
  const C = root.CPNS, S = C.S, $ = (s, el = document) => el.querySelector(s);
  const SB = { url: 'https://klajkvgjtuekvxfknpdb.supabase.co', kunci: 'sb_publishable_oS9_15Ijsy5XrY2Dz-ftvQ_Bh27AXRK' }; /* kunci publik (publishable), memang untuk dipakai di browser */
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const acak = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('');
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : (h => `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`)(acak(16));
  const kenal = () => { if (!S.d.pk) { S.d.pk = { id: uuid(), rahasia: acak(24) }; S.simpan(); } return S.d.pk; };
  const ringkas = () => {
    const tot = S.d.hasil.map(h => h.skor.total), l = S.level();
    return { nama: S.d.nama || 'Tanpa nama', n: tot.length, rata: tot.length ? Math.round(tot.reduce((a, b) => a + b, 0) / tot.length) : 0,
      tinggi: tot.length ? Math.max(...tot) : 0, xp: Math.min(S.d.xp, 1e7), lv: l.no, streak: S.streak() };
  };
  const timeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);

  /* penyimpanan 1: artifact */
  async function dariArtifact() {
    if (!(root.claude && root.claude.use)) return null;
    const db = await timeout(root.claude.use('db').catch(() => null), 10000);
    if (!db) return null;
    const uid = await root.claude.use('user').then(u => u && u.id()).catch(() => null);
    const koleksi = db.collection('board');
    return {
      pasang(kembali, gagal) { return koleksi.onSnapshot(s => kembali(s.docs.map(d => d.data())), gagal); },
      async kirim(s) { if (!uid) throw new Error('Akun tidak dikenali.'); await koleksi.doc(uid).set(s); }
    };
  }
  /* penyimpanan 2: Supabase */
  function dariSupabase() {
    if (location.protocol === 'file:' || !root.fetch) return null;
    const h = { apikey: SB.kunci, 'content-type': 'application/json' };
    const ambil = async () => { const r = await fetch(`${SB.url}/rest/v1/peringkat?select=*&order=diperbarui.desc&limit=1000`, { headers: h }); if (!r.ok) throw new Error('baca'); return r.json(); };
    return {
      pasang(kembali, gagal) {
        let hidup = true;
        const jalan = () => ambil().then(d => hidup && kembali(d), e => hidup && gagal(e));
        jalan(); const t = setInterval(jalan, 30000);
        this.segarkan = jalan;
        return () => { hidup = false; clearInterval(t); };
      },
      async kirim(s) {
        const k = kenal();
        const r = await fetch(`${SB.url}/rest/v1/rpc/kirim_skor`, { method: 'POST', headers: h, body: JSON.stringify({ p_id: k.id, p_rahasia: k.rahasia, p_nama: s.nama, p_n: s.n, p_rata: s.rata, p_tinggi: s.tinggi, p_xp: s.xp, p_lv: s.lv, p_streak: s.streak }) });
        const j = await r.json().catch(() => null);
        if (!r.ok || j !== 'ok') throw new Error(j === 'penuh' ? 'Papan penuh.' : j === 'bukan-pemilik' ? 'Nama pemain ini sudah dipakai perangkat lain.' : 'Gagal mengirim.');
        if (this.segarkan) this.segarkan();
      }
    };
  }

  C.peringkat = async () => {
    C.tampil('<h1>Peringkat Bersama</h1><div class="card" id="pk">Memuat…</div>');
    const box = $('#pk');
    const st = (await dariArtifact()) || dariSupabase();
    if (!box || !box.isConnected) return;
    if (!st) { box.innerHTML = 'Peringkat bersama butuh koneksi internet dan hanya tersedia di versi online. Di versi offline, pakai tombol "Salin ringkasan untuk teman" di Progress.'; return; }
    const tabel = (judul, kolom, data, f) => `<div class="card"><h3>${judul}</h3><div class="tw"><table><tr><th>#</th><th>Nama</th>${kolom.map(k => `<th>${k}</th>`).join('')}</tr>${data.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.nama)}</td>${f(x).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="9">Belum ada data.</td></tr>'}</table></div></div>`;
    let pesan = '';
    const gambar = rows => {
      const baris = rows.filter(x => x && typeof x.nama === 'string' && Number.isFinite(x.rata) && Number.isFinite(x.xp));
      const cat = baris.filter(x => x.n > 0).sort((a, b) => b.rata - a.rata || b.tinggi - a.tinggi);
      const xp = [...baris].sort((a, b) => b.xp - a.xp);
      box.innerHTML = `<p class="catatan">Skor ini dikirim sendiri oleh tiap pemain dan tidak diverifikasi. Peringkat hanya untuk seru-seruan latihan, bukan skor atau status resmi SKD. Yang dikirim: nama, rata-rata dan skor tertinggi CAT, jumlah simulasi, XP, level, streak.</p>
        <p><button class="utama" id="kirim">Kirim / perbarui skor saya</button> <span id="ket" class="catatan">${esc(pesan)}</span></p>
        ${tabel('Peringkat skor simulasi CAT (rata-rata, maks. 550)', ['Rata-rata', 'Tertinggi', 'Simulasi'], cat, x => [x.rata, x.tinggi, x.n])}
        ${tabel('Peringkat XP gamifikasi (bukan skor CAT)', ['XP', 'Level', 'Streak'], xp, x => [x.xp, x.lv, x.streak + ' hari'])}`;
      $('#kirim').onclick = async () => {
        const ket = $('#ket');
        if (!S.d.nama) { ket.textContent = 'Isi nama dulu di Progress, bagian Pengaturan.'; return; }
        ket.textContent = 'Mengirim…';
        try { await st.kirim(ringkas()); pesan = 'Terkirim.'; ket.textContent = pesan; } catch (e) { pesan = e.message || 'Gagal mengirim.'; ket.textContent = pesan; }
      };
    };
    const henti = setTimeout(() => { if (box.textContent === 'Memuat…') box.textContent = 'Peringkat tidak termuat. Periksa koneksi lalu buka ulang halaman.'; }, 10000);
    const lepas = st.pasang(r => { clearTimeout(henti); gambar(r); }, () => { clearTimeout(henti); if (box.textContent === 'Memuat…') box.textContent = 'Peringkat tidak bisa dibaca.'; });
    C.bersihkan = () => { clearTimeout(henti); try { lepas && lepas(); } catch (e) { /* abaikan */ } };
  };
})(window);
