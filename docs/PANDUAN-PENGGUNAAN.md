# Panduan Penggunaan — Panel Admin Dapoer Mama Ami

Panduan harian mengelola website. Untuk alur pengunjung, lihat
[USER_FLOW.md](USER_FLOW.md).

## Masuk ke Panel

1. Buka `/login`
2. Masukkan email & kata sandi admin (akun dibuat sekali di Console Firebase → Authentication → Users)
3. Gagal masuk berulang kali? Tunggu beberapa menit (proteksi Firebase) lalu coba lagi.

## Tab 1 — Status PO

Mengatur papan status di halaman depan.

- **Status PO**: `BUKA` menampilkan banner hijau + tombol lihat menu; `TUTUP` menampilkan banner "kloter tutup" + tombol "kabari saya saat PO buka"
- **Judul Kloter / Tanggal Pengiriman / Kuota**: teks info yang tampil di banner
- **Nomor WhatsApp**: tujuan semua tombol pesan (format `62...`, tanpa `+`)
- **Kampanye Musiman** (mis. Hampers Natal):
  - Isi nama + tanggal mulai & akhir, lalu klik **Simpan Perubahan**
  - Section merah hanya tampil jika **hari ini berada di antara kedua tanggal**
  - Kosongkan nama atau tanggal untuk menyembunyikan section

Klik **Simpan Perubahan** setelah mengisi apa pun di tab ini — halaman depan langsung diperbarui.

## Tab 2 — Kelola Menu

**Tambah menu:** klik **"+ Tambah Menu Baru"**, lalu isi:

- **Nama** menu (wajib)
- **Kategori** — pilih dari daftar atau ketik kategori baru
- **Harga** — angka bulat tanpa titik/koma, mis. `35000`
- **Deskripsi** singkat
- **Label diet** (centang yang sesuai)
- Tombol geser **"Ikut PO"** — menu apa pun tetap tampil di katalog; tombol ini hanya mengubah tulisan tombol pesannya: "Ikut PO via WhatsApp" (aktif) atau "Tanya Jadwal Menu Ini" (nonaktif)

**Upload foto:** klik **"Pilih foto"** → pilih file (JPG/PNG/WebP, maks 5 MB). Foto langsung terunggah ke Cloudinary — tunggu pratinjau muncul, baru klik **Simpan**.

**Kelola menu yang ada:**

- Tombol pensil = edit
- Ikon tong sampah = hapus (muncul konfirmasi dulu, tidak bisa dibatalkan)

**Khusus hampers:** isi kategori **`Hampers Natal`** persis (huruf besar-kecil harus sama) agar menu muncul di section kampanye di halaman depan.

## Tab 3 — Galeri Acara

Tambah/edit dokumentasi pesanan acara & nasi kotak: judul, deskripsi, harga mulai per kotak, info minimal order, dan foto (cara upload sama dengan menu).

## Masalah Umum

| Gejala | Penyebab & Solusi |
| --- | --- |
| Foto gagal terunggah | Preset Cloudinary belum mode **unsigned** (cek Cloudinary → Settings → Upload presets), atau file lebih dari 5 MB / bukan JPG-PNG-WebP |
| Hampers tidak muncul di halaman depan | Kategori tidak persis `Hampers Natal`, atau tanggal kampanye belum mulai / sudah lewat, atau nama kampanye kosong |
| Banner PO tidak berubah | Pastikan sudah klik **Simpan Perubahan** dan pesan suksesnya muncul |
| Menu tidak muncul di katalog | Cek filter kategori, filter "Bisa Request Vegan", atau kata pencarian yang sedang aktif — lalu reset |
