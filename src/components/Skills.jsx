import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SKILLS } from '../data'
import SectionHeader from './SectionHeader'
import FadeIn from './FadeIn'

function SkillCard({ cat, tags, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, borderColor: 'rgba(0,229,255,0.35)' }}
      className="relative bg-[#111118] border border-[rgba(0,229,255,0.1)] p-6 overflow-hidden group transition-colors duration-300"
      style={{ clipPath: 'polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))' }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg,#00e5ff,#7c3aed)' }} />

      <p className="font-mono text-[0.65rem] text-[#00e5ff] tracking-[0.15em] uppercase mb-4">{cat}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <motion.span
            key={tag}
            whileHover={{ backgroundColor: 'rgba(0,229,255,0.12)', color: '#00e5ff' }}
            className="px-3 py-1 text-[0.75rem] font-mono text-[#e8e8f0] border border-[rgba(0,229,255,0.1)] bg-[rgba(0,229,255,0.04)] rounded-sm transition-colors duration-200 cursor-default"
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-16 relative z-10"
      style={{ background: '#0d0d14', borderTop: '1px solid rgba(0,229,255,0.08)', borderBottom: '1px solid rgba(0,229,255,0.08)' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="02 — Skills" title="Technical Arsenal" accentWord="Arsenal" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((s, i) => (
            <SkillCard key={s.cat} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
