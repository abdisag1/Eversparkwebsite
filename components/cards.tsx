import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'
import type { Product, Project, Service } from '@/lib/content'
import { reachText } from '@/lib/ranges'
import { ServiceIcon } from './icons'
import { Photo, ProductPhoto } from './photo'

export function ProductCard({ p }: { p: Product }) {
  return (
    <article data-reveal className="group relative flex flex-col">
      <ProductPhoto src={p.image} alt="" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
      {(reachText(p) || p.bestFor) && <p className="body-4 mt-200 text-teal-dark">{reachText(p) ?? p.bestFor}</p>}
      <h3 className="heading-6 mt-25"><Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
      <p className="body-6 mt-50 text-soft">{p.summary}</p>
      <span className="body-4 mt-auto pt-100 inline-flex items-center gap-75 text-leaf">See the details <ArrowRight aria-hidden className="transition-transform duration-500 group-hover:translate-x-50" /></span>
    </article>
  )
}
export function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <article data-reveal className="group relative">
      <div className={`relative overflow-hidden bg-mist ${wide ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"><Photo src={p.image} alt="" sizes={wide ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 1024px) 560px, 100vw'} /></div>
        {p.metric && <p className="body-4 absolute bottom-0 left-0 bg-leaf px-200 py-100 text-white">{p.metric}</p>}
      </div>
      <p className="caption-1 mt-200 text-soft">{p.location}</p>
      <h3 className={`${wide ? 'heading-4' : 'heading-6'} mt-50`}><Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
      <p className="mt-75 max-w-[560px] text-soft">{p.summary}</p>
    </article>
  )
}

/** Tall picture with an offset panel, after the overlapping blocks in the brand book. */
export function ServiceCard({ x, onLeaf }: { x: Service; onLeaf?: boolean }) {
  return (
    <article data-reveal className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden bg-leaf-dark">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"><Photo src={x.image} alt="" sizes="(min-width: 1024px) 400px, 100vw" /></div>
      </div>
      <div className={`relative mr-400 -mt-700 flex grow flex-col p-300 ${onLeaf ? 'bg-paper text-ink' : 'bg-leaf text-white'}`}>
        <span className={onLeaf ? 'text-teal' : 'text-gold-light'}><ServiceIcon name={x.icon} size={32} /></span>
        <h3 className="heading-5 mt-100"><Link href={`/services/${x.slug}`} className="after:absolute after:inset-0">{x.title}</Link></h3>
        <p className={`mt-75 mb-200 ${onLeaf ? 'text-soft' : 'text-leaf-tint'}`}>{x.summary}</p>
        <span className={`body-1 mt-auto inline-flex items-center gap-75 ${onLeaf ? 'text-leaf' : 'text-white'}`}>See the details <ArrowRight aria-hidden className="transition-transform duration-500 group-hover:translate-x-50" /></span>
      </div>
    </article>
  )
}
