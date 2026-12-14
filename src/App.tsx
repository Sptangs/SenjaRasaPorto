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
  testFeedback,
  testImprovements,
  testTasks,
  lowFidelityImageUrl,
  uiKitImageUrl,
  userFlowImageUrl,
} from './content'

const navItems = [
  ['Empathize', 'empathize'],
  ['Solusi', 'define'],
  ['Proses', 'ideate'],
  ['Prototype', 'prototype'],
  ['Evaluasi', 'test'],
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

function DesignArtifactImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="design-artifact-image">
        <button
          type="button"
          className="design-artifact-preview"
          onClick={() => setOpen(true)}
          aria-label={`Perbesar ${title}`}
        >
          <img src={src} alt={alt} loading="lazy" />
          <span>Lihat resolusi penuh</span>
        </button>
      </div>
      {open && (
        <div className="artifact-lightbox" role="dialog" aria-modal="true" aria-label={title}>
          <button type="button" className="artifact-lightbox-close" onClick={() => setOpen(false)}>
            Tutup
          </button>
          <img src={src} alt={alt} />
        </div>
      )}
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
          intro="Orang suka memesan dari meja dan menikmati makanannya langsung. Riset Senja Rasa dimulai dari kebiasaan memilih menu, pengalaman membayar di coffee shop, serta hambatan yang membuat pemesanan terasa membingungkan."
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
          title="Proses Desain &amp; UI Kit"
          intro="Alur pengguna dipetakan lebih dulu, divalidasi lewat wireframe low-fidelity, lalu diterjemahkan menjadi UI Kit agar setiap layar terasa satu keluarga."
        >
          <div className="low-fidelity-embed low-fidelity-highlight">
            <div className="research-subheading">
              <h3>Low-Fidelity Wireframe</h3>
              <p>Struktur layar dan prioritas konten sebelum visual. Berikut kumpulan wireframe Senja Rasa dari Figma.</p>
            </div>
            <DesignArtifactImage
              src={lowFidelityImageUrl}
              alt="Kumpulan Low-Fidelity Wireframe Senja Rasa"
              title="Low-Fidelity Wireframe Senja Rasa"
            />
          </div>
          <div className="ui-kit-embed">
            <div className="research-subheading">
              <h3>Senja Rasa UI Kit</h3>
              <p>Palet warna, tipografi, komponen, metode pembayaran, dan ikon yang dipakai pada seluruh layar aplikasi.</p>
            </div>
            <DesignArtifactImage
              src={uiKitImageUrl}
              alt="UI Kit dan Design System Senja Rasa"
              title="UI Kit dan Design System Senja Rasa"
            />
          </div>
          <div className="user-flow-embed">
            <div className="research-subheading">
              <h3>User Flow</h3>
              <p>Perjalanan utama pengguna dari masuk lewat scan QR, menemukan menu, sampai menyelesaikan pembayaran.</p>
            </div>
            <DesignArtifactImage
              src={userFlowImageUrl}
              alt="User Flow Senja Rasa"
              title="User Flow Senja Rasa"
            />
          </div>
          <div className="artifacts-grid">
            {artifacts.map((artifact) => (
              <article className="artifact-card" key={artifact.title}>
                <div className="artifact-number">{String(artifacts.indexOf(artifact) + 1).padStart(2, '0')}</div>
                <h3>{artifact.title}</h3>
                <p>{artifact.text}</p>
              </article>
            ))}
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
                <p>Warna, tipografi, komponen form, kartu menu, serta ikonografi yang dipakai di seluruh layar Senja Rasa.</p>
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
          intro="Simulasi walkthrough internal terhadap lima task utama di prototipe Senja Rasa. Evaluasi ini meninjau alur desain, bukan sesi dengan responden."
        >
          <div className="test-overview">
            <div className="test-overview-main">
              <span className="test-kicker">EVALUASI INTERNAL · SENJA RASA</span>
              <h3>Walkthrough pemesanan dari meja</h3>
              <p>
                Pemeriksaan mencakup scan QR, pemilihan menu, keranjang, pembayaran, dan status pesanan.
              </p>
              <div className="test-scenario">
                <span>Skenario yang diuji</span>
                <p>
                  “Anda ingin memesan kopi dan camilan. Temukan cara tercepat untuk memilih menu,
                  menyesuaikan pesanan, dan membayar.”
                </p>
              </div>
            </div>
            <aside className="test-status-card">
              <span>Status pengujian</span>
              <strong>Evaluasi selesai</strong>
              <p>5 task ditinjau melalui simulasi prototipe.</p>
            </aside>
          </div>
          <div className="test-layout">
            <div className="test-tasks-panel">
              <div className="test-panel-heading">
                <div>
                  <span className="test-kicker">HASIL WALKTHROUGH</span>
                  <h3>Task yang ditinjau</h3>
                </div>
                <span className="test-task-count">05 TASK</span>
              </div>
              <ol className="test-task-list">
                {testTasks.map((task, index) => (
                  <li key={task.task}>
                    <span className="test-task-number">{String(index + 1).padStart(2, '0')}</span>
                    <div className="test-task-copy">
                      <p>{task.task}</p>
                      <small>{task.finding}</small>
                    </div>
                    <span className="test-task-status">{task.status}</span>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="test-method-panel">
              <span className="test-kicker">METODE EVALUASI</span>
              <h3>Task-based walkthrough</h3>
              <p>Alur prototipe ditinjau berdasarkan skenario pemesanan Senja Rasa.</p>
              <div className="test-method-detail">
                <span>Cakupan evaluasi</span>
                <strong>5 task utama</strong>
              </div>
              <div className="test-observation">
                <h4>Aspek yang diperiksa</h4>
                <ul>
                  <li>Kejelasan langkah pada alur pemesanan</li>
                  <li>Keterlihatan harga dan biaya layanan</li>
                  <li>Kejelasan konfirmasi status pesanan</li>
                </ul>
              </div>
            </aside>
          </div>
          <div className="feedback-grid">
            <div className="info-card">
              <span className="test-kicker">RINGKASAN SIMULASI</span>
              <h3>Feedback Pengguna</h3>
              <p className="feedback-disclaimer">
                Contoh masukan dari walkthrough internal, bukan kutipan responden nyata.
              </p>
              <div className="user-feedback-list">
                {testFeedback.map((feedback, index) => (
                  <article className="user-feedback-item" key={feedback.topic}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h4>{feedback.topic}</h4>
                      <p>{feedback.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="info-card improvement-card">
              <span className="test-kicker">ITERASI DESAIN</span>
              <h3>Hasil Perbaikan</h3>
              <div className="improvement-list">
                {testImprovements.map((improvement) => (
                  <article className="improvement-item" key={improvement.area}>
                    <h4>{improvement.area}</h4>
                    <div className="improvement-comparison">
                      <div>
                        <span>Sebelum</span>
                        <p>{improvement.before}</p>
                      </div>
                      <div>
                        <span>Sesudah</span>
                        <p>{improvement.after}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="conclusion">
            <h3>Kesimpulan Evaluasi</h3>
            <p>
              Prototype mencakup alur utama, termasuk filter rentang harga, rincian Service Charge 5%,
              dan pembayaran QRIS. Walkthrough internal ini dapat dilanjutkan dengan validasi langsung
              bersama pengguna.
            </p>
          </div>
        </Section>

      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer-cta">
            <p className="site-footer-eyebrow">✦ Senja Rasa · Coffee Shop Experience</p>
            <h2>Terima kasih sudah<br />menelusuri {profile.appName}.</h2>
            <p>{profile.tagline}</p>
            <a className="site-footer-cta-button" href={figmaPrototypeUrl} target="_blank" rel="noreferrer">
              Coba prototype-nya <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="site-footer-details">
            <div className="site-footer-person">
              <div className="site-footer-avatar" aria-hidden="true">S</div>
              <div>
                <h3>{profile.name}</h3>
                <p>NIM {profile.nim}</p>
                <p>{profile.kelas}</p>
                <p>{profile.campus}</p>
              </div>
            </div>
            <div className="site-footer-role">
              <span>Peran</span>
              <p>{profile.role}</p>
            </div>
            <div className="site-footer-navigation">
              <h3>Jelajahi</h3>
              <nav aria-label="Navigasi footer">
                {navItems.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </nav>
            </div>
            <div className="site-footer-project">
              <a className="site-footer-brand" href="#top" aria-label={`${profile.appName}, kembali ke atas`}>
                <img src={brandLogo} alt="" />
                <span>{profile.appName}</span>
              </a>
              <a className="site-footer-back-to-top" href="#top">Kembali ke atas ↑</a>
            </div>
          </div>
          <div className="site-footer-bottom">
            <span>© 2026 {profile.name}. UI/UX Case Study, {profile.campus}.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
