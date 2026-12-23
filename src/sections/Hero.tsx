import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import ArchViz from '../components/ArchViz'
import { useTypewriter } from '../components/useTypewriter'
const LINES = ['> booting nishant.identity', '> layers: curiosity / CS / intelligence', '> status: still becoming', '> click to reveal']
export default function Hero() {
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches)
  const lines = useTypewriter(LINES)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const py = useTransform(scrollY, [0, 700], [0, -70]) // portrait drifts up slightly as you scroll
  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)')
    const update = () => setIsMobile(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return (
    <section id="origin" className="hero wrap" aria-labelledby="h1">
      <div>
        <motion.p className="mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>THE DIGITAL IDENTITY</motion.p>
        <motion.h1 id="h1" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
          Curious by nature.<br /><em>Engineer by choice.</em></motion.h1>
        <p className="lead">{profile.intro}</p>
        <p className="cta"><a className="btn pri" href="#lab">Explore my work</a><a className="btn" href="#connect">Let’s connect</a></p>
        <p className="mono status"><span className="dot" aria-hidden="true" />{profile.status}</p>
      </div>
      <motion.figure className={`portrait ${open ? 'revealed' : ''}`} style={reduce || isMobile ? undefined : { y: py }}>
        <span className="orbit" aria-hidden="true" /><span className="orbit o2" aria-hidden="true" />
        <div className="stage">
          <img src={profile.portrait} alt={profile.portraitAlt} width={182} height={339} />
          <button className={`arch ${open ? 'gone' : ''}`} aria-pressed={open} aria-label={open ? 'Show the 3D architecture again' : 'Click to reveal the portrait'} onClick={() => setOpen(!open)}>
            <ArchViz />
            <span className="term mono" aria-hidden="true">{lines.map((l, i) => <span key={i} className={i === LINES.length - 1 ? 'ac blink' : ''}>{l}{'\n'}</span>)}</span>
          </button>
        </div>
        <figcaption className="mono">NISHANT KUSHWAHA / AI ENGINEERING / NEPAL</figcaption>
      </motion.figure>
    </section>
  )
}