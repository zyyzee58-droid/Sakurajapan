# JAPAN WORK ACADEMY

Aplikasi belajar bahasa Jepang berbasis React + Vite dengan dukungan PWA.

## Fitur pada starter project
- Dashboard belajar dan ringkasan progres.
- Delapan kategori: Hiragana, Katakana, Kotoba, Bunpou, Kanji, Kaiwa, Dokkai, dan Henkan.
- Halaman materi dan contoh pelajaran awal.
- Kuis pilihan ganda dengan penilaian.
- Latihan menulis karakter dan menyusun kalimat.
- Progres tersimpan di `localStorage` pada perangkat pengguna.
- Manifest PWA dan service worker untuk cache aset serta akses offline setelah kunjungan pertama.
- Layout responsif untuk desktop dan ponsel.

## Menjalankan di komputer

Pastikan Node.js versi 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Membuat build produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Deploy ke Vercel
1. Ekstrak ZIP dan unggah folder proyek ke repository GitHub.
2. Impor repository tersebut di Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. Gunakan HTTPS agar instalasi PWA dan service worker dapat berfungsi.

## Catatan pengembangan
Ini adalah fondasi aplikasi yang sudah memiliki navigasi, interaksi latihan, penyimpanan progres lokal, dan konfigurasi PWA. Materi bahasa Jepang yang disertakan masih berupa konten contoh awal, bukan kurikulum lengkap JLPT. Fitur akun cloud/sinkronisasi antarperangkat, audio native, penilaian tulisan tangan, dan CMS admin belum diimplementasikan.
