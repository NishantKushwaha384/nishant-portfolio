import { motion } from 'framer-motion'
import { achievements } from '../data/achievements'
import { Ext, SectionHead, rise } from '../components/ui'
export default function Achievements() {
  return (
    <section id="achievements" className="wrap sec" aria-labelledby="t-ach">
      <SectionHead id="t-ach" label="Achievements" title="Small wins, recorded." />
      {achievements.length === 0 ? (
        <p className="muted">Nothing here yet. Add entries in src/data/achievements.ts.</p>
      ) : (
        <div className="lab-grid">
          {achievements.map((a, i) => (
            <motion.article key={a.title} className="card" {...rise(i)}>
              <p className="mono meta"><span>{a.category}</span><span>{a.date}</span></p>
              <h3 className="card-title ach-title">{a.title}</h3>
              <p className="muted">{a.org}</p>
              <p>{a.description}</p>
              {a.link && <div className="card-links"><Ext className="btn" href={a.link}>View</Ext></div>}
            </motion.article>
          ))}
        </div>
      )}
    </section>
  )
}