import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (link) => {
    setMobileOpen(false)
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(5,5,8,0.9)] backdrop-blur-xl border-b border-[rgba(0,229,255,0.1)]'
          : 'bg-transparent'
      }`}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-syne font-extrabold text-lg tracking-widest cursor-pointer text-[#00e5ff]"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          LB<span className="text-white">.</span>
        </motion.div>

        <ul className="hidden md:flex items-center gap-8 list-none">
          {NAV_LINKS.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <button
                onClick={() => handleNav(link)}
                className="relative font-mono text-[0.72rem] text-[#6b7280] tracking-widest uppercase hover:text-[#00e5ff] transition-colors duration-200 group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00e5ff] transition-all duration-300 group-hover:w-full" />
              </button>
            </motion.li>
          ))}
        </ul>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-[5px] z-50 relative"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }}
            transition={{ duration: 0.3 }}
            className="block w-6 h-[2px] bg-white origin-center"
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="block w-6 h-[2px] bg-white"
          />
          <motion.span
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }}
            transition={{ duration: 0.3 }}
            className="block w-6 h-[2px] bg-white origin-center"
          />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[rgba(5,5,8,0.97)] flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleNav(link)}
                className="font-syne font-bold text-3xl text-white hover:text-[#00e5ff] transition-colors duration-200"
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
