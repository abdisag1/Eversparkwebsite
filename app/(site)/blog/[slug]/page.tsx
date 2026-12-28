import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Body } from '@/components/body'
import { Photo } from '@/components/photo'
import { PostCard } from '@/components/post-card'
import { Breadcrumb, FinalCta, JsonLd } from '@/components/sections'
import { Share } from '@/components/share'
import { bySlug, published, settings, siteUrl } from '@/lib/content'
import { longDate, postCard, readMinutes } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await published('posts')).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await bySlug('posts', (await params).slug)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', publishedTime: p.date, ...(p.image && { images: [p.image] }) } } : {}
}
export default async function Article({ params }: Props) {
  const [p, s, all] = [await bySlug('posts', (await params).slug), await settings(), await published('posts')]
  if (!p) notFound()
  const others = all.filter((x) => x.id !== p.id)
  const more = [...others.filter((x) => p.topic && x.topic === p.topic), ...others.filter((x) => !p.topic || x.topic !== p.topic)].slice(0, 3)
  const url = `${siteUrl}/blog/${p.slug}`
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.summary, datePublished: p.date, mainEntityOfPage: url,
        ...(p.image && { image: siteUrl + p.image }), author: p.author ? { '@type': 'Person', name: p.author } : { '@type': 'Organization', name: 'Ever Spark Technologies' },
        publisher: { '@type': 'Organization', name: 'Ever Spark Technologies', url: siteUrl },
      }} />
      <article className="mx-auto w-full max-w-[720px] px-200 pt-900 pb-900">
        <div className="pt-500 lg:pt-700"><Breadcrumb items={[['Blog', '/blog']]} /><h1 className="heading-2 mt-200">{p.title}</h1>
          <p className="title-2 mt-200 font-normal text-soft">{p.summary}</p>
          <p className="caption-1 mt-200 text-soft"><time dateTime={p.date}>{longDate(p.date)}</time>{p.author && `, by ${p.author}`}, {readMinutes(p.body)} minute read</p></div>
        {p.image && <div className="relative mt-400 aspect-[16/9] bg-mist"><Photo src={p.image} alt="" sizes="720px" eager /></div>}
        <div className="mt-400"><Body text={p.body} /></div>
        {!!p.gallery?.length && <ul className="mt-400 grid gap-100 sm:grid-cols-2">{p.gallery.map((g, i) => <li key={g} className="relative aspect-[4/3] bg-mist"><Photo src={g} alt={`${p.title}, photo ${i + 2}`} sizes="(min-width: 640px) 360px, 100vw" /></li>)}</ul>}
        <Share url={url} title={p.title} />
      </article>
      {more.length > 0 && (
        <section className="wrap pb-900">
          <h2 className="heading-4">More to read</h2>
          <div className="mt-400 grid gap-x-300 gap-y-600 sm:grid-cols-2 lg:grid-cols-3">{more.map((x) => <PostCard key={x.id} p={postCard(x)} />)}</div>
        </section>
      )}
      <FinalCta s={s} />
    </>
  )
}
