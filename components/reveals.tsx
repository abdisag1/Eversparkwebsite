'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Shows each [data-reveal] element once, the first time it enters the screen. The area above the screen counts too, so a fast jump down the page leaves nothing hidden. */
export function Reveals() {
  const path = usePathname()
  useEffect(() => {
    // Tells the fallback in app/layout.tsx that the animation is running. If scripts arrive after 3 seconds, the page is already fully shown and stays that way.
    Object.assign(window, { revealsReady: true })
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-shown', ''); io.unobserve(e.target) }
    }, { rootMargin: '100000px 0px -10% 0px' })
    const scan = () => document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el))
    scan()
    // Pages can stream in after navigation, so watch for late arrivals too.
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [path])
  return null
}
