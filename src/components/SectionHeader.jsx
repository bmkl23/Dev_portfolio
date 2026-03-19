import FadeIn from './FadeIn'

export default function SectionHeader({ index, title, accentWord }) {
  const parts = title.split(accentWord)
  return (
    <>
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-[0.68rem] text-[#00e5ff] tracking-[0.2em] uppercase">{index}</span>
          <div className="flex-1 h-px bg-[rgba(0,229,255,0.12)]" />
        </div>
      </FadeIn>
      <FadeIn delay={0.05}>
        <h2 className="font-syne font-extrabold text-white mb-12 tracking-tight"
          style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
          {parts[0]}<em className="not-italic text-[#00e5ff]">{accentWord}</em>{parts[1]}
        </h2>
      </FadeIn>
    </>
  )
}
