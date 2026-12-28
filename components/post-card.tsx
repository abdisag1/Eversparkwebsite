import Link from 'next/link'
import { longDate, type PostSummary } from '@/lib/format'
import { Photo } from './photo'

/** One article in a list. The large version fills the row and is used for the newest one. */
export function PostCard({ p, large }: { p: PostSummary; large?: boolean }) {
  return (
    <article className={`group relative ${large ? 'grid items-center gap-300 sm:col-span-2 lg:col-span-3 lg:grid-cols-12' : ''}`}>
      <div className={`relative overflow-hidden bg-mist ${large ? 'aspect-[16/9] lg:col-span-7' : 'aspect-[4/3]'}`}><Photo src={p.image} alt="" sizes={large ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 1024px) 400px, 100vw'} eager={large} /></div>
      <div className={large ? 'lg:col-span-5' : 'mt-200'}>
        <p className="caption-1 flex flex-wrap gap-x-100 text-soft">{p.topic && <span className="text-teal-dark">{p.topic}</span>}<time dateTime={p.date}>{longDate(p.date)}</time></p>
        <h2 className={`mt-50 ${large ? 'heading-4' : 'heading-6'}`}><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h2>
        <p className="mt-75 text-soft">{p.summary}</p>
      </div>
    </article>
  )
}
