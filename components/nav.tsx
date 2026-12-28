'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export function Nav({ links }: { links: [string, string][] }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const current = (href: string) => path === href || path.startsWith(href + '/')

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const wide = matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); toggle.current?.focus() }
      if (e.key !== 'Tab') return
      // Keep keyboard focus between the toggle and the open menu.
      const stops = [toggle.current!, ...panel.current!.querySelectorAll<HTMLElement>('a')]
      const at = stops.indexOf(document.activeElement as HTMLElement)
      e.preventDefault()
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus()
    }
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', onKey); wide.addEventListener('change', close)
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', onKey); wide.removeEventListener('change', close) }
  }, [open])

  return (
    <header>
      <div className="pointer-events-none fixed inset-x-0 top-100 z-50 flex justify-center px-200 lg:top-200">
        <nav aria-label="Main" className="pointer-events-auto flex w-full max-w-[560px] items-center justify-between gap-400 rounded-2xl border border-line bg-paper/85 p-75 backdrop-blur-xl lg:w-auto lg:max-w-none">
          <Link href="/" className="rounded-lg px-75 py-50" aria-label="Ever Spark Technologies, home">
            <Image src="/brand/logo-horizontal.png" alt="" width={170} height={32} loading="eager" className="h-auto w-[150px] sm:w-[170px]" />
          </Link>
          <ul className="hidden items-center gap-50 lg:flex">
            {links.map(([label, href]) => (
              <li key={href}><Link href={href} aria-current={current(href) ? 'page' : undefined} className="title-4 block rounded-lg px-100 py-75 text-soft transition-colors hover:bg-mist hover:text-ink aria-[current]:bg-leaf-tint aria-[current]:text-leaf">{label}</Link></li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary btn-sm hidden lg:inline-flex">Request a quote</Link>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="burger relative grid size-[40px] place-items-center rounded-lg transition-colors hover:bg-mist lg:hidden">
            <span /><span />
          </button>
        </nav>
      </div>
      <div ref={panel} id="menu" data-open={open} className="menu-panel fixed inset-0 z-40 overflow-y-auto bg-paper/95 backdrop-blur-2xl lg:hidden">
        <div className="wrap flex min-h-full flex-col pt-900 pb-400">
          <ul className="flex flex-col gap-50 pt-200">
            {[...links, ['Request a quote', '/contact'] as [string, string]].map(([label, href], i, all) => (
              <li key={href + label} style={{ '--i': i } as React.CSSProperties}>
                {i === all.length - 1
                  ? <Link href={href} onClick={() => setOpen(false)} className="btn btn-primary mt-200 w-full">{label}</Link>
                  : <Link href={href} onClick={() => setOpen(false)} aria-current={current(href) ? 'page' : undefined} className="heading-4 block py-100 aria-[current]:text-teal">{label}</Link>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
