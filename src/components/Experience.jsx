import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { EXPERIENCE } from '../data'
import SectionHeader from './SectionHeader'
import FadeIn from './FadeIn'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-16 relative z-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeader index="03 — Experience" title="Where I've Worked" accentWord="Worked" />

        {EXPERIENCE.map((exp, ei) => (
          <ExperienceItem key={exp.company} exp={exp} index={ei} />
        ))}
      </div>
    </section>
  )
}

function ExperienceItem({ exp, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="grid md:grid-cols-[160px_1fr] gap-6 relative pb-12"
    >
      {/* Timeline line */}
      <div className="hidden md:block absolute left-[160px] top-2 bottom-0 w-px"
        style={{ background: 'linear-gradient(to bottom, rgba(0,229,255,0.4), transparent)' }} />

      {/* Dot */}
      <div className="hidden md:block absolute left-[156px] top-[6px] w-[9px] h-[9px] rounded-full bg-[#00e5ff]"
        style={{ boxShadow: '0 0 12px #00e5ff' }} />

      {/* Date */}
      <div className="font-mono text-[0.72rem] text-[#6b7280] leading-relaxed md:text-right md:pr-8 pt-1">
        {exp.period}
      </div>

      {/* Content */}
      <div className="md:pl-10">
        <h3 className="font-syne font-bold text-white text-xl mb-1">{exp.company}</h3>
        <p className="font-mono text-[0.8rem] text-[#00e5ff] mb-5">{exp.role}</p>
        <ul className="flex flex-col gap-3">
          {exp.points.map((point, pi) => (
            <motion.li
              key={pi}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + pi * 0.06 }}
              className="relative pl-5 text-sm text-[#6b7280] leading-relaxed"
            >
              <span className="absolute left-0 text-[#00e5ff] text-xs top-[2px]">▸</span>
              {/* Highlight percentages */}
              {point.split(/(\d+%|\d+\+)/).map((part, i) =>
                /\d+%|\d+\+/.test(part)
                  ? <strong key={i} className="text-[#39ff14] font-semibold">{part}</strong>
                  : part
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
