import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Coffee,
  ExternalLink,
  FileText,
  Filter,
  Heart,
  Home,
  Lightbulb,
  Minus,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Trash2,
  User,
  Users,
  Utensils,
} from 'lucide-react'
import { SENJA_RASA_CASE_STUDY } from '../data/portfolio'

function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString('id-ID')}`
}

export default function SenjaRasaShowcase() {
  const [activeTab, setActiveTab] = useState('research')
  const [activeHmwId, setActiveHmwId] = useState(
    SENJA_RASA_CASE_STUDY.research.howMightWe[0].id,
  )
  const [activeScreen, setActiveScreen] = useState('home')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [maxBudget, setMaxBudget] = useState(50000)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(SENJA_RASA_CASE_STUDY.menuItems[0])
  const [iceLevel, setIceLevel] = useState('Normal')
  const [orderNote, setOrderNote] = useState('')
  const [detailQty, setDetailQty] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('qris')
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [cart, setCart] = useState([
    {
      item: SENJA_RASA_CASE_STUDY.menuItems[0],
      qty: 2,
      option: 'Less Sugar',
    },
    {
      item: SENJA_RASA_CASE_STUDY.menuItems[4],
      qty: 1,
      option: 'Telur Mata Sapi',
    },
  ])

  const filteredMenu = useMemo(() => {
    return SENJA_RASA_CASE_STUDY.menuItems.filter((item) => {
      const matchCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory
      const matchBudget = item.price <= maxBudget
      const matchQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCategory && matchBudget && matchQuery
    })
  }, [selectedCategory, maxBudget, searchQuery])

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0),
    [cart],
  )
  const serviceCharge = Math.round(subtotal * 0.05)
  const totalPayment = subtotal + serviceCharge
  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart],
  )

  const openDetail = (item) => {
    setSelectedItem(item)
    setDetailQty(1)
    setIceLevel('Normal')
    setOrderNote('')
    setActiveScreen('detail')
  }

  const handleAddToCart = () => {
    setCart((prev) => {
      const idx = prev.findIndex((entry) => entry.item.id === selectedItem.id)
      const optionText = orderNote.trim()
        ? `${iceLevel} · ${orderNote.trim()}`
        : `${iceLevel} Ice`
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, qty: entry.qty + detailQty, option: optionText } : entry,
        )
      }
      return [...prev, { item: selectedItem, qty: detailQty, option: optionText }]
    })
    setActiveScreen('cart')
  }

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, qty: entry.qty + delta } : entry,
        )
        .filter((entry) => entry.qty > 0),
    )
  }

  const categories = ['Semua', 'Kopi Favorit', 'Makanan', 'Non-Coffee', 'Camilan']

  return (
    <section
      id="case-study"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 font-mono text-[11px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
              Featured Figma Case Study
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {SENJA_RASA_CASE_STUDY.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {SENJA_RASA_CASE_STUDY.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('research')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                activeTab === 'research'
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Riset &amp; HMW
            </button>
            <a
              href={SENJA_RASA_CASE_STUDY.figjamUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              Buka FigJam
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SENJA_RASA_CASE_STUDY.figmaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              Buka Figma UI
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left column: Tabs for FigJam UX Research (HMW) & Figma UI System */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex w-full rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setActiveTab('research')}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  activeTab === 'research'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                1. UX Research &amp; How Might We (FigJam)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ui')}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  activeTab === 'ui'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                2. UI Kit &amp; User Flow (Figma)
              </button>
            </div>

            {activeTab === 'research' ? (
              <>
                {/* 4 Pillars of How Might We */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        How Might We (HMW) — FigJam YUDI-KOS
                      </p>
                      <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                        4 Pilar Pertanyaan Desain &amp; Ideasi Solusi
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {SENJA_RASA_CASE_STUDY.research.howMightWe.map((hmw, idx) => {
                      const isOpen = activeHmwId === hmw.id
                      return (
                        <div
                          key={hmw.id}
                          className={`rounded-xl border transition ${
                            isOpen
                              ? 'border-[#c86532]/60 bg-amber-50/40 dark:border-amber-500/40 dark:bg-slate-950/60'
                              : 'border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/30'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveHmwId(hmw.id)}
                            className="flex w-full items-center justify-between gap-3 p-3.5 text-left"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#882c05] font-mono text-[11px] font-bold text-white">
                                {idx + 1}
                              </span>
                              <span className="text-xs font-bold text-slate-900 dark:text-white">
                                {hmw.tag}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                              {isOpen ? 'Terbuka' : 'Lihat HMW'}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="border-t border-amber-200/70 px-3.5 pt-3 pb-3.5 dark:border-slate-800">
                              <p className="text-xs leading-relaxed font-medium text-slate-800 italic dark:text-slate-200">
                                &ldquo;{hmw.question}&rdquo;
                              </p>
                              <ul className="mt-3 space-y-1.5">
                                {hmw.ideas.map((idea) => (
                                  <li
                                    key={idea}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c86532]" />
                                    <span>{idea}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Observation / 4 Narasumber & Affinity Diagram */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Observasi 4 Narasumber &amp; Affinity Diagram
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {SENJA_RASA_CASE_STUDY.research.participants.map((person) => (
                      <div
                        key={person.name}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {person.name}
                        </p>
                        <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                          {person.role}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {person.insight}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      5 Klaster Affinity Diagram:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {SENJA_RASA_CASE_STUDY.research.affinityCategories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
                    <div>
                      <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        Quick Wins (High Impact)
                      </p>
                      <ul className="mt-1.5 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {SENJA_RASA_CASE_STUDY.research.priorities.quickWins.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
                        Major Features (High Effort)
                      </p>
                      <ul className="mt-1.5 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {SENJA_RASA_CASE_STUDY.research.priorities.majorProjects.map(
                          (item) => (
                            <li key={item}>• {item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center gap-3">
                    <img
                      src={SENJA_RASA_CASE_STUDY.logo}
                      alt="Logo Senja Rasa"
                      className="h-11 w-11 rounded-full border border-amber-200 object-cover"
                    />
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        User Story &amp; Problem Statement
                      </p>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Pemesanan Kafe Cepat &amp; Transparan
                      </h3>
                    </div>
                  </div>
                  <blockquote className="mt-4 rounded-xl border-l-4 border-[#c86532] bg-amber-50/60 p-4 text-sm leading-relaxed text-slate-700 italic dark:bg-slate-950/60 dark:text-slate-300">
                    &ldquo;{SENJA_RASA_CASE_STUDY.userStory}&rdquo;
                  </blockquote>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {SENJA_RASA_CASE_STUDY.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Flow Navigator */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    User Flow Interaktif
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Klik alur di bawah atau langsung coba interaksi di pratinjau ponsel
                    sebelah.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SENJA_RASA_CASE_STUDY.flowSteps.map((step) => {
                      const isActive = activeScreen === step.id
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => {
                            if (step.id === 'qris') setPaymentSuccess(false)
                            setActiveScreen(step.id)
                          }}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            isActive
                              ? 'bg-[#882c05] text-white shadow-xs'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {step.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* UI Kit / Design Tokens extracted from Figma */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      UI Kit &amp; Design Tokens
                    </p>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Font: Plus Jakarta Sans
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                    {SENJA_RASA_CASE_STUDY.palette.map((swatch) => (
                      <div key={swatch.hex} className="space-y-1.5">
                        <div
                          className="h-10 w-full rounded-lg border border-slate-200/80 dark:border-slate-700"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div>
                          <p className="truncate text-[10px] font-semibold text-slate-800 dark:text-slate-200">
                            {swatch.name}
                          </p>
                          <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                            {swatch.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      Ekosistem Pembayaran di UI Kit:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {SENJA_RASA_CASE_STUDY.payments.map((pay) => (
                        <span
                          key={pay}
                          className="rounded-md bg-[#fcebde] px-2.5 py-1 text-[11px] font-semibold text-[#57423b]"
                        >
                          {pay}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right column: Interactive Senja Rasa Mobile Prototype */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="w-full max-w-[380px] overflow-hidden rounded-[32px] border-[6px] border-slate-900 bg-[#fff8f5] text-[#221a13] shadow-2xl dark:border-slate-800">
              {/* Top Phone Notch / Status Strip */}
              <div className="flex items-center justify-between bg-[#fff8f5] px-5 pt-2.5 pb-1 text-[10px] font-semibold text-[#57423b]">
                <span>14:20</span>
                <span className="h-3.5 w-20 rounded-full bg-slate-900/90" />
                <span>5G • Meja #05</span>
              </div>

              {/* Screen 1: Scan QR Code */}
              {activeScreen === 'scan' && (
                <div className="flex min-h-[580px] flex-col justify-between p-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      aria-label="Kembali ke Beranda"
                      className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#fcebde]"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#221a13]" />
                    </button>
                    <span className="text-sm font-semibold">Senja Rasa</span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center">
                    <p className="text-[10px] font-bold tracking-[1px] text-[#882c05] uppercase">
                      SELAMAT DATANG DI SENJA RASA
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#221a13]">
                      Pesan Dari Meja Anda
                    </h3>

                    <div className="relative mt-5 flex h-56 w-56 items-center justify-center rounded-xl bg-gradient-to-br from-[#4d2718] via-[#382f26] to-[#57423b] shadow-lg">
                      <span className="absolute top-3 left-3 h-6 w-6 rounded-tl-md border-t-4 border-l-4 border-[#882c05]" />
                      <span className="absolute top-3 right-3 h-6 w-6 rounded-tr-md border-t-4 border-r-4 border-[#882c05]" />
                      <span className="absolute bottom-3 left-3 h-6 w-6 rounded-bl-md border-b-4 border-l-4 border-[#882c05]" />
                      <span className="absolute right-3 bottom-3 h-6 w-6 rounded-br-md border-r-4 border-b-4 border-[#882c05]" />

                      <div className="flex flex-col items-center gap-2">
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-white/10 backdrop-blur-xs">
                          <QrCode className="h-10 w-10 text-[#ebb495]" />
                        </div>
                        <span className="rounded-full bg-[#382f26]/80 px-3 py-0.5 text-[10px] font-bold text-[#ffeee1]">
                          Kamera Siap
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 max-w-[240px] text-xs leading-relaxed text-[#57423b]">
                      Arahkan kamera ke QR Code pada meja Anda untuk membuka menu.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#882c05] py-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#a84c21]"
                    >
                      <QrCode className="h-4 w-4" />
                      Mulai Scan QR (Masuk Meja #05)
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="w-full py-1.5 text-center text-[11px] font-semibold text-[#882c05]"
                    >
                      Atau masukkan nomor meja manual
                    </button>
                  </div>
                </div>
              )}

              {/* Screen 2: Beranda (Hi-Fi) */}
              {activeScreen === 'home' && (
                <div className="flex h-[580px] flex-col">
                  <div className="flex items-center justify-between border-b border-[#f7e5d9] bg-[#fff8f5]/90 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={SENJA_RASA_CASE_STUDY.logo}
                        alt="Senja Rasa"
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold leading-tight text-[#221a13]">
                          Senja Rasa
                        </p>
                        <p className="text-[10px] font-bold text-[#57423b]">Beranda</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('cart')}
                      aria-label="Buka Keranjang"
                      className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#fcebde]"
                    >
                      <ShoppingCart className="h-4 w-4 text-[#221a13]" />
                      {totalItems > 0 && (
                        <span className="absolute top-0.5 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#882c05] px-1 text-[9px] font-bold text-white">
                          {totalItems}
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="flex-1 space-y-4 overflow-y-auto px-4 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-[#57423b]">
                          Selamat datang di Senja Rasa
                        </p>
                        <h3 className="text-base font-semibold tracking-tight text-[#221a13]">
                          Mau pesan apa hari ini?
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveScreen('scan')}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#fed8ca] px-2.5 py-1 text-[11px] font-semibold text-[#2a170f]"
                      >
                        <Utensils className="h-3 w-3" />
                        Meja #05
                      </button>
                    </div>

                    {/* Search + Filter */}
                    <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-xs">
                      <Search className="h-4 w-4 shrink-0 text-[#8a726a]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari kopi atau makanan..."
                        className="w-full bg-transparent text-xs text-[#221a13] outline-none placeholder:text-[#8a726a]"
                      />
                      <button
                        type="button"
                        onClick={() => setActiveScreen('filter')}
                        aria-label="Filter Menu"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fcebde] text-[#882c05]"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Category Pills */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {categories.map((cat) => {
                        const active = selectedCategory === cat
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                              active
                                ? 'bg-[#882c05] text-white'
                                : 'bg-[#fcebde] text-[#57423b] hover:bg-[#fed8ca]'
                            }`}
                          >
                            {cat}
                          </button>
                        )
                      })}
                    </div>

                    {/* Promo Banner */}
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-[#221a13]">Promo Aktif</h4>
                        <span className="text-[10px] font-semibold text-[#882c05]">
                          Budget ≤ {formatRupiah(maxBudget)}
                        </span>
                      </div>
                      <div className="relative mt-2 h-28 overflow-hidden rounded-xl bg-[#382f26] shadow-sm">
                        <img
                          src={SENJA_RASA_CASE_STUDY.promoImages.kopiSusu}
                          alt="Promo 20% Kopi Susu"
                          className="h-full w-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-r from-[#221a13]/90 via-[#221a13]/60 to-transparent p-3 text-white">
                          <span className="w-fit rounded-full bg-[#882c05] px-2 py-0.5 text-[9px] font-bold">
                            HEMAT 20%
                          </span>
                          <div>
                            <p className="text-sm font-semibold">Promo 20% Kopi Susu</p>
                            <p className="text-[10px] text-[#ffdbcf]">
                              Berlaku untuk Es Kopi Susu Senja &amp; Aren
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Menu Grid */}
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-[#221a13]">
                          Menu Rekomendasi
                        </h4>
                        <span className="text-[10px] text-[#57423b]">
                          {filteredMenu.length} menu tersedia
                        </span>
                      </div>

                      <div className="mt-2 grid grid-cols-2 gap-2.5 pb-2">
                        {filteredMenu.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-xs"
                          >
                            <div className="relative h-24 bg-[#fcebde]">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 rounded-full bg-[#fff8f5]/90 px-1.5 py-0.5 text-[9px] font-bold text-[#221a13]">
                                <Star className="h-2.5 w-2.5 fill-[#c86532] text-[#c86532]" />
                                {item.rating}
                              </span>
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-2.5">
                              <div>
                                <p className="line-clamp-1 text-xs font-semibold text-[#221a13]">
                                  {item.name}
                                </p>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#57423b]">
                                  <Clock className="h-2.5 w-2.5" />
                                  {item.prepTime}
                                </p>
                              </div>
                              <div className="mt-2 space-y-1.5">
                                <p className="text-xs font-bold text-[#882c05]">
                                  {formatRupiah(item.price)}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => openDetail(item)}
                                  className="w-full rounded-lg bg-[#882c05] py-1.5 text-[10px] font-semibold text-white transition hover:bg-[#a84c21]"
                                >
                                  Detail Menu
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Nav */}
                  <div className="grid grid-cols-5 border-t border-[#f7e5d9] bg-[#fff8f5]/95 px-2 py-2 text-[9px] font-bold text-[#57423b]">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="flex flex-col items-center gap-0.5 text-[#882c05]"
                    >
                      <Home className="h-4 w-4" />
                      Beranda
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('filter')}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <Filter className="h-4 w-4" />
                      Filter
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('qris')}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <FileText className="h-4 w-4" />
                      Pesanan
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('scan')}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <Bell className="h-4 w-4" />
                      Scan QR
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('cart')}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Keranjang
                    </button>
                  </div>
                </div>
              )}

              {/* Screen 3: Filter Budget */}
              {activeScreen === 'filter' && (
                <div className="flex h-[580px] flex-col justify-between p-4">
                  <div className="space-y-4 overflow-y-auto pr-1">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveScreen('home')}
                        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#fcebde]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <span className="text-sm font-semibold">Filter Menu &amp; Budget</span>
                      <span className="rounded-full bg-[#ffdbcf] px-2.5 py-0.5 text-[10px] font-bold text-[#390c00]">
                        Aktif
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#fff1e8] p-3 text-xs font-medium text-[#57423b]">
                      Sesuaikan batas harga agar rekomendasi menu langsung cocok dengan
                      budget Anda.
                    </div>

                    <div className="rounded-xl bg-white p-4 shadow-xs">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">Rentang Harga Maksimal</p>
                        <span className="rounded-md bg-[#fcebde] px-2 py-0.5 text-xs font-bold text-[#882c05]">
                          ≤ {formatRupiah(maxBudget)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={25000}
                        max={75000}
                        step={5000}
                        value={maxBudget}
                        onChange={(e) => setMaxBudget(Number(e.target.value))}
                        className="mt-4 w-full accent-[#882c05]"
                      />
                      <div className="mt-1 flex justify-between text-[10px] text-[#57423b]">
                        <span>Rp 25.000</span>
                        <span>Rp 45.000</span>
                        <span>Rp 75.000</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#221a13]">Kategori Menu</p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-xl p-3 text-left text-xs font-semibold transition ${
                              selectedCategory === cat
                                ? 'border border-[#882c05] bg-[#fed8ca] text-[#390c00]'
                                : 'bg-white text-[#57423b]'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 border-t border-[#f7e5d9] pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('Semua')
                        setMaxBudget(75000)
                      }}
                      className="flex-1 rounded-xl border border-[#ebb495] bg-white py-2.5 text-xs font-semibold text-[#57423b]"
                    >
                      Reset Filter
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="flex-1 rounded-xl bg-[#882c05] py-2.5 text-xs font-semibold text-white"
                    >
                      Terapkan ({filteredMenu.length}) →
                    </button>
                  </div>
                </div>
              )}

              {/* Screen 4: Detail Menu */}
              {activeScreen === 'detail' && (
                <div className="flex h-[580px] flex-col justify-between">
                  <div className="flex items-center gap-2 border-b border-[#f7e5d9] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#fcebde]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold">Detail Menu</span>
                  </div>

                  <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
                    <div className="relative h-44 overflow-hidden rounded-xl bg-[#fcebde]">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-[#00563a] px-2.5 py-0.5 text-[9px] font-bold text-white">
                        {selectedItem.badge}
                      </span>
                      <span className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#882c05]">
                        <Heart className="h-4 w-4" />
                      </span>
                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#221a13]">
                        <Coffee className="h-3 w-3 text-[#882c05]" />
                        {selectedItem.tag}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold leading-tight">
                        {selectedItem.name}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f7e5d9] px-2 py-0.5 text-[10px] font-semibold">
                        <Star className="h-3 w-3 fill-[#c86532] text-[#c86532]" />
                        {selectedItem.rating} ({selectedItem.reviews})
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between">
                      <p className="text-lg font-bold text-[#a8431d]">
                        {formatRupiah(selectedItem.price)}
                      </p>
                      <p className="text-[11px] text-[#57423b]">
                        Tersedia • Siap dalam {selectedItem.prepTime}
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-[#57423b]">
                      {selectedItem.description}
                    </p>

                    <div className="rounded-xl bg-[#fff1e8] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">Level Es / Penyajian</span>
                        <span className="rounded-full bg-[#fed8ca] px-2 py-0.5 text-[9px] font-bold text-[#a8431d]">
                          Wajib Pilih
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {['Normal', 'Less Ice'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setIceLevel(opt)}
                            className={`rounded-lg py-2 text-xs font-semibold transition ${
                              iceLevel === opt
                                ? 'bg-[#a8431d] text-white'
                                : 'bg-white text-[#57423b]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <input
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Catatan: Contoh jangan terlalu manis..."
                      className="w-full rounded-xl bg-white px-3 py-2.5 text-xs text-[#221a13] shadow-xs outline-none placeholder:text-[#8a726a]"
                    />

                    <div className="flex items-center justify-between rounded-xl bg-white p-3 shadow-xs">
                      <div>
                        <p className="text-xs font-semibold">Jumlah Pesanan</p>
                        <p className="text-[10px] text-[#57423b]">Sesuaikan porsi Anda</p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-[#fcebde] p-1">
                        <button
                          type="button"
                          onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold">
                          {detailQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDetailQty((q) => q + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#882c05] text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#f7e5d9] bg-[#fff8f5] p-3">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#882c05] py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#a84c21]"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Tambah ke Keranjang — {formatRupiah(selectedItem.price * detailQty)}
                    </button>
                  </div>
                </div>
              )}

              {/* Screen 5: Keranjang & Checkout */}
              {activeScreen === 'cart' && (
                <div className="flex h-[580px] flex-col justify-between">
                  <div className="flex items-center gap-2 border-b border-[#f7e5d9] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('home')}
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#fcebde]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold">
                      Keranjang &amp; Checkout
                    </span>
                  </div>

                  <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
                    <div className="flex items-center justify-between rounded-xl bg-[#fff1e8] p-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffdbcf] text-[#882c05]">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase text-[#57423b]">
                            Pemesan • Meja #05
                          </p>
                          <p className="text-xs font-semibold">Budi Santoso</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#a4f3ca] px-2.5 py-0.5 text-[10px] font-semibold text-[#002113]">
                        Dine-in
                      </span>
                    </div>

                    {cart.length === 0 ? (
                      <div className="rounded-xl bg-white p-6 text-center text-xs text-[#57423b]">
                        Keranjang kosong. Silakan pilih menu terlebih dahulu.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {cart.map((entry) => (
                          <div
                            key={entry.item.id}
                            className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-xs"
                          >
                            <img
                              src={entry.item.image}
                              alt={entry.item.name}
                              className="h-14 w-14 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-1">
                                <p className="truncate text-xs font-semibold">
                                  {entry.item.name}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(entry.item.id, -entry.qty)}
                                  className="text-[#8a726a] hover:text-red-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="text-[10px] text-[#57423b]">{entry.option}</p>
                              <div className="mt-1.5 flex items-center justify-between">
                                <span className="text-xs font-bold text-[#882c05]">
                                  {formatRupiah(entry.item.price * entry.qty)}
                                </span>
                                <div className="flex items-center gap-1.5 rounded-full bg-[#fcebde] px-1.5 py-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(entry.item.id, -1)}
                                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white"
                                  >
                                    <Minus className="h-2.5 w-2.5" />
                                  </button>
                                  <span className="w-4 text-center text-[11px] font-bold">
                                    {entry.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(entry.item.id, 1)}
                                    className="flex h-5 w-5 items-center justify-center rounded-full bg-[#882c05] text-white"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Transparent Pricing Breakdown */}
                    <div className="rounded-xl bg-[#fff1e8] p-3.5 text-xs">
                      <p className="font-semibold text-[#221a13]">
                        Ringkasan Transparan
                      </p>
                      <div className="mt-2 space-y-1 text-[#57423b]">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>{formatRupiah(subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Charge (5%)</span>
                          <span>{formatRupiah(serviceCharge)}</span>
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-white px-3 py-2">
                        <span className="font-semibold">Total Pembayaran</span>
                        <span className="text-sm font-bold text-[#882c05]">
                          {formatRupiah(totalPayment)}
                        </span>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold">Metode Pembayaran</p>
                      {[
                        {
                          id: 'qris',
                          title: 'QRIS (Instan)',
                          desc: 'GoPay, OVO, DANA, ShopeePay',
                        },
                        {
                          id: 'cash',
                          title: 'Tunai (Cash di Kasir)',
                          desc: 'Bayar langsung di kasir setelah pesan',
                        },
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                            paymentMethod === method.id
                              ? 'border-[#882c05] bg-white'
                              : 'border-transparent bg-[#fff1e8]'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-semibold">{method.title}</p>
                            <p className="text-[10px] text-[#57423b]">{method.desc}</p>
                          </div>
                          <span
                            className={`h-4 w-4 rounded-full border-2 ${
                              paymentMethod === method.id
                                ? 'border-[#882c05] bg-[#882c05]'
                                : 'border-[#ebb495]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#f7e5d9] bg-[#fff8f5] p-3">
                    <button
                      type="button"
                      disabled={cart.length === 0}
                      onClick={() => {
                        setPaymentSuccess(false)
                        setActiveScreen('qris')
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-[#882c05] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      <span>Konfirmasi Pesanan</span>
                      <span>{formatRupiah(totalPayment)} →</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Screen 6: Pembayaran QRIS & Status Berhasil */}
              {activeScreen === 'qris' && (
                <div className="flex h-[580px] flex-col justify-between">
                  <div className="flex items-center gap-2 border-b border-[#f7e5d9] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('cart')}
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#fcebde]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold">
                      {paymentSuccess ? 'Pembayaran Berhasil' : 'Pembayaran QRIS'}
                    </span>
                  </div>

                  {!paymentSuccess ? (
                    <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
                      <div className="rounded-xl bg-white p-3.5 shadow-xs">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[9px] font-bold uppercase text-[#74584e]">
                              Pelanggan
                            </p>
                            <p className="text-sm font-semibold">Budi Santoso</p>
                          </div>
                          <div className="flex gap-1.5">
                            <span className="rounded-full bg-[#fcebde] px-2 py-0.5 text-[10px] font-semibold text-[#882c05]">
                              Meja #05
                            </span>
                            <span className="rounded-full bg-[#f7e5d9] px-2 py-0.5 text-[10px] font-bold text-[#57423b]">
                              #SR-2024
                            </span>
                          </div>
                        </div>
                        <div className="mt-2.5 flex items-baseline justify-between border-t border-[#fcebde] pt-2">
                          <span className="text-xs text-[#57423b]">Total Tagihan</span>
                          <span className="text-base font-bold text-[#882c05]">
                            {formatRupiah(totalPayment)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm">
                        <div className="h-1 w-16 rounded-full bg-[#882c05]/20" />
                        <p className="mt-2.5 text-sm font-semibold">Pindai Kode QRIS</p>
                        <p className="mt-0.5 text-[10px] text-[#57423b]">
                          Buka e-wallet atau m-banking Anda untuk menyelesaikan pesanan
                        </p>
                        <span className="mt-2 rounded-full bg-[#fcebde] px-3 py-0.5 text-[10px] font-bold text-[#882c05]">
                          Batas Waktu: 13:57
                        </span>

                        <div className="my-3 flex h-36 w-36 items-center justify-center rounded-xl border border-[#fcebde] bg-[#fff8f5] p-3">
                          <QrCode className="h-28 w-28 text-[#221a13]" />
                        </div>

                        <div className="flex flex-wrap justify-center gap-1">
                          {SENJA_RASA_CASE_STUDY.payments.map((pay) => (
                            <span
                              key={pay}
                              className="rounded bg-[#fcebde] px-2 py-0.5 text-[9px] font-semibold text-[#57423b]"
                            >
                              {pay}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPaymentSuccess(true)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#882c05] py-3 text-xs font-semibold text-white"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Cek Status Pembayaran
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center px-4 py-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#a4f3ca]">
                        <CheckCircle2 className="h-8 w-8 text-[#00563a]" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold">Pembayaran Berhasil!</h3>
                      <p className="mt-1 max-w-[240px] text-xs text-[#57423b]">
                        Pesanan Anda sedang disiapkan dan akan diantar ke meja.
                      </p>
                      <p className="mt-1 text-[10px] text-[#74584e]">
                        Estimasi siap 10–15 menit • 14:20 WIB
                      </p>

                      <div className="mt-5 w-full rounded-xl border border-[#fcebde] bg-white p-4 text-left shadow-xs">
                        <div className="flex items-center justify-between border-b border-[#fcebde] pb-2.5">
                          <div>
                            <p className="text-[9px] font-bold text-[#74584e]">
                              NO. PESANAN
                            </p>
                            <p className="text-sm font-bold">#SR-2024</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[9px] font-bold text-[#74584e]">LOKASI</p>
                            <p className="text-xs font-bold text-[#882c05]">Meja #05</p>
                          </div>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between text-xs font-bold">
                          <span>Total Pembayaran</span>
                          <span className="text-[#882c05]">
                            {formatRupiah(totalPayment)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setPaymentSuccess(false)
                          setActiveScreen('home')
                        }}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#882c05] py-3 text-xs font-semibold text-white"
                      >
                        Kembali ke Menu Utama
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
