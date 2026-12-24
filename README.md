# Mas Chalil Quran Learning

Platform web belajar membaca Al-Qur'an lengkap, ceria, bertahap, dan interaktif (riwayat **Hafs 'an Ashim**), cocok untuk anak-anak, remaja, maupun orang dewasa.

## Fitur Utama
- **Pengenalan Huruf (6 Tahap Ceria)** — visual warna-warni ramah anak tanpa suara otomatis/musik, lengkap dengan pelacakan bintang bacaan.
- **Kurikulum Bertahap Level 1–7** — Huruf Hijaiyah, Belajar Harakat, Menyambung Huruf, Mad & Panjang Pendek, Ilmu Tajwid Lengkap, Makharijul Huruf & Sifat Huruf, serta Mushaf Digital Juz Amma & Al-Fatihah.
- **Audio Qari Resmi** — terhubung langsung ke API publik HTTPS (`api.alquran.cloud` dengan cadangan otomatis `equran.id`) untuk teks Utsmani, terjemahan Indonesia, dan tilawah Syaikh Mishary Rashid Alafasy.
- **27 Game Edukasi Tanpa Musik** — termasuk 8 variasi game **Tebak Huruf Hijaiyah**.
- **Kuis, Ujian & Sertifikat** — evaluasi per level dengan sertifikat penyelesaian yang bisa dicetak/disimpan sebagai PDF.
- **Kustomisasi Nama & Warna Tema** — pembeli/lembaga dapat mengubah nama aplikasi, subjudul, slogan, dan memilih 6 palet warna tema (mode terang & gelap), dengan label kecil **Mas Chalil** tetap di pojok kiri bawah sebagai penanda karya asli.
- **Ustadz AI (Opsional)** — asisten belajar mengaji berbasis server (`server.ts` + `GEMINI_API_KEY`).

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

Salin `.env.example` menjadi `.env` jika ingin mengaktifkan fitur **Ustadz AI** di server lokal:
```env
GEMINI_API_KEY="kunci_api_anda"
```

## Build & Deploy ke Vercel
Proyek ini sudah dilengkapi `vercel.json` untuk pengalihan rute SPA dan header keamanan:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

> **Catatan:** Seluruh menu belajar, Mushaf & audio qari, 27 game, kuis, sertifikat, kustomisasi nama/warna, dan progres lokal berjalan penuh di hosting statis Vercel. Fitur **Ustadz AI** membutuhkan server Node.js aktif (`npm start`).
