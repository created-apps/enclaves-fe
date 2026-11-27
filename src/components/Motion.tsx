'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Adds scroll reveals and number count-ups. Everything stays visible without JS or with reduced motion.
export default function Motion() {
  const path = usePathname()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    document.documentElement.classList.add('anim')
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.classList.add('is-in')
        el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
        io.unobserve(el)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path])
  return null
}

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count)
  const t0 = performance.now(), dur = 1100
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur)
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))))
    if (k < 1) requestAnimationFrame(tick)
  }
  el.textContent = '0'
  requestAnimationFrame(tick)
}
