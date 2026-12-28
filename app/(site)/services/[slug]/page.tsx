import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Body } from '@/components/body'
import { ProductCard } from '@/components/cards'
import { Photo } from '@/components/photo'
import { Breadcrumb, FinalCta } from '@/components/sections'
import { Monitoring } from '@/components/monitoring'
import { Finder } from '@/components/finder'
import { Questions } from '@/components/questions'
import { Check, SealCheck } from '@phosphor-icons/react/dist/ssr'
import { areas } from '@/lib/areas'
import { finderItems } from '@/lib/finder-items'
import { monitorLink } from '@/lib/format'
import { bySlug, published, settings } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await published('services')).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = await bySlug('services', (await params).slug)
  return x ? { title: x.title, description: x.summary, alternates: { canonical: `/services/${x.slug}` } } : {}
}
const related: Record<string, string[]> = { 'solar-power': ['Solar energy'], 'solar-pumping': ['Solar energy'], 'water-disinfection': ['Drinking water disinfection'], 'chlorine-production': ['Surface and pool disinfection'], 'water-atms': ['Water ATMs'], 'water-treatment': ['Treatment and filtration'], monitoring: ['Monitoring and testing'] }
const path = [
  ['We fit the sensors', 'They clamp on or attach with a magnet, so the machine is not modified.'],
  ['We learn what is normal', 'Each machine is compared with its own usual vibration, current and temperature.'],
  ['Your engineer is warned', 'An SMS or email names the machine and what has changed.'],
  ['You plan the repair', 'Order the part and choose the time, before the machine stops by itself.'],
]
const gains = [
  ['Less downtime', 'Fewer sudden stops, so the line runs for more of the shift.'],
  ['Faults found early', 'Wear, imbalance and overheating are seen while they are still small.'],
  ['Maintenance on your terms', 'Repairs happen in a planned shutdown, with the parts already there.'],
]
const pilot = ['We walk the plant with your engineers and choose the machines', 'We look at your past stoppages and their causes', 'We adjust the warning levels with your team', 'You own your data']
const checks = [
  ['Ethiopian Conformity Assessment Enterprise', 'Inspection confirmed that the Clara system complies with Ethiopian drinking water rules, with zero E. coli, faecal or total coliforms at the sample points.'],
  ['World Health Organization', 'The WATA Standard device meets WHO performance criteria and is classified as providing targeted protection against bacteria and viruses.'],
  ['EFDA test results', 'Tests from our health facility installations in Oromia and Somali showed acceptable chlorine levels and zero E. coli or coliforms.'],
  ['ISO 9001, 13485 and 14001', 'Our supplier WATALUX holds these certifications for quality, medical devices and environmental management.'],
]

export default async function Service({ params }: Props) {
  const x = await bySlug('services', (await params).slug)
  if (!x) notFound()
  const [s, all, faqs] = await Promise.all([settings(), published('products'), published('faqs')])
  const disinfection = x.slug === 'water-disinfection'
  const watch = x.slug === 'monitoring'
  const node = all.find((p) => p.slug === 'field-node')
  const systems = finderItems(all)
  const area = Object.values(areas).find((a) => a.name === x.area)
  const products = all.filter((p) => related[x.slug]?.includes(p.category))
  return (
    <>
      <div className="wrap grid gap-500 pt-900 pb-800 lg:grid-cols-12">
        <div className="pt-500 lg:col-span-6 lg:pt-700">
          <Breadcrumb items={[area ? [area.label, area.href] : ['Services', '/services']]} />
          <h1 className="heading-1 mt-200">{x.title}</h1>
          <p className="title-2 mt-200 max-w-[560px] font-normal text-soft">{x.summary}</p>
          <div className="mt-300"><Link href={watch ? monitorLink(x.title) : `/contact?topic=${encodeURIComponent(x.title)}`} className="btn btn-primary">{watch ? 'Ask for monitoring' : 'Request a quote'}</Link></div>
          <div className="mt-500"><Body text={x.body} /></div>
        </div>
        <div className="lg:col-span-6 lg:pt-700"><div className="relative aspect-[4/3] bg-mist"><Photo src={x.image} alt={x.title} sizes="(min-width: 1024px) 600px, 100vw" eager /></div>
          {!!x.points?.length && <div className="mt-400"><h2 className="heading-5">What is included</h2><ul className="mt-200">{x.points.map((p) => <li key={p} className="border-t border-line py-100">{p}</li>)}</ul></div>}
        </div>
      </div>
      {watch && (
        <section className="on-leaf bg-leaf-dark text-white">
          <div className="wrap py-800 lg:py-900">
            <h2 className="heading-2 max-w-[680px] pb-500">What do you want to monitor?</h2>
            <Monitoring />
          </div>
        </section>
      )}
      {watch && (
        <>
          <section className="wrap py-800 lg:py-900">
            <h2 className="heading-2 max-w-[680px]" data-reveal>From the first sign to a planned repair</h2>
            <ol className="mt-500 grid gap-300 sm:grid-cols-2 lg:grid-cols-4">
              {path.map(([t, d], i) => <li key={t} data-reveal className="bg-leaf-tint p-300"><span className="heading-4 text-teal-dark">{i + 1}</span><h3 className="heading-6 mt-200">{t}</h3><p className="mt-75 text-soft">{d}</p></li>)}
            </ol>
            <dl className="mt-600 grid gap-400 sm:grid-cols-3">
              {gains.map(([t, d]) => <div key={t} data-reveal><dt className="heading-5">{t}</dt><dd className="mt-75 max-w-[360px] text-soft">{d}</dd></div>)}
            </dl>
          </section>
          <section className="bg-gold-tint">
            <div className="wrap grid items-center gap-500 py-800 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="heading-2">Start with a pilot on your critical machines</h2>
                <p className="title-2 mt-200 max-w-[560px] font-normal">We begin with the few machines that stop production most often, and add more once the warnings prove useful to your team.</p>
                <ul className="mt-300">{pilot.map((x) => <li key={x} className="flex gap-100 border-t border-ink/15 py-100"><Check size={20} aria-hidden className="mt-25 shrink-0 text-leaf" />{x}</li>)}</ul>
                <div className="mt-300 flex flex-wrap gap-100"><Link href={monitorLink(x.title)} className="btn btn-primary">Ask for a pilot</Link>{node && <Link href={`/products/${node.slug}`} className="btn btn-quiet">See our gateway</Link>}</div>
              </div>
              {node && <div className="relative aspect-square bg-white lg:col-span-4 lg:col-start-9"><Photo src={node.image} alt="Ever Spark Field Node, the gateway that sends readings to the dashboard" sizes="(min-width: 1024px) 400px, 100vw" contain /></div>}
            </div>
          </section>
        </>
      )}
      {!watch && products.length > 0 && <section className="bg-mist"><div className="wrap py-800"><h2 className="heading-3">Equipment we supply</h2><div className="mt-400 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-4">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div></div></section>}
      {disinfection && systems.length > 0 && (
        <section id="finder" className="py-800 lg:py-900">
          <h2 className="wrap heading-2 pb-500">How many people do you need to reach?</h2>
          <Finder items={systems} />
        </section>
      )}
      {disinfection && (
        <section className="wrap pb-600">
          <h2 className="heading-3 max-w-[680px]">Checked by people other than us</h2>
          <ul className="mt-500 grid gap-x-300 gap-y-400 sm:grid-cols-2">
            {checks.map(([t, d]) => <li key={t} data-reveal className="flex gap-200 bg-leaf-tint p-300"><SealCheck size={28} aria-hidden className="shrink-0 text-leaf" /><div><h3 className="heading-6">{t}</h3><p className="mt-75 text-soft">{d}</p></div></li>)}
          </ul>
        </section>
      )}
      {disinfection && <Questions items={faqs.filter((f) => f.page === 'Water disinfection page')} title="Questions about disinfection" />}
      <FinalCta s={s} title={watch ? 'Tell us what you want to monitor' : area?.cta} />
    </>
  )
}
