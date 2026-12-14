# 07 — Prompt Playbook

Awali setiap sesi baru: "Baca AGENTS.md dan semua file di docs/ dulu. Konfirmasi dalam 3 kalimat apa yang akan kamu bangun."

## P1 Scaffold
"Buat proyek Vite 6 + React 19 + TypeScript + Tailwind v4 (@tailwindcss/vite) + Framer Motion sesuai 02-TECH-STACK.md. Definisikan token warna dan font dari 04 di `@theme` di src/index.css. Buat src/content.ts kosong bertipe. Jalankan typecheck dan build."

## P2 Kerangka dan hero
"Bangun header sticky dan hero sesuai 03 dan 04: tiket pesanan, judul, tagline, dua tombol. Lanyard belum. Gaya neo-brutalism halus: border 2px, bayangan keras, radius 10px. Dilarang semua hal di daftar Larangan 04."

## P3 Konten bagian riset sampai test
"Bangun bagian 01, 02, 03, 05 dari content.ts. Data yang belum ada tulis TODO, jangan mengarang. Laporkan semua TODO di akhir."

## P4 Emulator prototipe
"Bangun komponen emulator ponsel: layar dari public/screens/NN.png, hotspot dari content.ts, tombol sebelumnya/berikutnya, thumbnail nomor, toggle tampilkan hotspot, fallback bila gambar hilang. Peta hotspot: [tempel tabel 05]."

## P5 Lanyard
"Bangun kartu lanyard di hero: seret, lepas kembali ke posisi, klik membalik (belakang berisi NIM dan kelas). Pakai Framer Motion. Hormati prefers-reduced-motion."
Upgrade opsional: "Ganti dengan React Three Fiber + Rapier, pertahankan perilaku sama, sediakan fallback Framer Motion."

## P6 Audit desain
"Review seluruh UI terhadap 04-DESIGN-SYSTEM.md. Daftar setiap pelanggaran dengan file dan baris. Perbaiki yang jelas, tanyakan yang ambigu."

## P7 Responsif dan aksesibilitas
"Uji 375, 768, 1440 px. Perbaiki overflow, target sentuh di bawah 44px, kontras di bawah 4.5:1, alt yang kurang. Laporkan perubahan."

## P8 Rilis
"Siapkan deploy Vercel: meta SEO, og:image, favicon, README dengan screenshot. Jalankan build akhir dan laporkan ukuran bundle."

## Prompt koreksi cepat
- "Ini melanggar 04 bagian Larangan: [sebut]. Perbaiki dan cek elemen lain yang sama."
- "Jangan tambah dependency. Selesaikan dengan yang sudah ada."
- "Berikan file lengkap, bukan potongan."
