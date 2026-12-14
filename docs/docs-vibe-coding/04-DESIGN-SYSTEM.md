# 04 — Design System: Neo-brutalism Halus

Tegas dan punya sikap, tapi tidak kasar: border jelas, bayangan keras, sudut sedikit membulat.

## Token warna (satu-satunya warna yang boleh dipakai)
| Nama | Hex | Peran |
|---|---|---|
| ink | #17120E | Teks, border, bayangan (hitam kopi) |
| milk | #DCE6EE | Latar halaman |
| paper | #FFFDF8 | Permukaan kartu |
| caramel | #F0A92E | Aksen utama, tombol |
| mint | #8ED1B2 | Aksen positif/aktif |
| rose | #F2877C | Aksen peringatan, fokus |

## Tipografi
- Judul: Bricolage Grotesque, berat 800, tracking rapat
- Isi: Instrument Sans, 400–600
- Skala: 16 / 18 / 24 / 36 / 60 / 96 px. Panjang baris di bawah 70 karakter.

## Bentuk
- Border 2px ink. Radius 10px di semua elemen interaktif (bingkai ponsel boleh lebih bulat).
- Bayangan keras tanpa blur: kartu 5px 5px 0 ink, tombol 3px 3px 0 ink.
- Hover tombol: geser 2px ke arah bayangan, bayangan mengecil.
- Latar rata. Tanpa gradasi, tanpa glassmorphism, tanpa bayangan lembut.

## Satu momen tak terlupakan
Tiket pesanan dan kartu lanyard di hero. Bagian lain sengaja tenang.

## Larangan (anti AI-slop dan anti SaaS)
- Hero angka besar + gradasi + ikon tipis.
- Deretan kartu identik tanpa hierarki.
- Label huruf kapital berjarak di atas setiap judul.
- Panah "→" di akhir tombol, pemisah titik tengah, em dash di label.
- Animasi fade-slide-up di setiap bagian, hover mengambang di setiap kartu.
- Warna di luar token, font di luar dua keluarga, emoji sebagai ikon.
- Penomoran hanya untuk urutan nyata (01–05 Design Thinking sah).

## Gerak
Hanya yang menjawab aksi: drag, klik, hover, ganti layar. Hormati `prefers-reduced-motion`.

## Aksesibilitas
Fokus terlihat (outline rose 3px), kontras teks minimal 4.5:1, target sentuh minimal 44px, semua gambar beralt, tombol ikon beraria-label.
