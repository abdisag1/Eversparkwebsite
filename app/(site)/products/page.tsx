import type { Metadata } from 'next'
import { ProductCard } from '@/components/cards'
import { Finder } from '@/components/finder'
import { FinalCta, PageHead } from '@/components/sections'
import { published, settings } from '@/lib/content'
import { finderItems } from '@/lib/finder-items'
import { ranges } from '@/lib/ranges'

export const metadata: Metadata = { title: 'Products', description: 'Disinfection for surfaces, pools and drinking water, water ATMs, treatment and filtration, and solar equipment, chosen by the number of people you serve.', alternates: { canonical: '/products' } }

export default async function Products() {
  const [s, products] = await Promise.all([settings(), published('products')])
  const groups = ranges.map((r) => ({ ...r, items: products.filter((p) => p.category === r.name) })).filter((r) => r.items.length)
  return (
    <>
      <PageHead title="Choose by the number of people" text="Pick a size to see what fits, or go straight to a range.">
        <nav aria-label="Product ranges" className="mt-300"><ul className="flex flex-wrap gap-75">{groups.map((r) => <li key={r.id}><a href={`#${r.id}`} className="body-5 block rounded-full border border-line bg-white px-200 py-75 transition-colors hover:bg-leaf-tint">{r.name}</a></li>)}</ul></nav>
      </PageHead>
      <section aria-label="Product finder" className="pb-800"><Finder items={finderItems(products)} /></section>
      {groups.map((r, i) => (
        <section key={r.id} id={r.id} className={i % 2 ? '' : 'bg-mist'}>
          <div className="wrap py-700 lg:py-800">
            <h2 className="heading-2 max-w-[680px]">{r.name}</h2>
            <p className="title-2 mt-100 max-w-[560px] font-normal text-soft">{r.text}</p>
            <div className="mt-500 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-4">{r.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      ))}
      {!products.length && <p className="wrap pb-900 text-soft">Our product list is being updated. Please contact us for details.</p>}
      <FinalCta s={s} title="Not sure which one you need?" />
    </>
  )
}
