import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Body } from '@/components/body'
import { Photo } from '@/components/photo'
import { Breadcrumb, FinalCta } from '@/components/sections'
import { bySlug, published, settings } from '@/lib/content'
import { longDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await published('posts')).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await bySlug('posts', (await params).slug)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/news/${p.slug}` }, openGraph: { type: 'article', publishedTime: p.date, ...(p.image && { images: [p.image] }) } } : {}
}
export default async function Article({ params }: Props) {
  const [p, s] = [await bySlug('posts', (await params).slug), await settings()]
  if (!p) notFound()
  return (
    <>
      <article className="mx-auto w-full max-w-[720px] px-200 pt-900 pb-900">
        <div className="pt-500 lg:pt-700"><Breadcrumb items={[['News', '/news']]} /><h1 className="heading-2 mt-200">{p.title}</h1>
          <p className="caption-1 mt-200 text-soft"><time dateTime={p.date}>{longDate(p.date)}</time>{p.author && `, by ${p.author}`}</p></div>
        {p.image && <div className="relative mt-400 aspect-[16/9] bg-mist"><Photo src={p.image} alt="" sizes="720px" eager /></div>}
        <div className="mt-400"><Body text={p.body} /></div>
      </article>
      <FinalCta s={s} />
    </>
  )
}
