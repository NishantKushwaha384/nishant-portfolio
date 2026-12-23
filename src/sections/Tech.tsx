import { motion } from 'framer-motion'
import { tech } from '../data/tech'
import { SectionHead, rise } from '../components/ui'
export default function Tech() {
  return (
    <section id="tech" className="wrap sec" aria-labelledby="t-tech">
      <SectionHead id="t-tech" label="The toolkit" title="Technology I work with." />
      {tech.length === 0 ? (
        <p className="muted">Nothing here yet. Add groups in src/data/tech.ts.</p>
      ) : (
        <div className="lab-grid">
          {tech.map((g, i) => (
            <motion.article key={g.group} className="card" {...rise(i)}>
              <h3 className="card-title ach-title">{g.group}</h3>
              <ul className="tech-list">
                {g.items.map((t) => (
                  <li key={t.name}><span>{t.name}</span>{t.note && <span className="mono">{t.note}</span>}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  )
}