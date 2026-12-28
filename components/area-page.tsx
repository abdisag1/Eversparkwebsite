import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'
import { areas, type AreaKey } from '@/lib/areas'
import { published, settings } from '@/lib/content'
import { ProductCard } from './cards'
import { ServiceIcon } from './icons'
import { ranges } from '@/lib/ranges'
import { Photo, ProductPhoto } from './photo'
import { FinalCta } from './sections'

export async function AreaPage({ area }: { area: AreaKey }) {
  const a = areas[area]
  const [s, services, products] = await Promise.all([settings(), published('services'), published('products')])
  const own = services.filter((x) => x.area === a.name)
  const support = services.find((x) => x.area === 'Support')
  const equipment = products.filter((p) => (a.categories as readonly string[]).includes(p.category))
  const other = areas[area === 'energy' ? 'water' : 'energy']
  return (
    <>
      <section className="relative lg:min-h-[640px]">
        <div className="wrap pt-900 lg:flex lg:min-h-[640px] lg:items-center">
          <div className="pt-300 lg:w-[50%] lg:pt-0 lg:pr-500">
            <p className="title-2 text-teal">{a.label}</p>
            <h1 className="heading-1 mt-100 max-w-[680px]">{a.title}</h1>
            <p className="title-2 mt-200 max-w-[560px] font-normal text-soft">{a.text}</p>
            <div className="mt-300"><Link href="/contact" className="btn btn-primary">Request a quote</Link></div>
          </div>
        </div>
        <div className="relative mt-500 aspect-[4/3] bg-mist lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[46%]">
          <Photo src={area === 'energy' ? s.heroEnergyImage : s.heroImage} alt={area === 'energy' ? 'Solar panels on a frame in open farmland' : 'A person fills a container with water at a community tap'} sizes="(min-width: 1024px) 60vw, 100vw" eager position={area === 'energy' ? 'object-bottom' : 'object-[50%_20%]'} />
        </div>
      </section>

      <div className="wrap flex flex-col gap-800 py-800 lg:gap-900 lg:py-900">
        {own.map((x, i) => (
          <article key={x.id} data-reveal className="group relative grid items-center gap-300 lg:grid-cols-12 lg:gap-600">
            <div className={`relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-6 ${i % 2 ? '' : 'lg:order-2'}`}><Photo src={x.image} alt="" sizes="(min-width: 1024px) 600px, 100vw" /></div>
            <div className="lg:col-span-6">
              <span className="text-teal"><ServiceIcon name={x.icon} size={32} /></span>
              <h2 className="heading-3 mt-100"><Link href={`/services/${x.slug}`} className="after:absolute after:inset-0">{x.title}</Link></h2>
              <p className="mt-200 max-w-[480px] text-soft">{x.summary}</p>
              <ul className="mt-300 max-w-[480px]">{x.points?.map((p) => <li key={p} className="border-t border-line py-100">{p}</li>)}</ul>
              <span className="body-1 mt-200 inline-flex items-center gap-75 text-leaf">See the details <ArrowRight aria-hidden className="transition-transform duration-500 group-hover:translate-x-50" /></span>
            </div>
          </article>
        ))}
      </div>

      {area === 'water' ? (
        <section className="bg-mist"><div className="wrap py-800 lg:py-900">
          <h2 className="heading-3">Four product ranges for water</h2>
          <ul className="mt-400 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-4">
            {ranges.filter((r) => (a.categories as readonly string[]).includes(r.name)).map((r) => (
              <li key={r.id} data-reveal className="group relative">
                <ProductPhoto src={products.find((p) => p.category === r.name)?.image} alt="" sizes="(min-width: 1024px) 300px, 50vw" />
                <h3 className="heading-6 mt-200"><Link href={`/products#${r.id}`} className="after:absolute after:inset-0">{r.name}</Link></h3>
                <p className="body-6 mt-50 text-soft">{r.text}</p>
              </li>
            ))}
          </ul>
        </div></section>
      ) : equipment.length > 0 && (
        <section className="bg-mist"><div className="wrap py-800 lg:py-900">
          <h2 className="heading-3">Equipment we supply</h2>
          <div className="mt-400 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-4">{equipment.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div></section>
      )}

      <section aria-label="Related" className="grid lg:grid-cols-2">
        {support && <Block href={`/services/${support.slug}`} title={support.title} text={support.summary} className="bleed-left bg-earth text-white" soft="text-earth-tint" />}
        <Block href={other.href} title={`Our ${other.label.toLowerCase()} work`} text={other.home} className="bleed-right bg-gold-tint" soft="text-soft" />
      </section>
      <FinalCta s={s} title={a.cta} />
    </>
  )
}
function Block({ href, title, text, className, soft }: { href: string; title: string; text: string; className: string; soft: string }) {
  return (
    <div className={`group relative px-200 py-600 sm:p-700 ${className}`}>
      <h2 className="heading-4"><Link href={href} className="after:absolute after:inset-0">{title}</Link></h2>
      <p className={`mt-100 max-w-[480px] ${soft}`}>{text}</p>
      <ArrowRight size={28} aria-hidden className="mt-300 transition-transform duration-500 group-hover:translate-x-75" />
    </div>
  )
}
