# 05 — Aset Figma dan FigJam

## Sebelum mulai
1. Figma dan FigJam: Share, set "Anyone with the link can view". Tanpa ini embed tampil kosong.
2. Rapikan frame: satu layar = satu frame, ukuran sama (misal 393×852).

## Export layar prototipe
- Pilih semua frame layar, Export, PNG, 2x.
- Ganti nama berurutan sesuai alur: `01.png`, `02.png`, ... `NN.png`.
- Simpan di `public/screens/`.

## Peta hotspot
Buat tabel ini dan berikan ke agent. Koordinat dalam persen terhadap lebar/tinggi layar.

| Layar | Elemen | x | y | lebar | tinggi | Tujuan |
|---|---|---|---|---|---|---|
| 01 | Tombol "Mulai pesan" | 8 | 82 | 84 | 8 | 02 |
| ... | | | | | | |

Cara hitung: x = (posisi kiri elemen / lebar frame) × 100. Sama untuk y, lebar, tinggi.

## Gambar bagian riset dan ideate
Export Crazy 8's, low-fi, user flow, IA, UI kit sebagai PNG ke `public/images/` dengan nama deskriptif (`user-flow.png`, `ui-kit.png`).

## Foto usability test
Wajah peserta: minta izin atau buramkan. Simpan di `public/images/test-01.jpg`.

## Optimasi
PNG layar di bawah 300 KB tiap file bila bisa (TinyPNG/Squoosh). Gunakan WebP untuk foto.
