# AGENTS.md — Aturan Kerja AI Agent

Berlaku untuk Claude Code, Cursor, Copilot, dan agent lain. Baca ini dan semua file di `docs/` sebelum mengubah apa pun.

## Proyek
Website portofolio studi kasus UI/UX aplikasi pemesanan coffee shop. Pemilik: Septian, NIM 254311014, 2A TRPL, Politeknik Negeri Madiun. UI berbahasa Indonesia.
Struktur dan stack mengikuti github.com/Bangkitcahyalinuwih/masak-O. Desain visual dan aset adalah milik Septian. Jangan menyalin teks, gambar, atau aset dari repo referensi.

## Sumber kebenaran
- Stack: docs/02-TECH-STACK.md (jangan ganti tanpa izin)
- Halaman dan konten: docs/03-STRUKTUR-HALAMAN.md
- Gaya: docs/04-DESIGN-SYSTEM.md (termasuk daftar Larangan)
- Aset: docs/05-ASET-FIGMA.md
- Semua teks dan data: `src/content.ts`, bukan di JSX

## Aturan
1. Satu perubahan per langkah. Setelah itu jalankan `npm run typecheck && npm run build`. Jangan lanjut kalau gagal.
2. Jangan mengarang data riset, angka, nama, atau kutipan. Tulis `TODO` dan laporkan.
3. Jangan menambah dependency tanpa alasan tertulis.
4. Berikan file lengkap siap pakai, penjelasan singkat.
5. Hanya warna token dan dua font yang ditentukan.
6. Di akhir setiap tugas, laporkan masalah yang kamu temukan sendiri: kontras, overflow, link rusak, TODO tersisa, aset hilang.
7. Kalau instruksi bertentangan dengan dokumen, tanyakan, jangan pilih diam-diam.

## Selesai berarti
Build lolos, rapi di 375 dan 1440 px, emulator melewati semua layar, tidak ada TODO di tampilan.
