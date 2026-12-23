import { useEffect, useState } from 'react'
// Types the lines out one character at a time; shows everything at once if reduced motion is on.
export function useTypewriter(lines: string[], speed = 30) {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const total = lines.join('\n').length
  const [n, setN] = useState(reduce ? total : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setN((v) => (v >= total ? v : v + 1)), speed)
    return () => clearInterval(t)
  }, [reduce, total, speed])
  let left = n
  return lines.map((l) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s })
}