'use client'
import { useEffect, useRef } from 'react'

/** Large statement whose words light up one at a time, in reading order, as the reader scrolls. */
export function Tagline({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(/\s+/)
  useEffect(() => {
    const el = ref.current!
    const spans = [...el.querySelectorAll<HTMLElement>('[data-word]')]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const start = innerHeight * 0.85, end = innerHeight * 0.4
      const lit = Math.round(Math.min(1, Math.max(0, (start - r.top) / (start - end))) * spans.length)
      spans.forEach((s, i) => { s.style.opacity = i < lit ? '1' : '0.3' })
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [text])
  return (
    <p ref={ref} className="heading-2 max-w-[880px] text-white">
      {words.map((w, i) => <span key={i}><span data-word className="transition-opacity duration-500">{w}</span>{i < words.length - 1 ? ' ' : ''}</span>)}
    </p>
  )
}
