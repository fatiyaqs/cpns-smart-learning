/* Peringkat bersama (hanya jalan saat dibuka sebagai halaman online dengan penyimpanan bersama).
   Skor CAT dan XP gamifikasi dipisah. Hanya skor ringkas yang dikirim, dan hanya bila pemain menekan tombol kirim. */
(function (root) {
  'use strict';
  const C = root.CPNS, S = C.S, $ = (s, el = document) => el.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let dbP = null;
  const ambilDb = () => dbP || (dbP = (root.claude && root.claude.use ? Promise.race([root.claude.use('db'), new Promise(r => setTimeout(() => r(null), 10000))]).catch(() => null) : Promise.resolve(null)));
  const ringkas = () => {
    const tot = S.d.hasil.map(h => h.skor.total), l = S.level();
    return { nama: S.d.nama || 'Tanpa nama', n: tot.length, rata: tot.length ? Math.round(tot.reduce((a, b) => a + b, 0) / tot.length) : 0,
      tinggi: tot.length ? Math.max(...tot) : 0, xp: S.d.xp, lv: l.no, streak: S.streak(), tgl: S.tgl() };
  };
  C.peringkat = async () => {
    C.tampil('<h1>Peringkat Bersama</h1><div class="card" id="pk">Memuat…</div>');
    const db = await ambilDb(), box = $('#pk');
    if (!box) return;
    if (!db) { box.innerHTML = 'Peringkat bersama hanya tersedia di versi online setelah Anda masuk. Di versi offline, pakai tombol "Salin ringkasan untuk teman" di Progress.'; return; }
    const uid = await root.claude.use('user').then(u => u && u.id()).catch(() => null);
    if (!uid) { box.textContent = 'Tidak dapat mengenali akun Anda, jadi skor tidak bisa dikirim.'; return; }
    const koleksi = db.collection('board');
    const gambar = snap => {
      const baris = snap.docs.map(d => d.data()).filter(x => x && typeof x.nama === 'string');
      const cat = baris.filter(x => x.n > 0).sort((a, b) => b.rata - a.rata || b.tinggi - a.tinggi);
      const xp = [...baris].sort((a, b) => b.xp - a.xp);
      const t = (judul, kolom, data, f) => `<div class="card"><h3>${judul}</h3><div class="tw"><table><tr><th>#</th><th>Nama</th>${kolom.map(k => `<th>${k}</th>`).join('')}</tr>${data.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.nama)}</td>${f(x).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="9">Belum ada data.</td></tr>'}</table></div></div>`;
      box.innerHTML = `<p class="catatan">Skor ini dikirim sendiri oleh tiap pemain dan tidak diverifikasi. Peringkat ini hanya untuk seru-seruan latihan, bukan skor atau status resmi SKD.</p>
        <p><button class="utama" id="kirim">Kirim / perbarui skor saya</button> <span id="ket" class="catatan"></span></p>
        ${t('Peringkat skor simulasi CAT (rata-rata, maks. 550)', ['Rata-rata', 'Tertinggi', 'Simulasi'], cat, x => [x.rata, x.tinggi, x.n])}
        ${t('Peringkat XP gamifikasi (bukan skor CAT)', ['XP', 'Level', 'Streak'], xp, x => [x.xp, x.lv, x.streak + ' hari'])}`;
      $('#kirim').onclick = async () => {
        const s = ringkas(), ket = $('#ket');
        if (!S.d.nama) { ket.textContent = 'Isi nama dulu di Progress, bagian Pengaturan.'; return; }
        try { await koleksi.doc(uid).set(s); ket.textContent = 'Terkirim.'; } catch (e) { ket.textContent = 'Gagal mengirim: akun Anda mungkin hanya boleh melihat (butuh peran Contributor).'; }
      };
    };
    const henti = setTimeout(() => { if (box.textContent === 'Memuat…') box.textContent = 'Peringkat tidak termuat. Coba buka ulang halaman.'; }, 10000);
    const lepas = koleksi.onSnapshot(s => { clearTimeout(henti); gambar(s); }, () => { box.textContent = 'Peringkat tidak bisa dibaca.'; });
    C.bersihkan = () => { try { lepas && lepas(); } catch (e) { /* abaikan */ } };
  };
})(window);
