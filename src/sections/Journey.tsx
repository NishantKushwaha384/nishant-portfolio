import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { timeline } from '../data/timeline'
import { Ext, SectionHead, rise } from '../components/ui'
const label = { done: 'Completed', now: 'Now', next: 'Planned' }
export default function Journey() {
  const [open, setOpen] = useState<number | null>(1)
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] }) // the line draws as you scroll
  return (
    <section id="journey" className="wrap sec" aria-labelledby="t-journey">
      <SectionHead id="t-journey" label="The journey" title="Still becoming." />
      <ol className="timeline" ref={ref}>
        <motion.span className="tline" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
        {timeline.map((m, i) => (
          <motion.li key={m.date + m.title} className={`tl ${m.status}`} {...rise(i)}>
            <button className="row-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              <span className="mono">{m.date}</span>
              <span><span className="mono badge">{label[m.status]}</span><h3>{m.title}</h3><span className="muted">{m.summary}</span></span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div className="more" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  {m.image && <img src={m.image} alt="" loading="lazy" />}
                  <ul>{m.details?.map((d) => <li key={d}>{d}</li>)}</ul>
                  {m.links?.map((l) => <Ext key={l.href} href={l.href}>{l.label}</Ext>)}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}