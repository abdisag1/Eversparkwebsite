import type { Metadata } from 'next'
import Link from 'next/link'
import { Photo } from '@/components/photo'
import { FinalCta, PageHead } from '@/components/sections'
import { published, settings } from '@/lib/content'
import { longDate } from '@/lib/format'

export async function generateMetadata(): Promise<Metadata> {
  // An empty list has nothing for search engines yet.
  return { title: 'News', description: 'Updates from our engineers and the communities we work with.', alternates: { canonical: '/news' }, ...(!(await published('posts')).length && { robots: { index: false } }) }
}

export default async function News() {
  const [s, posts] = await Promise.all([settings(), published('posts')])
  return (
    <>
      <PageHead title="News from the field" text="Updates from our engineers and the communities we work with." />
      <div className="wrap pb-900">
        {posts.length ? (
          <div className="grid gap-x-300 gap-y-600 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <article key={p.id} data-reveal className="group relative">
                <div className="relative aspect-[4/3] overflow-hidden bg-mist"><Photo src={p.image} alt="" sizes="(min-width: 1024px) 400px, 100vw" /></div>
                <p className="caption-1 mt-200 text-soft"><time dateTime={p.date}>{longDate(p.date)}</time></p>
                <h2 className="heading-6 mt-50"><Link href={`/news/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h2>
                <p className="mt-75 text-soft">{p.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid items-center gap-400 bg-mist lg:grid-cols-2">
            <div className="p-400 sm:p-600"><h2 className="heading-4">Our first articles are on the way</h2><p className="mt-100 max-w-[480px] text-soft">Until then, our project stories show what we have been working on.</p><div className="mt-300"><Link href="/projects" className="btn btn-primary">See our projects</Link></div></div>
            <div className="relative aspect-[4/3]"><Photo src="/images/gojam-carry.jpg" alt="Community members help carry a Clara system to its site" sizes="(min-width: 1024px) 600px, 100vw" /></div>
          </div>
        )}
      </div>
      <FinalCta s={s} />
    </>
  )
}
