import { useEffect, useState } from 'react'
import { ThemeToggle } from './ThemeToggle'
const items = [['person', 'Person'], ['journey', 'Journey'], ['lab', 'Laboratory'], ['tech', 'Tech'], ['achievements', 'Achievements'], ['connect', 'Connect']]
export default function Nav() {
  const [active, setActive] = useState(''); const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <nav className="nav" aria-label="Primary">
      <a href={`${import.meta.env.BASE_URL}?view=engineer#origin`} className="logo">Nishant<span>.</span></a>
      <div className="nav-actions">
        <ul id="menu" className={open ? 'open' : ''}>
          <li><a href={import.meta.env.BASE_URL} onClick={() => setOpen(false)}>Home</a></li>
          <li><a href={`${import.meta.env.BASE_URL}?view=personal`} onClick={() => setOpen(false)}>Personal</a></li>
          {items.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <ThemeToggle compact />
        <button className="burger mono" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
    </nav>
  )
}