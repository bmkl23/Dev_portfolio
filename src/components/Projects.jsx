import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { PROJECTS } from '../data'
import SectionHeader from './SectionHeader'

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`relative bg-[#111118] border border-[rgba(0,229,255,0.1)] p-7 overflow-hidden group transition-all duration-300 hover:border-[rgba(0,229,255,0.3)] ${
        project.featured ? 'md:col-span-2' : ''
      }`}
      style={{ clipPath: 'polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))' }}
    >
      {/* Radial glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%)' }} />

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-5 right-7 font-mono text-[0.6rem] text-[#39ff14] tracking-widest uppercase border border-[rgba(57,255,20,0.2)] px-2 py-1">
          Featured
        </div>
      )}

      {/* Number */}
      <div className="font-syne font-extrabold text-[3.5rem] leading-none text-[rgba(0,229,255,0.05)] mb-2 select-none">
        {project.num}
      </div>

      {/* Title */}
      <h3 className="font-syne font-bold text-white text-[1rem] leading-snug mb-3 group-hover:text-[#00e5ff] transition-colors duration-300">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-[0.83rem] text-[#6b7280] leading-relaxed mb-5">{project.desc}</p>

      {/* Stack badges */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.stack.map(s => (
          <span key={s}
            className="px-2 py-[3px] font-mono text-[0.68rem] text-[#a78bfa] bg-[rgba(124,58,237,0.08)] border border-[rgba(124,58,237,0.18)] rounded-sm">
            {s}
          </span>
        ))}
      </div>

      {/* GitHub link */}
      <motion.a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ x: 4 }}
        className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-[#6b7280] hover:text-[#00e5ff] transition-colors duration-200 tracking-widest uppercase"
      >
        View on GitHub
        <span className="text-base">→</span>
      </motion.a>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-16 relative z-10"
      style={{ background: '#0d0d14', borderTop: '1px solid rgba(0,229,255,0.08)', borderBottom: '1px solid rgba(0,229,255,0.08)' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="04 — Projects" title="Things I've Built" accentWord="Built" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.num} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
