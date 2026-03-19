import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CONTACT } from '../data'
import SectionHeader from './SectionHeader'
import FadeIn from './FadeIn'

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-16 relative z-10"
      style={{ background: '#0d0d14', borderTop: '1px solid rgba(0,229,255,0.08)' }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <SectionHeader index="06 — Contact" title="Let's Connect" accentWord="Connect" />

        <FadeIn delay={0.1}>
          <p className="text-sm text-[#6b7280] leading-relaxed mb-10">
            Open to full-time roles, freelance projects, and interesting collaborations.
            Reach out through any channel below.
          </p>
        </FadeIn>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACT.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ y: -4, borderColor: '#00e5ff' }}
              className="flex flex-col items-center gap-2 p-5 bg-[#111118] border border-[rgba(0,229,255,0.1)] text-[#e8e8f0] no-underline transition-all duration-300 hover:text-[#00e5ff] group"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm">{item.value}</span>
              <span className="font-mono text-[0.62rem] text-[#6b7280] uppercase tracking-widest group-hover:text-[#00e5ff] transition-colors duration-200">
                {item.label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
