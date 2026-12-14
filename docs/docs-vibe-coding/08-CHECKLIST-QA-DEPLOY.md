# 08 — Checklist QA dan Deploy

## Konten
- [ ] Tidak ada TODO atau teks contoh di tampilan
- [ ] Semua angka riset berasal dari datamu
- [ ] Nama, NIM, kelas, tautan sosial benar
- [ ] Ejaan dan sentence case konsisten

## Fungsi
- [ ] Anchor navigasi menuju bagian yang benar
- [ ] Embed FigJam dan Figma tampil (bukan kosong)
- [ ] Emulator melewati semua layar, hotspot sesuai tujuan
- [ ] Lanyard bisa diseret dan dibalik di mobile (sentuh) dan desktop

## Desain
- [ ] Hanya warna token dan dua font
- [ ] Tidak ada item di daftar Larangan 04
- [ ] Satu momen signature, bagian lain tenang

## Teknis
- [ ] `npm run typecheck` dan `npm run build` lolos
- [ ] Lighthouse performa dan aksesibilitas di atas 90
- [ ] Tampilan rapi di 375, 768, 1440 px
- [ ] Fokus keyboard terlihat, reduced-motion dihormati

## Deploy
- [ ] Push ke GitHub (repo publik, README berisi screenshot dan perintah)
- [ ] Import ke Vercel, framework Vite, build `npm run build`, output `dist`
- [ ] Buka URL publik di ponsel lain
- [ ] Tambahkan URL ke CV, LinkedIn, dan deskripsi repo
