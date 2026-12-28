import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Body } from '@/components/body'
import { ProjectCard } from '@/components/cards'
import { Photo } from '@/components/photo'
import { Breadcrumb, FinalCta } from '@/components/sections'
import { bySlug, published, settings } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await published('projects')).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await bySlug('projects', (await params).slug)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, ...(p.image && { openGraph: { images: [p.image] } }) } : {}
}

export default async function Project({ params }: Props) {
  const { slug } = await params
  const [all, s, p] = await Promise.all([published('projects'), settings(), bySlug('projects', slug)])
  if (!p) notFound()
  const at = all.findIndex((x) => x.id === p.id)
  const next = [1, 2].map((n) => all[(at + n) % all.length]).filter((x, i, a) => x.id !== p.id && a.indexOf(x) === i)
  const facts = [['Location', p.location], ['Client and partners', p.client], ['Completed', p.year]].filter(([, v]) => v)
  return (
    <>
      <article className="wrap pt-900 pb-800">
        <div className="pt-500 lg:pt-700">
          <Breadcrumb items={[['Projects', '/projects']]} />
          <h1 className="heading-1 mt-200 max-w-[880px]">{p.title}</h1>
          <p className="title-2 mt-200 max-w-[680px] font-normal text-soft">{p.summary}</p>
        </div>
        <div className="relative mt-500 aspect-[4/3] bg-mist lg:aspect-[2/1]"><Photo src={p.image} alt={p.title} sizes="(min-width: 1280px) 1216px, 100vw" eager />
          {p.metric && <p className="heading-6 absolute bottom-0 left-0 bg-leaf px-200 py-100 text-white sm:px-300 sm:py-200">{p.metric}</p>}
        </div>
        <div className="mt-600 grid gap-500 lg:grid-cols-12">
          <aside className="lg:order-2 lg:col-span-4 lg:col-start-9">
            <dl>{facts.map(([k, v]) => <div key={k} className="border-t border-line py-100"><dt className="caption-1 text-soft">{k}</dt><dd className="body-2">{v}</dd></div>)}</dl>
            {!!p.results?.length && <div className="mt-300 bg-leaf-tint p-300"><h2 className="heading-6">Results</h2><ul className="mt-100 flex flex-col gap-100">{p.results.map((r) => <li key={r}>{r}</li>)}</ul></div>}
          </aside>
          <div className="lg:col-span-7"><Body text={p.body} /></div>
        </div>
        {!!p.gallery?.length && (
          <section aria-label="Photos" className="mt-700 grid grid-cols-2 gap-100 lg:grid-cols-3">
            {p.gallery.map((g, i) => <div key={g} className="relative aspect-square overflow-hidden bg-mist"><Photo src={g} alt={`${p.title}, photo ${i + 2}`} sizes="(min-width: 1024px) 400px, 50vw" /></div>)}
          </section>
        )}
      </article>
      {next.length > 0 && <section className="bg-mist"><div className="wrap py-800"><h2 className="heading-3">More projects</h2><div className="mt-400 grid gap-x-300 gap-y-600 lg:grid-cols-2">{next.map((x) => <ProjectCard key={x.id} p={x} />)}</div></div></section>}
      <FinalCta s={s} title="Planning something similar?" />
    </>
  )
}
