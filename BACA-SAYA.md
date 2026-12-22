# CPNS Smart Learning

**Cara membuka:** klik dua kali `index.html` (Chrome atau Edge). Tidak perlu internet.

## Isi
- 39 materi (TWK, TIU, TKP), flashcard, 6 mode game.
- 30 simulasi CAT + 3 final exam: 110 soal, 100 menit, penilaian sesuai KepmenPANRB 674/2026.
- Evaluasi otomatis tiap 3 simulasi, dashboard, riwayat, cadangan data.

## Yang perlu diketahui
- **Soal impor belum diverifikasi ahli.** Soal ber-ID `-A-` berasal dari file Anda; kuncinya mengikuti sumber dan tidak diubah.
- **Tinjauan kunci (20 Desember 2026, oleh asisten AI):** soal TWK impor dibaca satu per satu; pada TKP yang diperiksa terutama pilihan berbobot 5, karena bobot TKP tidak punya kunci resmi. 2 soal yang kuncinya salah dibuang, soal yang meragukan diberi peringatan dan hanya muncul di latihan. Daftarnya di `js/data/verifikasi.js`. Ini bukan jaminan kunci lainnya benar.
- **Perbaikan impor:** versi sebelumnya memasangkan sebagian kunci ke soal yang salah (tabel kunci di PDF terbaca bergeser baris, dan bab tertukar). Skor latihan yang dikerjakan sebelum perbaikan ini jangan dijadikan patokan; ID soal impor juga berubah, jadi riwayat per soal yang lama bisa tidak cocok.
- Pada soal impor, pilihan berbobot tertinggi atau benar sering kali yang paling panjang (terutama TKP). Jangan menebak dari panjang jawaban; di ujian asli polanya tidak begitu.
- Soal TWK ber-ID `-F-` disusun dari tabel fakta; soal TIU dibuat program (pola sejenis berulang dengan angka berbeda).
- Di seluruh 33 paket, sebagian soal TWK/TIU muncul paling banyak 2 kali dan TKP 3 kali. Tiga final exam tidak saling berbagi soal.
- Progres tersimpan di browser yang dipakai. Unduh cadangan dari menu Progress.
- Jangan sebarkan folder ini: memuat soal dari modul pihak ketiga.

## Audit file (20 Desember 2026)
- 1.756 file (5,8 GB), 1.717 PDF; 697 PDF duplikat persis; 245 PDF hasil pindaian tanpa teks (**belum diolah**, perlu OCR).
- Yang diimpor: paket "Arsip Latihan Soal CPNS 2026" (XCOM/Sebelahkampus) dan TO TWK/TKP 2023. Ratusan file lain **belum** diolah menjadi soal.
- Materi di aplikasi disusun oleh asisten, bukan disalin dari modul Anda.

## Dipakai beberapa orang
- Tiap orang memakai aplikasi di perangkat/browsernya sendiri; progres dan nama tersimpan terpisah. Nama diisi saat pertama dibuka (bisa diubah di Progress, bagian Pengaturan).
- Untuk membandingkan, tiap orang menekan **Salin ringkasan untuk teman** lalu menempelkannya ke grup. Ringkasan memisahkan skor CAT dari XP gamifikasi.
- Cadangan (.json) bisa dibuka di perangkat lain lewat **Pulihkan cadangan**.
- Peringatan hak cipta: bank soal impor berasal dari modul pihak ketiga. Jangan kirim seluruh folder ke orang lain tanpa izin pemilik modul; bila perlu, bagikan hanya aplikasi dengan bank soal buatan sendiri.

## Belum tersedia / batas
- Soal figural dari PDF (gambar) tidak diimpor.
- Permen PANRB 18/2026 dan jadwal seleksi belum dicek dari sumber resmi.

## Untuk pengembang
`node tools/test.js` menguji bank, perakitan paket, dan skor.
`node tools/import-soal.js <folder-kerja>` butuh teks PDF dari `pdftotext -layout` (txt/) dan `pdftotext -raw` (txtraw/). Setelah impor ulang, cocokkan lagi `js/data/verifikasi.js`.
