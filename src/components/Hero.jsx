import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HERO_PHRASES, STATS } from '../data'

export default function Hero() {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    const current = HERO_PHRASES[phraseIdx]
    let timeout

    if (!deleting) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => setCharIdx(c => c + 1), 90)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(c => c - 1), 50)
      } else {
        setDeleting(false)
        setPhraseIdx(i => (i + 1) % HERO_PHRASES.length)
      }
    }

    setText(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, phraseIdx])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center px-6 md:px-16 overflow-hidden"
    >
      {/* Ambient orb */}
      <div className="absolute right-[-200px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,229,255,0.07) 0%, rgba(124,58,237,0.05) 40%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Second orb bottom-left */}
      <div className="absolute left-[-100px] bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <motion.div
        className="relative z-10 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Available badge */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
          <span className="font-mono text-[0.7rem] text-[#00e5ff] tracking-[0.2em] uppercase">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-syne font-extrabold text-white leading-none tracking-tight mb-2"
          style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)' }}
        >
          Lakshan
        </motion.h1>
        <motion.h1
          variants={itemVariants}
          className="font-syne font-extrabold leading-none tracking-tight mb-6"
          style={{
            fontSize: 'clamp(3rem, 9vw, 6.5rem)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(0,229,255,0.45)',
          }}
        >
          Basnayake
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 mb-6"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)' }}
        >
          <span className="font-syne font-semibold text-[#6b7280]">{text}</span>
          <span
            className="inline-block w-[3px] bg-[#00e5ff]"
            style={{
              height: '1.1em',
              animation: 'blink 1s step-end infinite',
              verticalAlign: 'middle',
            }}
          />
        </motion.div>

        {/* Desc */}
        <motion.p
          variants={itemVariants}
          className="max-w-lg text-[#6b7280] leading-relaxed text-sm md:text-base mb-8"
        >
          IT&M graduate from the University of Moratuwa. I architect full-stack systems,
          build scalable APIs, and craft high-performance web applications that solve real problems.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex gap-4 flex-wrap mb-14">
          <a
            href="#projects"
            onClick={e => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-7 py-3 bg-[#00e5ff] text-black font-syne font-bold text-sm tracking-wide transition-all duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(0,229,255,0.4)]"
            style={{ clipPath: 'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))' }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={e => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-7 py-3 text-white font-syne font-bold text-sm tracking-wide border border-[rgba(0,229,255,0.2)] transition-all duration-200 hover:border-[#00e5ff] hover:text-[#00e5ff]"
            style={{ clipPath: 'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))' }}
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants} className="flex gap-8 flex-wrap">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.08 }}
              className="flex flex-col gap-1"
            >
              <span className="font-syne font-extrabold text-[#00e5ff] leading-none"
                style={{ fontSize: 'clamp(1.4rem, 3vw, 1.9rem)' }}>
                {s.num}
              </span>
              <span className="font-mono text-[0.62rem] text-[#6b7280] uppercase tracking-widest">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: 'float 2s ease-in-out infinite' }}
      >
        <span className="font-mono text-[0.6rem] text-[#6b7280] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, #00e5ff, transparent)' }} />
      </motion.div>

      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes float {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(-6px); }
        }
      `}</style>
    </section>
  )
}
