import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  affinityCategories,
  artifacts,
  brandLogo,
  designPalette,
  figmaPrototypeEmbedUrl,
  flowSteps,
  figjamUrl,
  figmaPrototypeUrl,
  figmaUrl,
  howMightWe,
  majorProjects,
  menuItems,
  objectives,
  paymentMethods,
  profile,
  quickWins,
  researchParticipants,
  testTasks,
} from './content'

const navItems = [
  ['Empathize', 'empathize'],
  ['Define', 'define'],
  ['Ideate', 'ideate'],
  ['Prototype', 'prototype'],
  ['Test', 'test'],
] as const

function embed(url: string) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`
}

function Frame({ url, title, height = 520 }: { url: string; title: string; height?: number }) {
  return (
    <div className="frame">
      <iframe
        title={title}
        src={embed(url)}
        style={{ height }}
        allowFullScreen
        loading="lazy"
      />
    </div>
  )
}

function TicketCard() {
  return (
    <div className="ticket-card" aria-label="Kartu pesanan nomor 24 atas nama Septian">
      <div className="ticket-top">
        <span>Pesanan #24</span>
        <span>Senja Rasa</span>
      </div>
      <div className="ticket-name">
        <span>Atas nama</span>
        <strong>Septian</strong>
      </div>
      <div className="ticket-items">
        <span>Es Kopi Susu Senja</span>
        <b>Rp25.000</b>
        <span>Almond Croissant</span>
        <b>Rp28.000</b>
      </div>
      <div className="ticket-total">
        <span>Total</span>
        <strong>Rp53.000</strong>
      </div>
    </div>
  )
}

function Lanyard() {
  const [back, setBack] = useState(false)
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className="lanyard"
      drag={!reducedMotion}
      dragConstraints={{ left: -20, right: 20, top: -18, bottom: 18 }}
      dragElastic={0.12}
      dragSnapToOrigin
    >
      <div className="lanyard-string" />
      <button
        type="button"
        className="lanyard-card"
        onClick={() => setBack((value) => !value)}
        aria-label={back ? 'Lihat sisi depan kartu lanyard' : 'Lihat identitas di belakang kartu lanyard'}
      >
        {back ? (
          <>
            <span>NIM</span>
            <strong>{profile.nim}</strong>
            <small>{profile.kelas}</small>
            <p>{profile.campus}</p>
          </>
        ) : (
          <>
            <div className="lanyard-avatar">S</div>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </>
        )}
      </button>
    </motion.div>
  )
}

function PrototypeEmbed() {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [fullscreenError, setFullscreenError] = useState('')

  const enterFullscreen = async () => {
    const iframe = iframeRef.current
    if (!iframe) return

    try {
      await iframe.requestFullscreen()
      setFullscreenError('')
    } catch (error) {
      console.error('Unable to show the Figma prototype in fullscreen.', error)
      setFullscreenError('Mode layar penuh tidak tersedia. Buka prototype di tab baru.')
    }
  }

  return (
    <>
      <div className="prototype-frame">
        <iframe
          ref={iframeRef}
          title="Prototype interaktif Figma Senja Rasa"
          src={figmaPrototypeEmbedUrl}
          style={{ height: 680 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="prototype-link">
        <button className="button button-primary" type="button" onClick={enterFullscreen}>
          Lihat Prototype Layar Penuh
        </button>
        <a className="button button-secondary" href={figmaPrototypeUrl} target="_blank" rel="noreferrer">
          Buka di Figma
        </a>
        {fullscreenError && <p className="prototype-fullscreen-error" role="alert">{fullscreenError}</p>}
      </div>
    </>
  )
}

function Section({ id, number, title, intro, children }: {
  id: string
  number: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-heading">
          <h2><span>{number}</span>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openHmw, setOpenHmw] = useState(0)

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <a className="brand" href="#top" aria-label="Senja Rasa, kembali ke atas">
            <img className="brand-logo" src={brandLogo} alt="" />
            <span>Senja Rasa</span>
          </a>
          <button
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            Menu
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigasi utama">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <TicketCard />
              <h1>Senja Rasa</h1>
              <p className="hero-tagline">{profile.tagline}</p>
              <p className="hero-description">
                {profile.description}
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#prototype">Coba Prototype</a>
                <a className="button button-secondary" href={figmaUrl} target="_blank" rel="noreferrer">Kunjungi Projek</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-gallery" aria-label="Cuplikan pilihan menu Senja Rasa">
                {menuItems.slice(0, 4).map((item, index) => (
                  <article className={`hero-menu-preview hero-menu-${index + 1}`} key={item.name}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <span>{item.category}</span>
                      <strong>{item.name}</strong>
                      <small>Rp{item.price.toLocaleString('id-ID')}</small>
                    </div>
                  </article>
                ))}
              </div>
              <Lanyard />
            </div>
          </div>
        </section>

        <section className="overview">
          <div className="container">
            <div className="overview-grid">
              <div className="overview-intro">
                <h2>Cepat, jelas, transparan.</h2>
                <p>
                  Senja Rasa hadir sebagai aplikasi pemesanan yang membuang langkah yang tidak perlu
                  dan fokus pada satu hal: <strong>membantu pelanggan memesan dengan cepat dan tenang.</strong>
                </p>
              </div>
              <div className="project-meta">
                <div><span>Timeline</span><strong>{profile.projectDuration}</strong></div>
                <div><span>Tools</span><strong>{profile.projectTools.join(' & ')}</strong></div>
              </div>
            </div>

            <div className="why-grid">
              <div className="why-copy">
                <h2>Kenapa Senja Rasa?</h2>
                <p>
                  Proyek ini berfokus pada <strong>pain points</strong> saat pelanggan memilih menu,
                  menimbang anggaran, menyesuaikan pesanan, dan memahami biaya sebelum membayar.
                </p>
                <p>
                  Solusinya adalah pemesanan dine-in lewat QR meja, filter budget, kustomisasi, dan rincian
                  biaya sebelum konfirmasi. Cakupan desain meliputi {profile.designScope}.
                </p>
              </div>
              <div className="goals">
                <h3>Design Goals</h3>
                {objectives.map((item, index) => (
                  <article key={item.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div><h4>{item.title}</h4><p>{item.text}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="project-highlights" aria-label="Ringkasan cakupan desain">
              <article><span>01</span><strong>QR meja</strong><small>Masuk ke menu dine-in</small></article>
              <article><span>02</span><strong>Rp15–75 ribu</strong><small>Rentang filter budget</small></article>
              <article><span>03</span><strong>Service charge 5%</strong><small>Terlihat sebelum bayar</small></article>
              <article><span>04</span><strong>18+ layar Hi-Fi</strong><small>Termasuk state sukses/gagal</small></article>
            </div>
          </div>
        </section>

        <Section
          id="empathize"
          number="1."
          title="Empathize"
          intro="Riset FigJam merangkum pengalaman pemesanan makanan online dari empat narasumber. Senja Rasa menerapkan temuan yang relevan pada pemesanan dine-in di coffee shop."
        >
          <Frame url={figjamUrl} title="FigJam riset Senja Rasa" />
          <div className="resource-actions">
            <a className="button button-primary" href={figjamUrl} target="_blank" rel="noreferrer">Buka papan riset FigJam</a>
            <a className="button button-secondary" href={figmaUrl} target="_blank" rel="noreferrer">Buka desain Senja Rasa</a>
          </div>
          <div className="insights-grid">
            <div className="info-card">
              <h3>Metodologi Riset</h3>
              <ul>
                <li><strong>Ruang lingkup:</strong> Pengalaman pengguna pada layanan pemesanan makanan online.</li>
                <li><strong>Narasumber:</strong> Empat profil pengguna dan penyedia makanan dalam papan riset.</li>
                <li><strong>Sintesis:</strong> Temuan dikelompokkan ke dalam lima klaster affinity.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Key Research Insights</h3>
              <ul>
                <li><strong>Choice overload:</strong> Banyak pilihan dan syarat promo membuat pencarian terasa rumit.</li>
                <li><strong>Transparansi:</strong> Biaya layanan dan estimasi perlu mudah dipahami.</li>
                <li><strong>Kepercayaan:</strong> Foto menu dan informasi kualitas perlu sesuai kenyataan.</li>
                <li><strong>Aksesibilitas:</strong> Ukuran teks dan kompleksitas memengaruhi pengguna baru.</li>
              </ul>
            </div>
          </div>
          <div className="research-detail">
            <div className="research-subheading">
              <h3>Empat Perspektif Riset</h3>
              <p>Identitas narasumber disamarkan; ringkasan berikut merujuk pada profil dan catatan di papan FigJam.</p>
            </div>
            <div className="participants-grid">
              {researchParticipants.map((person, index) => (
                <article className="participant-card" key={person.segment}>
                  <span className="participant-index">0{index + 1}</span>
                  <h4>{person.segment}</h4>
                  <p className="participant-location">{person.location}</p>
                  <p>{person.insight}</p>
                </article>
              ))}
            </div>
            <div className="affinity-panel">
              <h3>Affinity Diagram</h3>
              <p>Lima klaster yang merangkum tema utama dari catatan riset:</p>
              <div className="tag-list">
                {affinityCategories.map((category) => <span key={category}>{category}</span>)}
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="define"
          number="2."
          title="Define"
          intro="Berdasarkan hasil empathy, saya mendefinisikan masalah inti dan merumuskan peluang solusi."
        >
          <div className="define-grid">
            <div className="info-card problem-card">
              <h3>Problem Statement</h3>
              <p>“{profile.userStory}”</p>
            </div>
            <div className="info-card hmw-card">
              <h3>How Might We (HMW)</h3>
              <div className="hmw-list">
                {howMightWe.map((item, index) => (
                  <article className={index === openHmw ? 'hmw-item active' : 'hmw-item'} key={item.title}>
                    <button
                      type="button"
                      aria-expanded={index === openHmw}
                      onClick={() => setOpenHmw(index)}
                    >
                      <span className="hmw-number">0{index + 1}</span>
                      <strong>{item.title}</strong>
                      <span className="hmw-toggle">{index === openHmw ? 'Tutup' : 'Lihat ide'}</span>
                    </button>
                    {index === openHmw && (
                      <div className="hmw-content">
                        <p>“{item.question}”</p>
                        <ul>{item.ideas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="priority-card">
            <h3>Prioritas Masalah</h3>
            <p>
              Saya memprioritaskan quick wins berdampak tinggi untuk memperjelas informasi dan mengurangi beban memilih.
            </p>
            <div className="priority-columns">
              <div>
                <h4>Quick Wins</h4>
                <ul>{quickWins.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h4>Major Features</h4>
                <ul>{majorProjects.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="ideate"
          number="3."
          title="Ideate"
          intro="Tahap eksplorasi ide solusi, mulai dari brainstorming kasar hingga struktur aplikasi yang matang."
        >
          <div className="artifacts-grid">
            {artifacts.map((artifact) => (
              <article className="artifact-card" key={artifact.title}>
                <div className="artifact-number">{String(artifacts.indexOf(artifact) + 1).padStart(2, '0')}</div>
                <h3>{artifact.title}</h3>
                <p>{artifact.text}</p>
              </article>
            ))}
          </div>
          <div className="ideate-embed">
            <Frame url={figmaUrl} title="Desain Figma Senja Rasa" height={620} />
          </div>
          <div className="design-details">
            <div className="flow-panel">
              <div className="research-subheading">
                <h3>User Flow</h3>
                <p>Rangkaian utama pemesanan dari kode meja hingga pembayaran.</p>
              </div>
              <div className="flow-steps">
                {flowSteps.map((step, index) => (
                  <article key={step.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div><h4>{step.title}</h4><p>{step.description}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="design-system-panel">
              <div className="research-subheading">
                <h3>UI Kit &amp; Design System</h3>
                <p>Warna dan komponen dari desain Senja Rasa.</p>
              </div>
              <div className="swatches">
                {designPalette.map((swatch) => (
                  <div key={swatch.hex}>
                    <span style={{ backgroundColor: swatch.hex }} />
                    <strong>{swatch.name}</strong>
                    <small>{swatch.hex}</small>
                  </div>
                ))}
              </div>
              <h4>Metode Pembayaran</h4>
              <div className="tag-list payment-tags">
                {paymentMethods.map((method) => <span key={method}>{method}</span>)}
              </div>
            </div>
          </div>
          <div className="menu-showcase">
            <div className="research-subheading">
              <h3>Menu dalam Desain</h3>
              <p>Contoh item, kategori, harga, dan informasi yang ditampilkan pada kartu menu.</p>
            </div>
            <div className="menu-grid">
              {menuItems.map((item) => (
                <article className="menu-card" key={item.name}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <div className="menu-card-content">
                    <div className="menu-meta"><span>{item.category}</span><span>★ {item.rating}</span></div>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <div className="menu-price"><strong>Rp{item.price.toLocaleString('id-ID')}</strong><span>{item.prepTime}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="prototype"
          number="4."
          title="Prototype"
          intro="Saya membangun prototipe high-fidelity di Figma yang mencakup perjalanan pengguna utama: memilih menu, menyesuaikan pesanan, melihat ringkasan, memilih pembayaran, hingga memantau pesanan."
        >
          <div className="prototype-layout">
            <PrototypeEmbed />
          </div>
        </Section>

        <Section
          id="test"
          number="5."
          title="Test"
          intro='Saya berfokus pada masalah inti: memastikan kemudahan dan kenyamanan pemesanan. Contoh Task: "Anda ingin memesan kopi dan camilan, temukan cara tercepat untuk memilih menu, menyesuaikan pesanan, dan membayar."'
        >
          <div className="test-grid">
            <div className="tester-card">
              <div className="tester-avatar">SR</div>
              <div>
                <h3>Peserta Usability Test</h3>
                <p>Profil peserta belum dipublikasikan.</p>
              </div>
            </div>
            <div className="test-results">
              <h3>Metode Testing</h3>
              <ul>
                <li><strong>Metode:</strong> Qualitative Testing</li>
                <li><strong>Teknik:</strong> Task-based testing + wawancara singkat</li>
                <li><strong>Jumlah Responden:</strong> Belum tersedia untuk usability test</li>
              </ul>
              <h3>Hasil Pengujian Task</h3>
              <p className="test-data-note">Rencana tugas ditampilkan di bawah; status, hasil, dan durasi belum dilengkapi dari sesi uji.</p>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Task</th><th>Status</th><th>Waktu</th></tr></thead>
                  <tbody>
                    {testTasks.map((task) => (
                      <tr key={task}><td>{task}</td><td>Belum diuji</td><td>Belum dicatat</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="feedback-grid">
            <div className="info-card">
              <h3>Feedback Pengguna</h3>
              <div className="feedback-question">
                <p>Q1: Apakah mudah menemukan menu yang dicari?</p>
                <p>Perlu dicatat langsung dari sesi pengujian.</p>
              </div>
              <div className="feedback-question">
                <p>Q2: Bagian mana yang paling membingungkan?</p>
                <p>Perlu dicatat langsung dari sesi pengujian.</p>
              </div>
            </div>
            <div className="info-card improvement-card">
              <h3>Hasil &amp; Perbaikan (Improvement)</h3>
              <p><strong>Before:</strong> Detail perbaikan belum didokumentasikan.</p>
              <p><strong>After:</strong> Perbaikan akan dicatat setelah hasil pengujian tersedia.</p>
            </div>
          </div>
          <div className="conclusion">
            <h3>Kesimpulan</h3>
            <p>
              Prototipe aplikasi "Senja Rasa" dirancang untuk kebutuhan pemesanan coffee shop.
              Pengembangan berikutnya berfokus pada validasi hasil pengujian, penyempurnaan alur,
              dan pengalaman pembayaran yang lebih jelas.
            </p>
          </div>
        </Section>

        <section className="creator">
          <div className="container">
            <h2>Creator Profile</h2>
            <div className="creator-card">
              <div className="creator-avatar">S</div>
              <h3>{profile.name}</h3>
              <p>{profile.nim}</p>
              <p>{profile.kelas} · {profile.campus}</p>
              <div className="creator-links">
                <a href={figmaUrl} target="_blank" rel="noreferrer">Figma UI</a>
                <a href={figjamUrl} target="_blank" rel="noreferrer">FigJam riset</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>Designed by {profile.name}</p>
        <span>Senja Rasa</span>
      </footer>
    </>
  )
}
