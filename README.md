# Dapoer Mama Ami

Website etalase & katalog pre-order masakan vegetarian rumahan — Tangerang.
Tanpa bawang, bisa request 100% vegan atau pakai bawang.

## Teknologi

- **React 19 + Vite 8** — antarmuka (SPA)
- **Tailwind CSS v4** — styling
- **Firebase** — database (Firestore), login admin (Auth)
- **Cloudinary** — penyimpanan & optimasi otomatis foto
- **WhatsApp** — tombol pesan langsung ke admin

## Fitur Utama

- **Halaman publik** (`/`): banner status PO buka/tutup, katalog menu dengan pencarian & filter kategori/vegan, section kampanye musiman (hampers), galeri pesanan acara, kontak
- **Panel admin** (`/admin`, butuh login): atur status & info kloter PO, kelola menu + foto, kelola galeri acara, atur kampanye musiman

## Menjalankan di Lokal

Prasyarat: **Node.js 20.19+** (LTS terbaru disarankan) dan npm.

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Siapkan file `.env` di root proyek (lihat tabel berikut).
3. Jalankan mode pengembangan:

   ```bash
   npm run dev
   ```

   Website terbuka di `http://localhost:5173`.

## Variabel Lingkungan (`.env`)

| Variabel | Fungsi | Dari mana |
| --- | --- | --- |
| `VITE_FIREBASE_API_KEY` | Kunci API Firebase | Console Firebase → Project settings |
| `VITE_FIREBASE_AUTH_DOMAIN` | Domain auth | Console Firebase (otomatis `<projectId>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | ID proyek | Console Firebase |
| `VITE_FIREBASE_APP_ID` | ID aplikasi | Console Firebase → Project settings |
| `VITE_CLOUDINARY_CLOUD_NAME` | Nama cloud Cloudinary | Dashboard Cloudinary |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Preset upload (harus mode **unsigned**) | Cloudinary → Settings → Upload |

## Build Produksi

```bash
npm run build    # hasil di folder dist/
npm run preview  # uji hasil build di lokal
```

## Deployment (Firebase Hosting)

1. Pasang Firebase CLI (sekali saja):

   ```bash
   npm install -g firebase-tools
   ```

2. Login & inisialisasi hosting:

   ```bash
   firebase login
   firebase init hosting
   ```

   - Pilih proyek Firebase yang sama dengan `.env`
   - Public directory: **`dist`**
   - Configure as single-page app (rewrite URLs): **Yes** — penting agar route `/login` dan `/admin` tidak error 404 saat dibuka langsung

3. Bangun & unggah:

   ```bash
   npm run build
   firebase deploy
   ```

   Website live di `https://<projectId>.web.app`

> Catatan: nilai `.env` digabung ke dalam hasil build oleh Vite —
> pastikan `.env` ada saat menjalankan `npm run build`.

## Struktur Folder

```
index.html              # kerangka HTML + meta SEO
src/
  pages/                # Home (publik), Login, Admin
  components/           # Navbar, Hero, MenuCard, admin managers, dll.
  services/             # firebase.js (data), cloudinary.js (upload), whatsapp.js (link pesan)
  index.css             # token desain (warna, font, animasi)
```

## Dokumentasi

- [Panduan Penggunaan Admin](docs/PANDUAN-PENGGUNAAN.md) — cara harian mengelola website
- [PRD](docs/PRD.md) — kebutuhan produk
- [Arsitektur](docs/ARCHITECTURE.md) — gambaran teknis sistem
- [Alur Pengguna](docs/USER_FLOW.md) — perjalanan pengunjung & admin
- [Desain UI](docs/UI_DESIGN.md) — spesifikasi tampilan
- [Skema Database](docs/database_schema.md) — struktur data Firestore
