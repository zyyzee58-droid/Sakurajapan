# Sakurajapan v1.3.0

PWA pembelajaran bahasa Jepang berbasis React + Vite.

## Perubahan v1.2.0
- Memperbaiki posisi logo pada layar pengaturan awal agar tidak terpotong/tertindih.
- Menambahkan logo timbul dengan efek bevel dan bayangan berlapis.
- Memperhalus kartu, tombol, ikon, dan panel dengan kedalaman 3D yang lebih natural.
- Memperkaya latar gradasi musim gugur dan efek cahaya.
- Memperbaiki jarak dan responsivitas panel pengaturan pada layar kecil.
- Mengganti metadata dan judul browser menjadi Sakurajapan.

## Menjalankan lokal
```bash
npm install
npm run dev
```

## Build produksi
```bash
npm run build
```

Deploy ke Vercel melalui repository GitHub seperti sebelumnya.

## Pembaruan v1.3.0
- Menambahkan efek suara klik bernuansa kristal yang dibuat secara lokal menggunakan Web Audio API.
- Menambahkan kontrol aktif/nonaktif dan volume efek suara; preferensi tersimpan pada perangkat.
- Memperhalus kedalaman kartu, ikon, navigasi, respons hover, dan suasana 3D.
- Menghormati preferensi reduced-motion sistem.
- Tidak memakai file audio eksternal sehingga ukuran aplikasi tetap ringan.

## Pembaruan v1.4.0
- Latar lanskap berlapis dengan kedalaman visual untuk nuansa 3D.
- Tema Sakura menampilkan kelopak bunga, tema Musim Gugur menampilkan daun.
- Kartu modul, navigasi, dan panel dibuat lebih dimensional dan responsif.
- Mempertahankan efek suara klik dan kontrol volume dari v1.3.


## v1.5.0 — Penyesuaian berdasarkan video referensi
- Tata letak desktop diperlebar menjadi sekitar 900 px agar panel dan kartu memiliki proporsi seperti rekaman.
- Kartu pembelajaran diperbesar dengan hierarki tipografi, ikon, jarak, dan kedalaman yang lebih jelas.
- Lanskap pegunungan berlapis kini membentang di bagian bawah layar dengan langit gradien penuh.
- Tema Sakura dan Musim Gugur memakai warna lanskap yang berbeda.
- Navigasi bawah dan panel langkah diperbesar agar lebih dekat dengan komposisi referensi.
- Efek suara klik dan pengaturan suara dari versi sebelumnya dipertahankan.


## v1.6.0 – Tampilan Bab
- Halaman Bab disusun ulang mengikuti referensi visual: banner “10 Langkah ke Jepang”, indikator 10 langkah, ringkasan progres Kotoba/Bunpou/Kanji, dan grid modul dua kolom.
- Header merek disembunyikan pada halaman Bab agar komposisi lebih dekat dengan referensi.
- Kartu modul diperbesar dan diberi kedalaman bayangan serta aksen warna.


## v1.7 — Detail halaman setiap materi

- Setiap kategori (Hiragana & Katakana, Kotoba, Bunpou, Kanji, Kaiwa, Ulangan, JFT-Basic, SSW, Mensetsu Job, dan Persiapan ke Jepang) memiliki halaman detail dengan susunan konsisten: hero, statistik, tombol mulai belajar, progres, kartu Belajar, kartu Latihan & Game, progres/sertifikat, dan petunjuk.
- Warna panel, aksen, progres, dan tombol mengikuti tema Sakura atau Musim Gugur yang dipilih pengguna.
- Kartu yang tersedia mengarahkan ke pelajaran, kuis, latihan menulis, susun kalimat, atau memberi pemberitahuan untuk materi yang belum tersedia.
- Pengaturan tema dan progres tetap disimpan secara lokal pada perangkat.

Build belum diverifikasi di lingkungan ini karena proses instalasi dependensi mengalami timeout. Jalankan `npm install` lalu `npm run build` sebelum deploy.
