# 06 — Alur Pengerjaan

| Tahap | Kerjaan | Output | Selesai bila |
|---|---|---|---|
| 0. Persiapan | Isi 01 dan 03, siapkan aset 05 | Dokumen terisi, PNG siap | Tidak ada `[ISI]` tersisa |
| 1. Scaffold | Vite + React + TS + Tailwind v4, token warna dan font | Proyek jalan di localhost | `npm run build` lolos |
| 2. Kerangka | Header, hero statis, 5 bagian kosong dengan judul | Halaman bisa discroll | Navigasi anchor jalan |
| 3. Konten | Isi `content.ts`, bangun bagian 01, 02, 03, 05 | Semua teks dan tabel tampil | Tidak ada TODO di UI |
| 4. Prototipe | Emulator ponsel + hotspot | Semua layar bisa dilalui | Alur utama lengkap diklik |
| 5. Signature | Tiket + lanyard di hero | Interaksi halus | Jalan di mobile dan desktop |
| 6. Polish | Responsif, aksesibilitas, performa | Lighthouse > 90 | Checklist 08 hijau |
| 7. Rilis | Push GitHub, deploy Vercel, README | URL publik | Link bisa dibuka orang lain |

## Prinsip kerja dengan agent
- Satu tahap per sesi. Mulai sesi baru dengan "Baca AGENTS.md dan docs/".
- Commit setiap tahap selesai. Pesan commit berisi apa yang berubah.
- Tinjau hasil di browser sebelum minta langkah berikutnya.
- Kalau agent menyimpang dari design system, koreksi langsung dengan menunjuk bagian 04.

## Estimasi
Persiapan 1 hari, tahap 1–5 sekitar 2–3 hari, polish dan rilis 1 hari.
