import logo from './assets/senja-rasa/senja-rasa-logo.png'
import promoKopi from './assets/senja-rasa/promo-kopi-susu.png'
import promoDiskon from './assets/senja-rasa/promo-diskon-kilat.png'
import kopi from './assets/senja-rasa/es-kopi-susu-senja.png'
import matcha from './assets/senja-rasa/uji-matcha-latte.png'
import brioche from './assets/senja-rasa/brioche-truffle-egg.png'
import almond from './assets/senja-rasa/almond-croissant.png'
import nasiSenja from './assets/senja-rasa/nasi-goreng-senja.png'
import lowFidelityImage from './assets/senja-rasa/low-fidelity-rapi.png'
import uiKitImage from './assets/senja-rasa/ui-kit-rapi.png'
import userFlowImage from './assets/senja-rasa/user-flow.jpeg'

export const profile = {
  name: 'Septian',
  nim: '254311014',
  kelas: '3A TRPL',
  campus: 'Politeknik Negeri Madiun',
  role: 'UI/UX Designer & Researcher',
  appName: 'Senja Rasa',
  tagline: 'Pesan kopi dari meja, bayar tanpa antre.',
  description:
    'Studi kasus end-to-end aplikasi pemesanan meja coffee shop melalui QR code, dari riset pengguna hingga prototipe high-fidelity.',
  problem:
    'Pengunjung kafe sering kesulitan memilih menu sesuai anggaran dan baru melihat biaya tambahan saat di kasir.',
  projectDuration: 'Belum dicatat',
  projectTools: ['Figma', 'FigJam'],
  userStory:
    'Sebagai pengguna saya ingin menemukan menu makanan dengan cepat berdasarkan budget dan melihat rincian biaya yang transparan agar saya bisa memesan makanan dengan mudah tanpa pusing memilih atau terjebak biaya tersembunyi.',
  solution:
    'Scan QR meja instan, filter rentang harga Rp15.000–Rp75.000, kustomisasi pesanan, serta rincian subtotal dan service charge 5% sebelum bayar.',
  designScope:
    'User Story, User Flow, 15+ layar Low-Fidelity, UI Kit, dan 18+ layar High-Fidelity termasuk state sukses dan gagal.',
}

export const brandLogo = logo
export const lowFidelityImageUrl = lowFidelityImage
export const uiKitImageUrl = uiKitImage
export const userFlowImageUrl = userFlowImage

export const figmaUrl =
  'https://www.figma.com/design/Q4B8ALqoh1ex4om2JnZOub/Untitled?node-id=0-1'
export const figmaLowFidelityUrl =
  'https://www.figma.com/design/Q4B8ALqoh1ex4om2JnZOub/Untitled?node-id=18-133&p=f&t=Oq65WYEmru9AEQi6-0'
export const figmaPrototypeUrl =
  'https://www.figma.com/proto/Q4B8ALqoh1ex4om2JnZOub/Untitled?node-id=3-4180&p=f&t=iWHCmhyYaRzG2Ul8-0&scaling=scale-down&content-scaling=responsive&page-id=0%3A1&starting-point-node-id=3%3A4180'
export const figmaPrototypeEmbedUrl =
  'https://embed.figma.com/proto/Q4B8ALqoh1ex4om2JnZOub/Untitled?node-id=3-4180&p=f&t=iWHCmhyYaRzG2Ul8-0&scaling=scale-up&content-scaling=responsive&page-id=0%3A1&starting-point-node-id=3%3A4180&embed-host=share'
export const figjamUrl =
  'https://www.figma.com/board/ReEVMA7MgnRFQDprIXaJEV/YUDI-KOS?node-id=0-1'

export const objectives = [
  { title: 'Speed First', text: 'Memangkas waktu pemesanan dengan mengurangi langkah yang tidak perlu.' },
  { title: 'Inclusive Design', text: 'Membuat antarmuka mudah dibaca dan dipahami oleh pengguna dengan tingkat pengalaman digital yang beragam.' },
  { title: 'Fresh Identity', text: 'Menghadirkan identitas visual coffee shop yang hangat dan mudah dikenali.' },
]

export const flowSteps = [
  { title: 'Scan QR', description: 'Pindai kode QR atau masukkan nomor meja secara manual.' },
  { title: 'Beranda', description: 'Jelajahi promo, kategori, dan menu rekomendasi.' },
  { title: 'Filter budget', description: 'Batasi harga untuk menemukan menu sesuai anggaran.' },
  { title: 'Detail menu', description: 'Periksa deskripsi dan sesuaikan pilihan pesanan.' },
  { title: 'Keranjang & checkout', description: 'Tinjau item, kuantitas, dan total biaya.' },
  { title: 'QRIS & status', description: 'Pilih pembayaran dan pantau status pesanan.' },
]

export const researchParticipants = [
  {
    segment: 'Mahasiswa, 20 tahun',
    location: 'Surabaya',
    insight: 'Memesan lewat aplikasi 2–4 kali seminggu saat sibuk, tetapi merasa bingung dengan banyaknya pilihan menu dan syarat promo.',
  },
  {
    segment: 'Mitra pengemudi, 30 tahun',
    location: 'Ponorogo',
    insight: 'Lebih memilih membeli langsung karena ongkir dan biaya layanan tidak transparan serta estimasi waktu sering meleset.',
  },
  {
    segment: 'Penjual makanan, 20 tahun',
    location: 'Ponorogo',
    insight: 'Memperhatikan kehalalan dan kebersihan, serta mengkhawatirkan foto menu yang tidak sesuai dengan produk asli.',
  },
  {
    segment: 'Ibu rumah tangga, 50 tahun',
    location: 'Magetan',
    insight: 'Jarang memakai aplikasi sendiri karena ukuran tulisan terasa kecil dan fitur yang rumit sulit dipahami.',
  },
]

export const affinityCategories = [
  'Accessibility & UI Design',
  'Payment & Transaction',
  'Service Efficiency',
  'User Experience & Familiarity',
  'Safety, Trust & Attitude',
]

export const howMightWe = [
  {
    title: 'Transparansi biaya & promo',
    question: 'Bagaimana kita menampilkan total biaya dan menyederhanakan promo sejak pengguna mulai memilih menu?',
    ideas: ['Tampilkan rincian harga sebelum checkout.', 'Ringkas syarat promo dengan bahasa sederhana.', 'Jelaskan komponen service charge pada ringkasan.'],
  },
  {
    title: 'Kualitas, visual & kepercayaan',
    question: 'Bagaimana kita membantu pengguna merasa yakin terhadap menu, informasi, dan kualitas yang ditawarkan?',
    ideas: ['Gunakan foto menu yang sesuai dengan produk.', 'Sajikan detail bahan dan informasi menu dengan jelas.', 'Tampilkan status pesanan setelah pembayaran.'],
  },
  {
    title: 'Antarmuka sederhana',
    question: 'Bagaimana kita mengurangi choice overload dan membuat alur mudah dipahami pengguna baru?',
    ideas: ['Kelompokkan menu berdasarkan kategori dan budget.', 'Gunakan label serta kontrol yang mudah dipahami.', 'Jaga langkah checkout tetap ringkas.'],
  },
  {
    title: 'Kepraktisan pemesanan',
    question: 'Bagaimana kita membuat pemesanan dari meja terasa praktis dari scan QR hingga pesanan dikonfirmasi?',
    ideas: ['Sediakan pemindaian QR meja.', 'Izinkan pengguna mengubah item di keranjang.', 'Tampilkan metode pembayaran dan status pesanan dalam alur yang konsisten.'],
  },
]

export const quickWins = [
  'Tampilkan rincian total biaya sejak halaman menu.',
  'Ringkas syarat voucher menjadi satu kalimat yang jelas.',
  'Tampilkan filter harga dan estimasi waktu dengan jelas.',
]

export const majorProjects = [
  'Filter pencarian menu berdasarkan harga dan kategori.',
  'Mode tampilan sederhana dengan teks dan target sentuh yang lebih besar.',
  'Foto menu dan rincian produk yang mendukung kepercayaan pengguna.',
]

export const artifacts = [
  { title: 'User Flow', text: 'Perjalanan pelanggan dari scan QR sampai pembayaran dan status pesanan.' },
  { title: 'Low-Fidelity Wireframe', text: '15+ layar wireframe untuk menguji struktur dan hierarki konten.' },
  { title: 'Senja Rasa UI Kit', text: 'Palet warna, tipografi, ikon, dan komponen untuk layar aplikasi coffee shop.' },
]

export const designPalette = [
  { name: 'Cream', hex: '#FDF8F5' },
  { name: 'Peach', hex: '#EBB495' },
  { name: 'Terracotta', hex: '#C86532' },
  { name: 'Deep terracotta', hex: '#882C05' },
  { name: 'Espresso', hex: '#3D1707' },
  { name: 'Emerald', hex: '#00563A' },
]

export const paymentMethods = ['QRIS', 'GoPay', 'OVO', 'DANA', 'ShopeePay', 'BCA', 'Mandiri']

export const menuItems = [
  {
    name: 'Es Kopi Susu Senja',
    category: 'Kopi Favorit',
    price: 25000,
    rating: '4.9',
    prepTime: '5 mnt',
    description: 'Espresso house blend Arabika Gayo, susu segar, dan gula aren.',
    image: kopi,
  },
  {
    name: 'Brioche Truffle Egg',
    category: 'Makanan',
    price: 42000,
    rating: '4.8',
    prepTime: '12 mnt',
    description: 'Roti brioche panggang dengan telur lembut dan aroma truffle.',
    image: brioche,
  },
  {
    name: 'Uji Matcha Latte',
    category: 'Non-Coffee',
    price: 32000,
    rating: '4.9',
    prepTime: '4 mnt',
    description: 'Matcha Uji dengan susu segar dan rasa umami yang seimbang.',
    image: matcha,
  },
  {
    name: 'Almond Croissant',
    category: 'Camilan',
    price: 28000,
    rating: '4.7',
    prepTime: '3 mnt',
    description: 'Croissant berlapis dengan krim almond dan kacang panggang.',
    image: almond,
  },
  {
    name: 'Nasi Goreng Senja',
    category: 'Makanan',
    price: 39000,
    rating: '4.8',
    prepTime: '10 mnt',
    description: 'Nasi goreng rempah dengan telur, acar, dan kerupuk.',
    image: nasiSenja,
  },
]

export const testTasks = [
  {
    task: 'Pindai QR meja dan buka menu.',
    status: 'Berhasil',
    finding: 'Konfirmasi hasil scan memberi langkah lanjut yang jelas menuju menu.',
  },
  {
    task: 'Temukan minuman sesuai anggaran.',
    status: 'Berhasil',
    finding: 'Rentang harga Rp15.000–Rp75.000 dan kategori menu membantu menyaring pilihan.',
  },
  {
    task: 'Sesuaikan item lalu ubah jumlah di keranjang.',
    status: 'Berhasil',
    finding: 'Kartu keranjang menyediakan ringkasan item dan kontrol jumlah.',
  },
  {
    task: 'Periksa rincian biaya dan pilih QRIS.',
    status: 'Berhasil',
    finding: 'Keranjang menampilkan subtotal, Service Charge 5%, dan total; checkout menyediakan QRIS.',
  },
  {
    task: 'Cek status pesanan setelah pembayaran.',
    status: 'Berhasil',
    finding: 'State berhasil dan gagal membantu memberi kejelasan status pesanan.',
  },
]

export const testFeedback = [
  {
    topic: 'Scan QR',
    text: 'Petunjuk scan dan konfirmasi meja terasa jelas sebelum masuk ke menu.',
  },
  {
    topic: 'Pilih menu',
    text: 'Filter rentang harga dan kategori membantu mempersempit pilihan menu.',
  },
  {
    topic: 'Pembayaran',
    text: 'Service Charge 5% dan total pembayaran terlihat sebelum lanjut ke checkout.',
  },
]

export const testImprovements = [
  {
    area: 'Pemilihan menu',
    before: 'Pilihan terasa banyak dan sulit disaring sesuai anggaran.',
    after: 'Filter Rp15.000–Rp75.000, kategori, dan pengurutan harga tersedia di layar filter.',
  },
  {
    area: 'Transparansi biaya',
    before: 'Biaya tambahan baru terlihat saat tahap akhir pemesanan.',
    after: 'Keranjang merinci subtotal, Service Charge 5%, dan total sebelum lanjut checkout.',
  },
  {
    area: 'Status pesanan',
    before: 'Konfirmasi setelah pembayaran belum cukup menonjol.',
    after: 'State pembayaran berhasil dan riwayat pesanan memberi konfirmasi lanjutan.',
  },
]

export const prototypeScreens = [
  { title: 'Beranda & promo', image: promoKopi, note: 'Promo kopi susu dan rekomendasi menu' },
  { title: 'Penawaran hemat', image: promoDiskon, note: 'Informasi promo yang mudah ditemukan' },
  ...menuItems.map((item) => ({
    title: item.name,
    image: item.image,
    note: `${item.category} · ${item.prepTime} · Rp${item.price.toLocaleString('id-ID')}`,
  })),
]
