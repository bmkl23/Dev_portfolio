import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050508]">
      {/* Grid background */}
      <div className="grid-bg" />

      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="relative z-10 py-7 text-center font-mono text-[0.68rem] text-[#6b7280] border-t border-[rgba(0,229,255,0.08)]">
        Built with React + Vite by{' '}
        <span className="text-[#00e5ff]">Lakshan Basnayake</span> · Sri Lanka · 2025
      </footer>
    </div>
  )
}
