# FutsalLens AI

Landing page + prototype untuk **Sports Analytics SaaS** yang mengubah video futsal menjadi insight taktis.

## Fitur Utama
- **Match Center** (prototype)
- **Referee Center** (prototype)
- **Digital Player Passport** (prototype)
- Halaman **Landing**: hero, fitur, testimoni, roadmap, FAQ
- Halaman **Harga**: perbandingan paket

## Struktur Proyek
- `index.html` — Landing page utama
- `harga.html` — Halaman pricing
- `prototype/` — Halaman demo modul
- `assets/css/` — CSS (styles global + landing/pricing)
- `assets/js/` — JS (landing/pricing/dashboard)
- `assets/placeholder/` — Placeholder aset (SVG) untuk visual

## Cara Menjalankan
1. Jalankan via browser langsung (karena ini static page), atau
2. Jika menggunakan server lokal (mis. Laragon), pastikan folder ini diakses oleh webserver.

Contoh: buka `http://localhost/futsallens/` (sesuaikan host/port di Laragon).

## Catatan
- Form CTA di landing (`#kontak`) bersifat **front-end only** (tanpa backend). Tampilkan status sukses dan reset form.

## TODO
Lihat `TODO.md` untuk ringkasan progres.

