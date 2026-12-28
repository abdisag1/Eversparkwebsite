import Image from 'next/image'
import Link from 'next/link'
import { Phone } from '@phosphor-icons/react/dist/ssr'
import type { Settings } from '@/lib/content'

export const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, '')}`

export function PageHead({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pt-900">
      <div className="pt-600 pb-600 lg:pt-800">
        <h1 className="heading-1 max-w-[680px]">{title}</h1>
        {text && <p className="title-2 mt-200 max-w-[680px] font-normal text-soft">{text}</p>}
        {children}
      </div>
    </div>
  )
}

export function FinalCta({ s, title = 'Tell us what you need to power or supply' }: { s: Settings; title?: string }) {
  return (
    <section className="on-leaf relative overflow-hidden bg-leaf text-white">
      <Image src="/brand/loops.svg" alt="" width={900} height={900} unoptimized className="pointer-events-none absolute top-1/2 right-[-240px] w-[720px] max-w-none -translate-y-1/2" />
      <div className="wrap relative py-800 lg:py-900">
        <h2 className="heading-2 max-w-[680px]">{title}</h2>
        <p className="mt-200 max-w-[560px] text-leaf-tint">Share the location and what you need to run, pump or treat. We will reply with a system that fits and a quote.</p>
        <div className="mt-400 flex flex-wrap gap-100">
          <Link href="/contact" className="btn btn-gold">Request a quote</Link>
          {s.phones[0] && <a href={tel(s.phones[0])} className="btn btn-onleaf"><Phone aria-hidden /> {s.phones[0]}</a>}
        </div>
      </div>
    </section>
  )
}

export function Breadcrumb({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="caption-1 text-soft">
      <ol className="flex flex-wrap gap-75">{items.map(([label, href]) => <li key={href} className="flex gap-75"><Link href={href} className="link">{label}</Link><span aria-hidden>/</span></li>)}</ol>
    </nav>
  )
}
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
