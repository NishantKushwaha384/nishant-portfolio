import { motion } from 'framer-motion'
import { projects, type Project } from '../data/projects'
import { Ext, SectionHead, rise } from '../components/ui'
export default function Lab({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="lab" className="wrap sec" aria-labelledby="t-lab">
      <SectionHead id="t-lab" label="The laboratory" title="Things I’ve built." />
      <div className="lab-grid">
        {projects.map((p, i) => (
          <motion.article key={p.slug} className="card" {...rise(i)}>
            <p className="mono">{p.status}</p>
            <h3 className="card-title">{p.title}</h3>
            <p className="muted">{p.kicker}</p>
            <p>{p.summary}</p>
            <p className="mono sublabel">Tech used</p>
            <p className="tags">{p.stack.map((s) => <span key={s} className="mono tag">{s}</span>)}</p>
            <div className="card-links">
              <button className="btn pri" onClick={() => onOpen(p)} aria-haspopup="dialog">Case study</button>
              {p.demo ? <Ext className="btn" href={p.demo}>Live demo</Ext> : <span className="mono nolink">No live demo yet</span>}
              {p.repo && <Ext className="btn" href={p.repo}>GitHub</Ext>}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}