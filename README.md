# Validasi24

Validasi24 adalah prototipe web app untuk layanan **validasi produk digital dalam 24 jam**. Aplikasi membantu kreator dan penjual produk digital mengirim brief, memantau proses riset, menerima keputusan `GO`, `REVISE`, atau `NO-GO`, serta melihat bukti yang mendukung rekomendasi.

Proyek ini dibangun sebagai MVP frontend berdasarkan riset pasar Indonesia dan PRD yang tersedia di repository.

## Fitur

### Halaman publik

- Landing page layanan, metodologi VALIDATE-24, hasil laporan, dan harga beta.
- Tampilan responsif untuk desktop dan perangkat mobile.

### Dashboard pelanggan

- Ringkasan status dan target pengiriman laporan.
- *Decision rail* untuk memantau tahap pengerjaan.
- Form brief validasi bertahap.
- Pengaturan profil, kontak, notifikasi, dan privasi.
- Dropdown notifikasi dan menu akun.

### Dashboard admin

- Antrean order aktif dan kapasitas harian.
- Daftar bukti dengan pencarian dan filter.
- Pemeriksaan mutu interaktif sebelum laporan dikirim.
- Pengaturan analis, SLA, jam operasional, dan notifikasi.
- Akses admin dilindungi kode akses dan cookie sesi `httpOnly`.

## Teknologi

- Next.js 16 dengan App Router
- React 19
- TypeScript
- CSS responsif tanpa UI framework eksternal
- Lucide React untuk ikon
- ESLint

## Menjalankan secara lokal

Persyaratan: Node.js 20 atau lebih baru dan npm.

```bash
npm install
```

Salin konfigurasi environment:

```bash
cp .env.example .env.local
```

Pada Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Ganti nilai berikut dengan kredensial yang kuat:

```env
ADMIN_ACCESS_CODE=kode-admin-anda
ADMIN_SESSION_TOKEN=token-acak-panjang
```

Jalankan development server:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Route utama

| Route | Fungsi |
|---|---|
| `/` | Landing page |
| `/dashboard` | Dashboard pelanggan |
| `/dashboard/brief` | Form brief validasi |
| `/dashboard/settings` | Pengaturan pelanggan |
| `/admin/login` | Login admin |
| `/admin` | Operasional admin |
| `/admin/evidence` | Daftar bukti |
| `/admin/quality` | Pemeriksaan mutu |
| `/admin/settings` | Pengaturan admin |

Semua route `/admin/*`, selain halaman login, dilindungi oleh server proxy. Pengguna tanpa sesi admin akan dialihkan ke `/admin/login`.

## Pemeriksaan kualitas

```bash
npm run lint
npm run build
```

Untuk menjalankan hasil production build:

```bash
npm start
```

## Konfigurasi deployment

Tambahkan `ADMIN_ACCESS_CODE` dan `ADMIN_SESSION_TOKEN` ke environment variables platform hosting. Jangan memasukkan `.env.local` atau kredensial produksi ke Git.

Gunakan nilai acak yang panjang untuk `ADMIN_SESSION_TOKEN`. Deployment production harus menggunakan HTTPS agar cookie sesi dikirim secara aman.

## Status MVP

Saat ini aplikasi menggunakan data demo. Perubahan form dan pengaturan hanya disimpan selama halaman masih terbuka. Fitur berikut belum tersedia:

- database dan penyimpanan permanen;
- autentikasi pelanggan;
- akun admin berbasis database;
- payment gateway;
- upload dan pengiriman laporan PDF;
- email atau WhatsApp otomatis;
- integrasi riset AI dan antrean pekerjaan.

Pengunci admin saat ini cocok untuk MVP terbatas, tetapi aplikasi production sebaiknya menggunakan authentication provider, database pengguna, pembatasan percobaan login, dan audit log.

## Dokumentasi produk

- [PRD Next.js](./PRD_NEXTJS_VALIDASI24.md)
- [Riset validasi layanan](./Riset_Validasi_Layanan_Produk_Digital_Indonesia_2026_v2.md)

## Disclaimer

Validasi24 membantu mengurangi ketidakpastian berdasarkan data publik. Hasil riset tidak menjamin penjualan atau keberhasilan produk.
