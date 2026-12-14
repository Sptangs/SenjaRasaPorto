import { useEffect, useState } from 'react'
import AboutSkills from './components/AboutSkills'
import ContactFooter from './components/ContactFooter'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import SenjaRasaShowcase from './components/SenjaRasaShowcase'

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('porto-theme')
    if (saved) return saved === 'dark'
    return true
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    localStorage.setItem('porto-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero />
        <SenjaRasaShowcase />
        <AboutSkills />
        <Projects />
        <Experience />
      </main>
      <ContactFooter />
    </div>
  )
}
