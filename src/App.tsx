import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import { ScrollProgress } from './components/ui'
import ProjectModal from './components/ProjectModal'
import { ThemeProvider } from './components/ThemeToggle'
import Hero from './sections/Hero'
import About from './sections/About'
import Journey from './sections/Journey'
import Lab from './sections/Lab'
import Tech from './sections/Tech'
import Achievements from './sections/Achievements'
import Connect from './sections/Connect'
import LandingPage from './sections/LandingPage'
import PersonalPage from './sections/PersonalPage'
import type { Project } from './data/projects'
export default function App() {
  const [project, setProject] = useState<Project | null>(null)
  const closeProject = useCallback(() => setProject(null), [])
  const route = new URLSearchParams(location.search).get('view') ?? (location.pathname.startsWith(import.meta.env.BASE_URL)
    ? location.pathname.slice(import.meta.env.BASE_URL.length).replace(/^\/+|\/+$/g, '')
    : location.pathname.replace(/^\/+|\/+$/g, ''))
  useEffect(() => { // cursor-reactive light, fine pointers only
    if (!matchMedia('(pointer:fine)').matches) return
    const move = (e: PointerEvent) => { document.body.style.setProperty('--mx', e.clientX + 'px'); document.body.style.setProperty('--my', e.clientY + 'px') }
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move)
  }, [])
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {route === 'engineer' ? (
          <>
            <a className="skip" href="#person">Skip to content</a>
            <ScrollProgress />
            <Nav />
            <main><Hero /><About /><Journey /><Lab onOpen={setProject} /><Tech /><Achievements /><Connect /></main>
            <AnimatePresence mode="wait">{project && <ProjectModal key={project.slug} p={project} onClose={closeProject} />}</AnimatePresence>
          </>
        ) : route === 'personal' ? <PersonalPage /> : <LandingPage />}
      </MotionConfig>
    </ThemeProvider>
  )
}