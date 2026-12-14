# Sakurajapan v2.0 — Rebuild Pembelajaran Bertahap

## Isi pembaruan
- Basis Hiragana dan Katakana diperluas menjadi 208 bentuk: gojūon, dakuten/handakuten, dan yōon.
- Materi Kotoba dan Bunpou ditambah dengan kosakata dan pola dasar yang disusun untuk pemula.
- Tombol audio pada setiap materi menggunakan Japanese Speech Synthesis (`ja-JP`) untuk mendengarkan contoh.
- Latihan bicara menggunakan Web Speech Recognition (`ja-JP`) jika browser/perangkat mendukung dan izin mikrofon diberikan.
- Progres menghitung jumlah entri materi aktual, bukan jumlah contoh ringkas pada data lama.
- Tema Sakura/Musim Gugur dan efek suara klik tetap tersedia.

## Menjalankan
1. Pasang Node.js versi LTS.
2. Buka folder proyek ini di terminal.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Untuk produksi, jalankan `npm run build`, lalu deploy folder `dist` ke hosting statis seperti Vercel.

## Catatan audio
- Suara Jepang berasal dari voice engine sistem/browser; ketersediaan dan kualitas suara tergantung perangkat.
- Pengenalan ucapan memerlukan dukungan browser (umumnya Chrome/Edge) dan izin mikrofon. Jika tidak tersedia, tombol memberi pemberitahuan dan materi tetap bisa dipelajari dengan audio dengar.
- Audio pelajaran memakai TTS perangkat, bukan rekaman native speaker. Untuk penilaian pelafalan yang presisi dibutuhkan layanan pengenal suara khusus.

## Batas kelengkapan konten pada versi ini
Ini adalah fondasi rebuild yang memperbaiki urutan materi inti, kana, kosakata dan tata bahasa pemula, serta interaksi audio. Ini **belum** merupakan silabus penuh JLPT N5–N1, seluruh 50 bab Minna no Nihongo, seluruh 610 kanji, seluruh 163 frasa Kaiwa, bank soal resmi JFT-Basic, atau materi lengkap keenam bidang SSW. Bagian tersebut harus diisi dan diverifikasi per bab sebelum dipasarkan sebagai kurikulum lengkap. Materi persiapan kerja/perjalanan perlu diperiksa lagi terhadap sumber resmi terbaru.

## Validasi
JSX telah diperiksa dengan transpiler TypeScript tanpa diagnostic sintaks. Build Vite belum dapat dijalankan pada lingkungan pembuatan ini karena dependensi proyek (`vite`, React, dan paket lain) belum terpasang; jalankan `npm install` lalu `npm run build` di komputer lokal untuk verifikasi build final.


## v2.2.0 — Latihan menulis dengan tangan
- Mengganti input ketik pada halaman latihan menulis dengan kanvas gambar.
- Mendukung sentuhan jari pada ponsel/tablet dan mouse pada desktop.
- Menyediakan panduan karakter samar, garis bantu, hapus/ulangi, pergantian karakter, dan audio pengucapan.
- Pemeriksaan otomatis bentuk tulisan belum tersedia; aplikasi tidak mengklaim dapat menilai akurasi goresan.


## v2.3.0 — Database Hiragana & Katakana
- Menambahkan database huruf dengan tab Hiragana dan Katakana.
- Kategori Gojūon (46), Dakuon & Handakuon (25), dan Yōon (33) untuk masing-masing sistem tulisan.
- Pencarian berdasarkan kana atau romaji, filter kategori, detail karakter, dan pelafalan melalui Japanese speech synthesis browser.
- Progres hafalan tersimpan lokal di perangkat.


## v2.3.1 — Kana database verification pass

- Dependency versions are pinned instead of using `latest`, reducing unexpected version changes during installation.
- Kana database contains 104 entries per script: 46 gojūon, 25 dakuon/handakuon, and 33 yōon.
- Hiragana and Katakana are presented in separate tabs with category filters, search, pronunciation via browser Japanese speech synthesis, and local learned-state tracking.
- Note: a production build could not be run in this environment because package registry access timed out. Run `npm install` and `npm run build` locally before deployment.


## Kana stroke-order animation attribution

Kana stroke-order SVG animations are loaded from the open-source
[AnimCJK project](https://github.com/parsimonhi/animCJK), directory `svgsJaKana`.
The upstream project provides Japanese Kana SVGs with stroke-by-stroke animation.
Please retain the upstream license and attribution when redistributing this app.
