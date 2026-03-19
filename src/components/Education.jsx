import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { EDUCATION } from '../data'
import SectionHeader from './SectionHeader'

function EduCard({ edu, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, borderColor: 'rgba(0,229,255,0.25)' }}
      className="relative bg-[#111118] border border-[rgba(0,229,255,0.1)] p-7 overflow-hidden transition-all duration-300"
    >
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: 'linear-gradient(to bottom, #00e5ff, #7c3aed)' }} />

      <p className="font-mono text-[0.68rem] text-[#00e5ff] tracking-widest uppercase mb-2">{edu.period}</p>
      <h3 className="font-syne font-bold text-white text-base leading-snug mb-1">{edu.degree}</h3>
      <p className="text-sm text-[#6b7280] mb-4">{edu.school}</p>

      {edu.detail && (
        <p className="text-[0.8rem] text-[#6b7280] leading-relaxed">{edu.detail}</p>
      )}

      {edu.highlights && (
        <div className="flex flex-wrap gap-4 mt-2">
          {edu.highlights.map(h => (
            <div key={h.label} className="flex flex-col gap-1">
              <span className="font-syne font-bold text-[#39ff14] text-lg leading-none">{h.value}</span>
              <span className="font-mono text-[0.6rem] text-[#6b7280] uppercase tracking-widest">{h.label}</span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-16 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="05 — Education" title="Academic Background" accentWord="Background" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu, i) => (
            <EduCard key={edu.degree} edu={edu} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
