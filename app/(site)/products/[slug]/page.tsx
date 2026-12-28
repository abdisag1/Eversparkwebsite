import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from '@phosphor-icons/react/dist/ssr'
import { Body } from '@/components/body'
import { ProductPhoto } from '@/components/photo'
import { Breadcrumb, FinalCta, tel } from '@/components/sections'
import { models, ranges, reach, reachText, show } from '@/lib/ranges'
import { bySlug, published, settings } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await published('products')).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await bySlug('products', (await params).slug)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/products/${p.slug}` }, ...(p.image && { openGraph: { images: [p.image] } }) } : {}
}

export default async function Product({ params }: Props) {
  const [p, s] = [await bySlug('products', (await params).slug), await settings()]
  if (!p) notFound()
  const sizes = models(p), range = ranges.find((r) => r.name === p.category)
  return (
    <>
      <article className="wrap pt-900 pb-900">
        <div className="grid gap-500 pt-500 lg:grid-cols-12 lg:pt-700">
          <div className="lg:col-span-7">
            <Breadcrumb items={[['Products', '/products'], ...(range ? [[range.name, `/products#${range.id}`] as [string, string]] : [])]} />
            <div className="mt-200"><ProductPhoto src={p.image} alt={p.title} sizes="(min-width: 1024px) 720px, 100vw" eager /></div>
            {!!p.gallery?.length && <ul className="mt-100 grid grid-cols-2 gap-100 sm:grid-cols-3">{p.gallery.map((g, i) => <li key={g}><ProductPhoto src={g} alt={`${p.title}, photo ${i + 2}`} sizes="240px" /></li>)}</ul>}
          </div>
          <div className="lg:col-span-5 lg:pt-300">
            <p className="caption-1 text-soft">{p.maker ? `By ${p.maker}` : p.category}</p>
            <h1 className="heading-2 mt-75">{p.title}</h1>
            <p className="title-2 mt-200 font-normal text-soft">{p.summary}</p>
            {(sizes.length > 0 || p.bestFor) && <div className="mt-300 bg-leaf p-300 text-white">{sizes.length > 0 && <p className="heading-4">{reachText(p)}</p>}{p.bestFor && <p className={sizes.length ? 'mt-50 text-leaf-tint' : 'heading-6'}>{sizes.length ? `Best for: ${p.bestFor}` : p.bestFor}</p>}</div>}
            <div className="mt-300 flex flex-wrap gap-100">
              <Link href={`/contact?system=${p.slug}`} className="btn btn-primary">Request a quote</Link>
              {s.phones[0] && <a href={tel(s.phones[0])} className="btn btn-quiet">Call {s.phones[0]}</a>}
            </div>
            <ul className="mt-400">{p.features?.map((f) => <li key={f} className="flex gap-100 border-t border-line py-100"><Check size={20} aria-hidden className="mt-25 shrink-0 text-teal" />{f}</li>)}</ul>
          </div>
        </div>
        <div className="mt-700 grid gap-500 lg:grid-cols-12">
          <div className="flex flex-col gap-500 lg:col-span-6">
            <Body text={p.body} />
            {sizes.length > 0 && (
              <div>
                <h2 className="heading-5">People it can reach</h2>
                <table className="body-4 sm:body-2 mt-200 w-full text-left tabular-nums">
                  <thead className="caption-1 text-soft"><tr><th className="py-75 font-medium">Model</th><th className="py-75 font-medium">Water a day</th><th className="py-75 font-medium">At 20 L each</th><th className="py-75 font-medium">At 5 L each</th></tr></thead>
                  <tbody>{sizes.map((m) => <tr key={m.name} className="border-t border-line"><th scope="row" className="py-100 pr-100">{m.name}</th><td className="py-100 pr-100">{show(m.litres)} L</td><td className="body-1 py-100 pr-100 text-leaf">{show(reach(m.litres))}</td><td className="py-100">{show(reach(m.litres, 5))}</td></tr>)}</tbody>
                </table>
                <p className="body-6 mt-100 text-soft">20 litres covers drinking, cooking and hygiene. 5 litres is for drinking only.</p>
              </div>
            )}
            {!!p.doses?.length && (
              <div>
                <h2 className="heading-5">Surface disinfectant it can make</h2>
                <dl className="mt-200">{p.doses.map(([k, v]) => <div key={k} className="grid grid-cols-2 gap-200 border-t border-line py-100"><dt className="text-soft">At {k} strength</dt><dd className="body-2">{show(Number(v))} L a day</dd></div>)}</dl>
                <p className="body-6 mt-100 text-soft">The maker&rsquo;s maximum, with six batches a day.</p>
              </div>
            )}
          </div>
          {!!p.specs?.length && (
            <div className="lg:col-span-6"><h2 className="heading-5">Specifications</h2>
              <dl className="mt-200">{p.specs.map(([k, v]) => <div key={k} className="grid grid-cols-2 gap-200 border-t border-line py-100"><dt className="text-soft">{k}</dt><dd className="body-2">{v}</dd></div>)}</dl>
            </div>
          )}
        </div>
      </article>
      <FinalCta s={s} title={`Is ${p.title} right for your site?`} />
    </>
  )
}
