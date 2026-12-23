import { motion, useScroll } from 'framer-motion'
import type { ReactNode } from 'react'
import { safeHref } from '../utils/security'
// Spread onto any motion element: fades and rises once when it scrolls into view. `i` staggers list items.
export const rise = (i = 0) => ({
  initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, delay: Math.min(i, 5) * 0.08, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] },
})
export const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div {...rise()} transition={{ ...rise().transition, delay }}>{children}</motion.div>
)
export const SectionHead = ({ id, label, title }: { id: string; label: string; title: string }) => (
  <header className="sh">
    <motion.p className="mono" {...rise()}>{label}</motion.p>
    <div className="clip">
      <motion.h2 id={id} initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}>{title}</motion.h2>
    </div>
  </header>
)
export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a className={className} href={safeHref(href)} target={safeHref(href).startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
    {children}<span aria-hidden="true"> ↗</span><span className="sr"> (external link)</span></a>
)
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  return <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
}