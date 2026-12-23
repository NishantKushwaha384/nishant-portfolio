import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeToggle'
// A small neural-network-style structure drawn in 3D on a canvas (no extra dependencies).
const LAYERS = [4, 6, 6, 3]
export default function ArchViz() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext('2d')!
    const animate = !matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches
    const dark = theme === 'dark'
    const nodes: { x: number; y: number; z: number; l: number }[] = []
    LAYERS.forEach((n, l) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + l * 0.5; nodes.push({ x: (l - (LAYERS.length - 1) / 2) * 0.7, y: Math.cos(a) * 0.55, z: Math.sin(a) * 0.55, l }) } })
    const edges: [number, number][] = []
    nodes.forEach((a, i) => nodes.forEach((b, j) => { if (b.l === a.l + 1) edges.push([i, j]) }))
    let w = 0, h = 0, raf = 0, ang = 0.6, tilt = 0.25, target = 0.25
    const size = () => { const d = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    const proj = (n: { x: number; y: number; z: number }) => {
      const x = n.x * Math.cos(ang) - n.z * Math.sin(ang), z = n.x * Math.sin(ang) + n.z * Math.cos(ang)
      const y2 = n.y * Math.cos(tilt) - z * Math.sin(tilt), z2 = n.y * Math.sin(tilt) + z * Math.cos(tilt)
      const s = 2.6 / (2.6 + z2); return { x: w / 2 + x * s * w * 0.34, y: h / 2 + y2 * s * w * 0.34, s }
    }
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const p = nodes.map(proj)
      edges.forEach(([i, j], k) => {
        const a = p[i], b = p[j]
        const alpha = 0.08 + 0.18 * ((a.s + b.s) / 2 - 0.7)
        ctx.strokeStyle = dark ? `rgba(255,255,255,${alpha})` : `rgba(47,74,99,${alpha * 1.4})`
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        if (animate) {
          const f = (t * 0.00035 + k * 0.137) % 1
          ctx.fillStyle = dark ? 'rgba(255,255,255,.9)' : 'rgba(54,112,130,.9)'
          ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 1.4, 0, 6.3); ctx.fill()
        }
      })
      p.forEach((q) => {
        ctx.fillStyle = dark ? '#f4f2f7' : '#2f6579'
        ctx.beginPath(); ctx.arc(q.x, q.y, 2.6 * q.s, 0, 6.3); ctx.fill()
      })
    }
    const loop = (t: number) => { ang += 0.0035; tilt += (target - tilt) * 0.05; draw(t); raf = requestAnimationFrame(loop) }
    const move = (e: PointerEvent) => { target = 0.25 + (e.clientY / innerHeight - 0.5) * 0.6 }
    const resize = () => { size(); if (!animate) draw(0) }
    const ro = new ResizeObserver(resize)
    ro.observe(c)
    addEventListener('resize', resize)
    resize()
    if (!animate) draw(0); else { raf = requestAnimationFrame(loop); addEventListener('pointermove', move) }
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      removeEventListener('resize', resize)
      ro.disconnect()
    }
  }, [theme])
  return <canvas ref={ref} className="archcanvas" aria-hidden="true" />
}