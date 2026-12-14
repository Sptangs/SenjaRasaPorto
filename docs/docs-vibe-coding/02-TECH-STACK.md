# 02 — Tech Stack

Disamakan dengan repo referensi (masak-O), dengan satu pilihan tambahan di bagian lanyard.

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | React 19 + TypeScript | Sama dengan referensi, aman tipe |
| Build tool | Vite 6 | Cepat, deploy statis mudah |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, token lewat `@theme`) | Token desain satu tempat |
| Animasi | Framer Motion | Drag, spring, transisi respons aksi |
| 3D (opsional) | Three.js, React Three Fiber, Drei, Rapier | Lanyard fisika seperti referensi |
| Desain/riset | Figma, FigJam | Sumber aset |
| Hosting | Vercel | Gratis, otomatis dari GitHub |

## Versi pasti (kunci di package.json)
react ^19, react-dom ^19, typescript ^5.7, vite ^6, tailwindcss ^4, @tailwindcss/vite ^4, @vitejs/plugin-react ^4, framer-motion ^12.
Untuk 3D: three, @react-three/fiber, @react-three/drei, @react-three/rapier (pasang hanya jika mengerjakan tahap lanyard 3D).

## Perintah
```
npm install
npm run dev
npm run typecheck   # tsc --noEmit
npm run build
```

## Aturan
- Tanpa state manager (Redux dll). `useState` cukup.
- Tanpa library UI (MUI, shadcn, Chakra). Komponen ditulis sendiri agar gayanya konsisten.
- Tanpa router. Satu halaman dengan anchor.
- Semua konten di satu file `src/content.ts`, bukan tersebar di JSX.
- Embed Figma: `https://www.figma.com/embed?embed_host=share&url=<URL-ter-encode>`. File harus "anyone with the link can view".
- Font lewat Google Fonts: pilih maksimal dua keluarga.
