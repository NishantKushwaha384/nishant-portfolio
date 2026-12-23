import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import SocialLinks from '../components/SocialLinks'
import { ThemeToggle } from '../components/ThemeToggle'

const base = import.meta.env.BASE_URL
const TOTAL_STEPS = 7
const EASE = [0.22, 1, 0.36, 1] as const

const KICKER = 'A SMALL INTRODUCTION'
const H1_LINE_1 = 'Two sides.'
const H1_LINE_2 = 'One ongoing story.'
const LEAD = 'Choose where you’d like to begin.'

const TYPING_TARGET: Record<number, { length: number; speed: number; pause: number }> = {
  1: { length: KICKER.length, speed: 24, pause: 1000 },
  2: { length: H1_LINE_1.length, speed: 28, pause: 1000 },
  5: { length: H1_LINE_2.length, speed: 28, pause: 1000 },
  6: { length: LEAD.length, speed: 22, pause: 1000 },
}

export default function LandingPage() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? TOTAL_STEPS : 0)
  const [typed, setTyped] = useState(0)
  const [skipped, setSkipped] = useState(Boolean(reduce))
  const done = step >= TOTAL_STEPS

  useEffect(() => {
    if (reduce || skipped || step >= TOTAL_STEPS) return

    const cfg = TYPING_TARGET[step]
    if (cfg) {
      if (typed < cfg.length) {
        const timer = window.setTimeout(() => setTyped((c) => c + 1), cfg.speed)
        return () => window.clearTimeout(timer)
      }
      const nextTimer = window.setTimeout(() => {
        setTyped(0)
        setStep((prev) => Math.min(prev + 1, TOTAL_STEPS))
      }, cfg.pause)
      return () => window.clearTimeout(nextTimer)
    }

    const delay = step === 0 ? 750 : 1000
    const timer = window.setTimeout(() => {
      setTyped(0)
      setStep((prev) => Math.min(prev + 1, TOTAL_STEPS))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [step, typed, skipped, reduce])

  const slide = (targetStep: number, offset: { x?: number; y?: number; scale?: number } = { y: 26 }) => {
    const visible = step >= targetStep
    return {
      initial: reduce
        ? { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
        : { opacity: 0, x: offset.x ?? 0, y: offset.y ?? 0, scale: offset.scale ?? 0.985, filter: 'blur(8px)' },
      animate: visible
        ? { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
        : { opacity: 0, x: offset.x ?? 0, y: offset.y ?? 0, scale: offset.scale ?? 0.985, filter: 'blur(8px)' },
      transition: { duration: skipped ? 0.18 : 0.56, ease: EASE },
    }
  }

  const getCharCount = (targetStep: number, maxLength: number) => {
    if (reduce || skipped || step > targetStep) return maxLength
    if (step === targetStep) return Math.min(typed, maxLength)
    return 0
  }

  const isTyping = (targetStep: number) => !reduce && !skipped && step === targetStep

  const kickerCount = getCharCount(1, KICKER.length)
  const h1Line1Count = getCharCount(2, H1_LINE_1.length)
  const h1Line2Count = getCharCount(5, H1_LINE_2.length)
  const showLine2 = reduce || skipped || step >= 5
  const leadCount = getCharCount(6, LEAD.length)

  const handleSkipOrReplay = () => {
    if (done) {
      setSkipped(false)
      setTyped(0)
      setStep(0)
    } else {
      setSkipped(true)
      setStep(TOTAL_STEPS)
    }
  }

  return (
    <>
      <header className="portal-nav wrap">
        <motion.a href={base} className="logo" {...slide(0, { y: -14 })}>
          {profile.name}<span>.</span>
        </motion.a>
        <div className="portal-controls">
          <span className="mono portal-loc">KATHMANDU, NEPAL</span>
          <div className="portal-btn-group" role="group" aria-label="Homepage controls">
            <button
              type="button"
              className="ctrl-btn"
              onClick={handleSkipOrReplay}
              aria-label={done ? 'Replay intro animation' : 'Skip intro animation'}
            >
              {done ? 'Replay intro' : 'Skip animation'}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="portal wrap">
        <section className="portal-content" aria-labelledby="portal-title">
          <motion.div className="portal-kicker-row" {...slide(1, { y: 18 })}>
            <p className="mono">
              <span className="sr">{KICKER}</span>
              <span className="type-wrap" aria-hidden="true">
                <span className="type-ghost">{KICKER}</span>
                <span className="type-live">
                  {KICKER.slice(0, kickerCount)}
                  {isTyping(1) && <span className="type-caret" />}
                </span>
              </span>
            </p>
            {!done && (
              <div className="slideshow-dots" aria-hidden="true">
                {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                  <span key={i} className={i + 1 <= step ? 'on' : ''} />
                ))}
              </div>
            )}
          </motion.div>
          <motion.h1 id="portal-title" {...slide(2, { y: 24, scale: 0.985 })}>
            <span className="sr">{H1_LINE_1} {H1_LINE_2}</span>
            <span className="type-wrap" aria-hidden="true">
              <span className="type-ghost">{H1_LINE_1}<br /><em>{H1_LINE_2}</em></span>
              <span className="type-live">
                {H1_LINE_1.slice(0, h1Line1Count)}
                {isTyping(2) && <span className="type-caret" />}
                {showLine2 && (
                  <>
                    <br />
                    <em>{H1_LINE_2.slice(0, h1Line2Count)}</em>
                    {isTyping(5) && <span className="type-caret" />}
                  </>
                )}
              </span>
            </span>
          </motion.h1>
          <motion.p className="lead" {...slide(6, { y: 20 })}>
            <span className="sr">{LEAD}</span>
            <span className="type-wrap" aria-hidden="true">
              <span className="type-ghost">{LEAD}</span>
              <span className="type-live">
                {LEAD.slice(0, leadCount)}
                {isTyping(6) && <span className="type-caret" />}
              </span>
            </span>
          </motion.p>
          <div className="portal-paths">
            <motion.a
              className="portal-card"
              href={`${base}?view=engineer`}
              style={{ pointerEvents: step >= 3 ? 'auto' : 'none' }}
              whileHover={step >= 3 ? { y: -4, transition: { duration: 0.2 } } : undefined}
              {...slide(3, { x: -24, y: 18, scale: 0.97 })}
            >
              <span className="mono">01 / ENGINEER</span>
              <strong>What I build</strong>
              <span>Projects, technology, and the work in progress.</span>
              <b>Explore the portfolio <span aria-hidden="true">↗</span></b>
            </motion.a>
            <motion.a
              className="portal-card"
              href={`${base}?view=personal`}
              style={{ pointerEvents: step >= 4 ? 'auto' : 'none' }}
              whileHover={step >= 4 ? { y: -4, transition: { duration: 0.2 } } : undefined}
              {...slide(4, { x: 24, y: 18, scale: 0.97 })}
            >
              <span className="mono">02 / PERSONAL</span>
              <strong>Who I am</strong>
              <span>Curiosity, perspective, and the person beyond the code.</span>
              <b>Get to know me <span aria-hidden="true">↗</span></b>
            </motion.a>
          </div>
          <motion.div
            className="portal-connect"
            style={{ pointerEvents: step >= 7 ? 'auto' : 'none' }}
            {...slide(7, { y: 18 })}
          >
            <span className="mono">OR CONNECT DIRECTLY</span>
            <SocialLinks className="logos quick-socials" />
          </motion.div>
        </section>
      </main>
    </>
  )
}
