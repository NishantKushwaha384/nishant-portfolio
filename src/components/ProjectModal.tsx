import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'
import { Ext } from './ui'

const EASE = [0.22, 1, 0.36, 1] as const

const contentRise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.36, delay, ease: EASE },
})

export default function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current()
    const prevOverflow = document.body.style.overflow
    const prevPaddingRight = document.body.style.paddingRight
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth

    document.addEventListener('keydown', key)
    if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      document.removeEventListener('keydown', key)
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPaddingRight
    }
  }, [])

  return (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.26, ease: EASE }}
      onClick={onClose}
    >
      <motion.article
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-t"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 20, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985, transition: { duration: 0.22, ease: EASE } }}
        transition={{ duration: 0.38, ease: EASE }}
      >
        <button ref={closeRef} className="btn close mono" aria-label="Close case study" onClick={onClose}>Close</button>
        <motion.div {...contentRise(0.06)}>
          <p className="mono">{p.kicker} · {p.status}</p>
          <h3 id="pm-t" className="big">{p.title}</h3>
          <p className="lead">{p.summary}</p>
          <p className="tags">{p.stack.map((s) => <span key={s} className="mono tag">{s}</span>)}</p>
        </motion.div>
        {p.diagram && (
          <motion.ol className="flow" aria-label="Architecture" {...contentRise(0.12)}>
            {p.diagram.map((d) => <li key={d} className="mono">{d}</li>)}
          </motion.ol>
        )}
        <motion.div {...contentRise(0.16)}>
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h4>{s.heading}</h4>
              {s.body.map((t) => <p key={t}>{t}</p>)}
            </section>
          ))}
          {p.media?.map((m) => (
            <figure key={m.src}>
              <img src={m.src} alt={m.alt} loading="lazy" />
              {m.caption && <figcaption className="mono">{m.caption}</figcaption>}
            </figure>
          ))}
          {p.history && (
            <section>
              <h4>Development history</h4>
              <ul className="hist">
                {p.history.map((h) => <li key={h.note}><span className="mono">{h.date}</span> {h.note}</li>)}
              </ul>
            </section>
          )}
          <p className="cta">
            {p.repo && <Ext className="btn pri" href={p.repo}>GitHub</Ext>}
            {p.demo && <Ext className="btn" href={p.demo}>Live demo</Ext>}
          </p>
        </motion.div>
      </motion.article>
    </motion.div>
  )
}
