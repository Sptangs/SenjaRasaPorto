import almondCroissantImg from '../assets/senja-rasa/almond-croissant.png'
import briocheTruffleImg from '../assets/senja-rasa/brioche-truffle-egg.png'
import esKopiSenjaImg from '../assets/senja-rasa/es-kopi-susu-senja.png'
import nasiGorengSenjaImg from '../assets/senja-rasa/nasi-goreng-senja.png'
import promoDiskonImg from '../assets/senja-rasa/promo-diskon-kilat.png'
import promoKopiSusuImg from '../assets/senja-rasa/promo-kopi-susu.png'
import senjaRasaLogoImg from '../assets/senja-rasa/senja-rasa-logo.png'
import ujiMatchaImg from '../assets/senja-rasa/uji-matcha-latte.png'

export const PROFILE = {
  name: 'Nama Anda',
  brand: 'nama.design',
  role: 'UI/UX Designer & Frontend Developer',
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi UI/UX & Frontend',
  headline: 'Merancang pengalaman digital dari riset, wireframe, hingga kode produksi.',
  subheadline:
    'Portofolio ini menampilkan studi kasus UI/UX Senja Rasa beserta sistem desain dan implementasi antarmuka interaktif berbasis React, Vite, dan Tailwind CSS.',
  about:
    'Saya menggabungkan pemikiran desain berbasis masalah pengguna dengan kemampuan implementasi frontend modern. Setiap proyek dimulai dari user story, alur pengguna, wireframe low-fidelity, UI Kit yang konsisten, hingga prototipe high-fidelity.',
  email: 'emailanda@example.com',
  resumeUrl: '#contact',
  stats: [
    { label: 'Studi Kasus Utama', value: 'Senja Rasa' },
    { label: 'Layar Hi-Fi & Lo-Fi', value: '30+ Screens' },
    { label: 'Fokus Keahlian', value: 'UI/UX & React' },
  ],
}

export const NAV_LINKS = [
  { label: 'Studi Kasus', href: '#case-study' },
  { label: 'Tentang', href: '#about' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Kontak', href: '#contact' },
]

export const SKILL_GROUPS = [
  {
    category: 'UI/UX Design',
    items: [
      'Figma & Auto Layout',
      'User Story & User Flow',
      'Low-Fi Wireframing',
      'High-Fi Prototyping',
      'Design System / UI Kit',
    ],
  },
  {
    category: 'Frontend Development',
    items: ['React', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    category: 'Proses & Tools',
    items: ['Design Handoff', 'Usability Thinking', 'Git & GitHub', 'Micro-interactions'],
  },
]

export const SENJA_RASA_CASE_STUDY = {
  title: 'Senja Rasa — UX Research (FigJam) hingga UI Prototype',
  tagline: 'End-to-End UI/UX Case Study • Riset Pengguna, How Might We, Wireframe & Hi-Fi',
  figmaUrl:
    'https://www.figma.com/design/Q4B8ALqoh1ex4om2JnZOub/Untitled?node-id=0-1&p=f&t=iWHCmhyYaRzG2Ul8-0',
  figjamUrl:
    'https://www.figma.com/board/ReEVMA7MgnRFQDprIXaJEV/YUDI-KOS?node-id=0-1&t=Mfp0NUCuWXsZC0ro-1',
  logo: senjaRasaLogoImg,
  promoImages: {
    kopiSusu: promoKopiSusuImg,
    diskonKilat: promoDiskonImg,
  },
  userStory:
    'Sebagai pengguna saya ingin menemukan menu makanan dengan cepat berdasarkan budget dan melihat rincian biaya yang transparan agar saya bisa memesan makanan dengan mudah tanpa pusing memilih atau terjebak biaya tersembunyi.',
  highlights: [
    {
      title: 'Masalah Utama',
      text: 'Pengunjung kafe sering bingung memilih menu sesuai budget dan baru melihat biaya tambahan saat di kasir.',
    },
    {
      title: 'Solusi Desain',
      text: 'Scan QR meja instan, filter rentang harga (Rp 15rb–75rb), kustomisasi pesanan, serta rincian subtotal + service charge 5% sebelum bayar.',
    },
    {
      title: 'Cakupan Figma',
      text: 'User Story, User Flow, 15+ layar Low-Fidelity, UI Kit lengkap, dan 18+ layar High-Fidelity termasuk state sukses & gagal.',
    },
  ],
  flowSteps: [
    { id: 'scan', label: '1. Scan QR' },
    { id: 'home', label: '2. Beranda' },
    { id: 'filter', label: '3. Filter Budget' },
    { id: 'detail', label: '4. Detail Menu' },
    { id: 'cart', label: '5. Keranjang & Checkout' },
    { id: 'qris', label: '6. QRIS & Status' },
  ],
  palette: [
    { name: 'P-100 Cream', hex: '#FDF8F5', light: true },
    { name: 'P-400 Peach', hex: '#EBB495', light: true },
    { name: 'P-500 Primary', hex: '#C86532', light: false },
    { name: 'P-600 CTA', hex: '#882C05', light: false },
    { name: 'P-900 Espresso', hex: '#3D1707', light: false },
    { name: 'A-600 Emerald', hex: '#00563A', light: false },
  ],
  payments: ['QRIS', 'GoPay', 'OVO', 'DANA', 'ShopeePay', 'BCA', 'Mandiri'],
  research: {
    participants: [
      {
        name: 'Alvantrino Zeva (Nino)',
        role: 'Mahasiswa, 20 thn • Surabaya',
        insight:
          'Pesan lewat aplikasi 2–4x seminggu saat sibuk/mager, tapi bingung karena terlalu banyak pilihan menu & syarat promo rumit.',
      },
      {
        name: 'Firman',
        role: 'Driver Online, 30 thn • Ponorogo',
        insight:
          'Lebih memilih beli langsung ke warung karena ongkir & biaya layanan tidak transparan serta estimasi waktu sering meleset.',
      },
      {
        name: 'Nabil',
        role: 'Penjual Kebab, 20 thn • Ponorogo',
        insight:
          'Sangat memperhatikan kehalalan & kebersihan, serta terganggu oleh foto menu/konten AI yang berbeda jauh dari aslinya.',
      },
      {
        name: 'Heni Purnama',
        role: 'Ibu Rumah Tangga, 50 thn • Magetan',
        insight:
          'Jarang memakai aplikasi sendiri karena ukuran tulisan terasa kecil dan kurang terbiasa dengan fitur yang rumit.',
      },
    ],
    affinityCategories: [
      'Accessibility & UI Design',
      'Payment & Transaction',
      'Service Efficiency',
      'User Experience & Familiarity',
      'Safety, Trust & Attitude',
    ],
    howMightWe: [
      {
        id: 'hmw-1',
        tag: 'Transparansi Biaya & Promo',
        question:
          'How might we menyajikan total biaya bersih dan menyederhanakan mekanisme promo secara transparan sejak awal pencarian agar pengguna tidak merasa terjebak biaya tersembunyi?',
        ideas: [
          'Tampilkan "Harga All-In" (makanan + biaya layanan) langsung pada kartu resto di halaman awal.',
          'Buat fitur "Auto-Apply Best Voucher" yang otomatis memasangkan diskon terbesar tanpa syarat rumit.',
          'Berikan rincian komponen biaya yang jujur dan dapat di-expand di halaman menu.',
        ],
      },
      {
        id: 'hmw-2',
        tag: 'Kualitas, Visual & Kebersihan',
        question:
          'How might we memberikan kepastian kualitas makanan, akurasi visual menu, dan kejelasan standar kebersihan resto untuk menjaga kepercayaan penuh pengguna?',
        ideas: [
          'Terapkan fitur "Foto Asli Pembeli" di samping foto resmi menu untuk menggantikan visual AI/iklan berlebihan.',
          'Tampilkan badge verifikasi "Sertifikasi Halal & Standar Kebersihan" yang jelas di profil restoran.',
          'Terapkan indikator "Garansi Makanan Hangat & Kemasan Segel Aman" serta estimasi live tracking lebih presisi.',
        ],
      },
      {
        id: 'hmw-3',
        tag: 'Antarmuka Sederhana & Bebas Choice Overload',
        question:
          'How might we menyederhanakan antarmuka dan sistem pencarian aplikasi agar mudah digunakan oleh pengguna pemula/lansia serta bebas dari choice overload?',
        ideas: [
          'Buat "Mode Tampilan Sederhana" (Simple Mode) dengan opsi ukuran teks besar dan tombol lebih luas.',
          'Tambahkan filter cepat "Bingung Pilih? Rekomendasikan!" yang menampilkan 3 menu paling populer.',
          'Pengelompokan menu berdasarkan "Kategori Budget" dan pangkas checkout maksimal 3 langkah cepat.',
        ],
      },
      {
        id: 'hmw-4',
        tag: 'Kepraktisan Instan & Retensi',
        question:
          'How might we memberikan nilai tambah dan kepraktisan instan agar aplikasi tetap menjadi pilihan utama pengguna tanpa bergantung pada perang harga?',
        ideas: [
          'Sediakan fitur "Pesan Lauk Cepat" (Quick Order 1-Klik) untuk kondisi darurat saat tidak sempat masak.',
          'Prioritaskan rekomendasi "Resto Terdekat Kilat" dengan estimasi pengiriman di bawah 15–20 menit.',
          'Terapkan program "Semakin Sering Pesan, Semakin Hemat" di setiap transaksi.',
        ],
      },
    ],
    priorities: {
      quickWins: [
        'Tampilkan rincian total biaya sejak halaman menu',
        'Ringkas syarat voucher menjadi satu kalimat jelas',
        'Tambah filter "Terdekat" & estimasi waktu tiba jelas',
      ],
      majorProjects: [
        'Filter pencarian cerdas (harga, jarak, rating)',
        'Mode tampilan sederhana untuk pengguna baru/lansia',
        'Foto menu dari ulasan pembeli & pembanding total harga',
      ],
    },
  },
  menuItems: [
    {
      id: 'kopi-senja',
      name: 'Es Kopi Susu Senja',
      category: 'Kopi Favorit',
      price: 25000,
      rating: '4.9',
      reviews: '240+',
      prepTime: '5 mnt',
      badge: 'BEST SELLER',
      tag: 'House Blend Arabica',
      description:
        'Perpaduan khas espresso house blend Arabika Gayo yang dipanggang medium-dark, susu segar creamy, dan gula aren organik pilihan.',
      image: esKopiSenjaImg,
    },
    {
      id: 'brioche-truffle',
      name: 'Brioche Truffle Egg',
      category: 'Makanan',
      price: 42000,
      rating: '4.8',
      reviews: '130+',
      prepTime: '12 mnt',
      badge: 'CHEF PICK',
      tag: 'Warm Kitchen',
      description:
        'Roti brioche panggang mentega dengan telur orak-arik lembut beraroma truffle oil dan taburan chives segar.',
      image: briocheTruffleImg,
    },
    {
      id: 'uji-matcha',
      name: 'Uji Matcha Latte',
      category: 'Non-Coffee',
      price: 32000,
      rating: '4.9',
      reviews: '185+',
      prepTime: '4 mnt',
      badge: 'FAVORIT',
      tag: 'Ceremonial Grade',
      description:
        'Matcha asli Uji Jepang dikocok dengan susu segar dingin, menghasilkan rasa umami yang seimbang dan lembut.',
      image: ujiMatchaImg,
    },
    {
      id: 'almond-croissant',
      name: 'Almond Croissant',
      category: 'Camilan',
      price: 28000,
      rating: '4.7',
      reviews: '95+',
      prepTime: '3 mnt',
      badge: 'FRESH BAKED',
      tag: 'French Butter',
      description:
        'Croissant renyah berlapis dengan isian krim almond manis dan taburan kacang almond panggang.',
      image: almondCroissantImg,
    },
    {
      id: 'nasi-goreng-senja',
      name: 'Nasi Goreng Senja',
      category: 'Makanan',
      price: 39000,
      rating: '4.8',
      reviews: '160+',
      prepTime: '10 mnt',
      badge: 'BEST SELLER',
      tag: 'Telur Mata Sapi',
      description:
        'Nasi goreng rempah khas Senja Rasa disajikan hangat dengan telur mata sapi, acar segar, dan kerupuk.',
      image: nasiGorengSenjaImg,
    },
  ],
}

export const PROJECT_CATEGORIES = [
  'Semua',
  'UI/UX Case Study',
  'UX Research',
  'Design System',
]

export const PROJECTS = [
  {
    id: 'senja-rasa',
    title: 'Senja Rasa — QR Dine-In App',
    category: 'UI/UX Case Study',
    description:
      'Desain end-to-end pemesanan meja kafe via QR Code dengan filter budget, kustomisasi menu, rincian biaya transparan, dan pembayaran QRIS.',
    tech: ['Figma', 'UI Kit', 'Wireframe', 'Hi-Fi Prototype'],
    demoUrl: '#case-study',
    repoUrl: SENJA_RASA_CASE_STUDY.figmaUrl,
    image: promoKopiSusuImg,
    isFeatured: true,
  },
  {
    id: 'yudi-kos-research',
    title: 'Food Ordering UX Research (FigJam)',
    category: 'UX Research',
    description:
      'Riset 4 narasumber, User Persona, Journey Map, Affinity Diagram, 4 pilar How Might We, serta matriks Prioritization Idea (Impact vs Effort).',
    tech: ['FigJam', 'How Might We', 'Affinity Diagram', 'Journey Map'],
    demoUrl: '#case-study',
    repoUrl: SENJA_RASA_CASE_STUDY.figjamUrl,
    image: ujiMatchaImg,
    isFeatured: false,
  },
  {
    id: 'senja-ui-kit',
    title: 'Senja Rasa Design System',
    category: 'Design System',
    description:
      'Sistem warna Primary Terracotta, skala Neutral & Semantic Accent, tipografi Plus Jakarta Sans, komponen form, kartu menu, dan ikonografi.',
    tech: ['Design Tokens', 'Typography', 'Components'],
    demoUrl: '#case-study',
    repoUrl: SENJA_RASA_CASE_STUDY.figmaUrl,
    image: esKopiSenjaImg,
    isFeatured: false,
  },
]

export const EXPERIENCES = [
  {
    period: '2026 — Sekarang',
    title: 'UI/UX Designer & Frontend Developer',
    place: 'Proyek Mandiri & Eksplorasi Produk',
    summary:
      'Merancang studi kasus produk digital seperti Senja Rasa mulai dari user story, user flow, wireframe low-fidelity, UI Kit, hingga menerjemahkannya ke React + Tailwind CSS.',
  },
  {
    period: '2024 — 2025',
    title: 'Web & UI Design Enthusiast',
    place: 'Proyek Kolaborasi & Freelance',
    summary:
      'Membangun desain antarmuka responsif di Figma serta prototipe interaktif yang fokus pada kejelasan alur pengguna dan kemudahan navigasi.',
  },
]

export const SOCIALS = [
  { name: 'Figma UI', url: SENJA_RASA_CASE_STUDY.figmaUrl, handle: 'Senja Rasa UI' },
  { name: 'FigJam Research', url: SENJA_RASA_CASE_STUDY.figjamUrl, handle: 'YUDI-KOS Board' },
  { name: 'GitHub', url: 'https://github.com', handle: '@username' },
  { name: 'LinkedIn', url: 'https://linkedin.com', handle: 'in/username' },
]
