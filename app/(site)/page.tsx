import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from '@phosphor-icons/react/dist/ssr'
import { ProjectCard } from '@/components/cards'
import { Disinfect } from '@/components/disinfect'
import { Finder } from '@/components/finder'
import { Photo, ProductPhoto } from '@/components/photo'
import { PostCard } from '@/components/post-card'
import { Questions } from '@/components/questions'
import { FinalCta, JsonLd } from '@/components/sections'
import { Monitoring } from '@/components/monitoring'
import { Slides } from '@/components/slides'
import { Tagline } from '@/components/tagline'
import { WaterProblem } from '@/components/water-problem'
import { published, settings, siteUrl } from '@/lib/content'
import { finderItems } from '@/lib/finder-items'
import { monitorLink, postCard } from '@/lib/format'
import { models, number, ranges, reach, reachText, show } from '@/lib/ranges'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// The opening row, from a kit you can carry to a full plant. Height is set for each cut out so they stand well together.
const shelf = [
  { id: 'surface', label: 'Surfaces and pools', note: 'WATA disinfectant kits', src: 'cut-wata', w: 1100, h: 556, size: 'w-[200px] lg:w-full' },
  { id: 'drinking-water', label: 'Drinking water', note: 'Clara and Aqua Research', src: 'clara-standard', w: 231, h: 406, size: 'w-[96px] lg:w-[58%]' },
  { id: 'water-atm', label: 'Water ATM', note: 'Our own water kiosk', src: 'cut-atm', w: 389, h: 326, size: 'w-[180px] lg:w-full' },
  { id: 'treatment', label: 'Water treatment', note: 'Salt, fluoride and mud', src: 'seawater-ro', w: 626, h: 712, size: 'w-[150px] lg:w-[90%]' },
  { id: 'solar', label: 'Solar energy', note: 'Pumps, panels and storage', src: 'cut-solar', w: 602, h: 272, size: 'w-[200px] lg:w-full' },
]
const steps = [
  ['Tell us the need', 'Send the location, the number of people and the water source.'],
  ['We test and size', 'We check the site and the water, then quote the right system.'],
  ['We install and train', 'Our technicians connect it, test it and train your operators.'],
  ['We keep it running', 'Remote monitoring, maintenance and repair by people nearby.'],
]

export default async function Home() {
  const [s, services, projects, partners, products, faqs, regions, posts] = await Promise.all([
    settings(), published('services'), published('projects'), published('partners'), published('products'), published('faqs'), published('regions'), published('posts'),
  ])
  const text = Object.fromEntries(ranges.map((r) => [r.id, r]))
  const kits = products.filter((p) => p.doses?.length).map((p) => ({ slug: p.slug, title: p.title, image: p.image, bestFor: p.bestFor, doses: Object.fromEntries(p.doses!.map(([k, v]) => [k, number(v)])) }))
  const drinking = products.filter((p) => p.category === text['drinking-water'].name && models(p).length).sort((a, b) => models(a).at(-1)!.litres - models(b).at(-1)!.litres)
  const atm = products.find((p) => p.category === text['water-atm'].name)
  const treatment = products.filter((p) => p.category === text.treatment.name).map((p) => ({ slug: p.slug, title: p.title, image: p.image, reach: reachText(p) }))
  const solar = services.filter((x) => x.area === 'Energy')
  const monitoring = services.find((x) => x.slug === 'monitoring')
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  const most = Math.max(1, ...regions.map((r) => r.sites))
  // Bar length on a log scale from 10 people to 500,000.
  const at = (n: number) => Math.min(1, Math.max(0.03, (Math.log10(n) - 0.7) / 5))

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Ever Spark Technologies PLC', url: siteUrl, logo: `${siteUrl}/brand/logo-stacked.png`, email: s.email, telephone: s.phones, foundingDate: '2024', address: { '@type': 'PostalAddress', streetAddress: s.address.split('\n')[0], addressLocality: 'Hawassa', addressCountry: 'ET' }, sameAs: s.linkedin ? [s.linkedin] : [] }} />

      {/* Opening: the promise, a photo of the people it is for, and everything we do standing in one row */}
      <section className="on-leaf relative overflow-hidden bg-leaf-dark text-white">
        <div className="relative lg:flex lg:min-h-[max(560px,calc(100svh-200px))] lg:max-h-[860px]">
          <div className="relative h-[280px] sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[44%]">
            <Slides images={s.heroImages} sizes="(min-width: 1024px) 50vw, 100vw" controls="right-200 bottom-200 lg:right-[max(24px,calc((100vw-1216px)/2))] lg:bottom-[170px]" />
          </div>
          <Image src="/brand/loops.svg" alt="" width={900} height={900} unoptimized className="pointer-events-none absolute bottom-[-540px] left-[-260px] hidden w-[820px] max-w-none opacity-50 lg:block" />
          <div className="wrap relative flex flex-col justify-center pt-400 pb-600 lg:pt-900 lg:pb-[180px]">
            <div className="lg:w-[56%] lg:pr-600">
              <h1 className="heading-1 max-w-[680px] sm:whitespace-pre-line">{s.heroTitle}</h1>
              <p className="title-2 mt-200 max-w-[520px] font-normal text-leaf-tint lg:mt-300">{s.heroText}</p>
              <div className="mt-300 flex flex-wrap gap-100 lg:mt-400">
                <a href="#finder" className="btn btn-gold">Choose by number of people</a>
                <Link href="/contact" className="btn btn-onleaf">Request a quote</Link>
              </div>
            </div>
          </div>
        </div>
        <nav aria-label="What we do" className="relative bg-gold-tint text-ink">
          <ul className="wrap scroll-row flex gap-200 overflow-x-auto pt-200 pb-300 lg:grid lg:grid-cols-5 lg:gap-300 lg:overflow-visible lg:pt-0 lg:pb-400">
            {shelf.map((x) => (
              <li key={x.id} className="group relative flex w-[200px] shrink-0 flex-col items-center lg:-mt-[150px] lg:w-auto">
                <div className="flex h-[170px] w-full items-end justify-center lg:h-[264px]">
                  <Image src={`/images/products/${x.src}.png`} alt="" width={x.w} height={x.h} sizes="(min-width: 1024px) 280px, 200px" loading="eager" className={`h-auto max-h-full object-contain object-bottom transition-transform duration-500 group-hover:-translate-y-75 ${x.size}`} />
                </div>
                <div className="mt-200 text-center">
                  <h2 className="body-1 lg:heading-6"><Link href={`#${x.id}`} className="after:absolute after:inset-0">{x.label}</Link></h2>
                  <p className="body-6 text-soft">{x.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section id="finder" className="scroll-mt-0 pb-800 lg:pb-900">
        <div className="wrap grid items-end gap-200 pt-800 pb-500 lg:grid-cols-12 lg:pt-900">
          <h2 className="heading-1 lg:col-span-7">How many people do you need to reach?</h2>
          <p className="title-2 max-w-[480px] font-normal text-soft lg:col-span-5">Pick a size and see which products can do the job, from a purifier for one family to a plant for a city.</p>
        </div>
        <Finder items={finderItems(products)} />
      </section>

      {/* 1. WATA */}
      {kits.length > 0 && (
        <section id="surface" className="bg-mist">
          <div className="wrap py-800 lg:py-900">
            <div className="grid items-end gap-200 pb-500 lg:grid-cols-12" data-reveal>
              <h2 className="heading-1 lg:col-span-7">Make your own disinfectant, from salt</h2>
              <p className="title-2 max-w-[480px] font-normal text-soft lg:col-span-5">WATA kits turn salt, water and a little power into chlorine solution. Use it on floors, tools, laundry and in swimming pools.</p>
            </div>
            <Disinfect kits={kits} />
          </div>
        </section>
      )}

      {/* 2. Electrochlorination for drinking water */}
      {drinking.length > 0 && (
        <section id="drinking-water" className="on-leaf relative overflow-hidden bg-leaf text-white">
          <Image src="/brand/loops.svg" alt="" width={1000} height={1000} unoptimized className="pointer-events-none absolute top-[-320px] right-[-240px] w-[860px] max-w-none opacity-50" />
          <div className="wrap relative py-800 lg:py-900">
            <div className="grid items-end gap-200 pb-500 lg:grid-cols-12" data-reveal>
              <h2 className="heading-1 lg:col-span-7">Drinking water, disinfected at any scale</h2>
              <p className="title-2 max-w-[480px] font-normal text-leaf-tint lg:col-span-5">Electrochlorination systems from Clara and Aqua Research. They make chlorine on site from salt, so there is no powder to buy or store.</p>
            </div>
            <div aria-hidden className="caption-1 hidden grid-cols-[112px_3fr_5fr_auto] gap-x-400 pb-100 text-leaf-tint lg:grid">
              <span /><span /><div className="relative h-[20px]">{[10, 100, 1000, 10000, 100000].map((n) => <span key={n} className="absolute -translate-x-1/2" style={{ left: `${at(n) * 100}%` }}>{show(n)}</span>)}</div><span className="w-[24px]" />
            </div>
            <ul>
              {drinking.map((p) => {
                const m = models(p), n = reach(m.at(-1)!.litres)
                return (
                  <li key={p.id} data-reveal className="group relative grid grid-cols-[72px_1fr] items-center gap-x-200 border-t border-white/20 py-200 last:border-b lg:grid-cols-[112px_3fr_5fr_24px] lg:gap-x-400">
                    <ProductPhoto src={p.image} alt="" sizes="112px" className="row-span-2 aspect-square bg-leaf-tint lg:row-span-1 [&>div]:inset-50" />
                    <div><h3 className="heading-6 lg:heading-5"><Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3><p className="body-6 text-leaf-tint">{p.bestFor}</p></div>
                    <div className="mt-75 lg:mt-0">
                      <p className="body-1 tabular-nums">Up to {show(n)} people</p>
                      <div aria-hidden className="mt-75 h-[8px] bg-white/15"><div className="h-full origin-left bg-gold transition-colors duration-300 group-hover:bg-gold-light" style={{ transform: `scaleX(${at(n)})` }} /></div>
                    </div>
                    <ArrowRight size={24} aria-hidden className="hidden transition-transform duration-500 group-hover:translate-x-75 lg:block" />
                  </li>
                )
              })}
            </ul>
            <p className="body-6 mt-200 text-leaf-tint">People at 20 litres each a day, for the largest model.</p>
          </div>
        </section>
      )}

      {/* 3. Water ATM */}
      {atm && (
        <section id="water-atm" className="bg-gold-tint">
          <div className="grid lg:min-h-[720px] lg:grid-cols-12">
            <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto"><Photo src="/images/moyale-kiosk.jpg" alt="A blue Ever Spark water kiosk with taps, a card reader and a raised water tank" sizes="(min-width: 1024px) 60vw, 100vw" position="object-center" /></div>
            <div className="bleed-right relative px-200 py-600 sm:px-400 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:pl-0" data-reveal>
              <div className="lg:-ml-900 lg:bg-gold-tint lg:p-600 lg:pr-0">
                <p className="title-2 text-earth">Our own product</p>
                <h2 className="heading-1 mt-75">{atm.title}</h2>
                <p className="title-2 mt-200 font-normal text-soft">{atm.summary}</p>
                <ul className="mt-300">{atm.features?.map((f) => <li key={f} className="body-2 flex gap-100 border-t border-ink/15 py-100"><Check size={20} aria-hidden className="mt-25 shrink-0 text-leaf" />{f}</li>)}</ul>
                <div className="mt-300 flex flex-wrap gap-100">
                  <Link href={`/products/${atm.slug}`} className="btn btn-primary">See the water ATM</Link>
                  <Link href="/projects/moyale-water-atm" className="btn btn-quiet">At work in Moyale</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Treatment and filtration */}
      {treatment.length > 0 && (
        <section id="treatment" className="bg-mist">
          <div className="wrap py-800 lg:py-900">
            <div className="grid items-end gap-200 pb-500 lg:grid-cols-12" data-reveal>
              <h2 className="heading-1 lg:col-span-7">What is in your water?</h2>
              <p className="title-2 max-w-[480px] font-normal text-soft lg:col-span-5">Disinfection works on clear water. If yours is muddy, salty or high in fluoride, it needs treatment first.</p>
            </div>
            <WaterProblem products={treatment} />
            <Link href="/products#treatment" className="body-1 mt-300 inline-flex items-center gap-75 text-leaf">See all treatment and filtration <ArrowRight aria-hidden /></Link>
          </div>
        </section>
      )}

      {/* 5. Solar */}
      <section id="solar" className="bg-gold">
        <div className="wrap grid gap-500 py-800 lg:grid-cols-12 lg:py-900">
          <div className="lg:col-span-6" data-reveal>
            <h2 className="heading-1">Solar power that runs it all</h2>
            <p className="title-2 mt-200 max-w-[520px] font-normal">The same team designs and installs solar for pumps, clinics, homes, farms and businesses.</p>
            <ul className="mt-400">
              {solar.map((x) => (
                <li key={x.id} className="group relative flex items-center justify-between gap-200 border-t border-ink/25 py-200 last:border-b">
                  <div><h3 className="heading-5"><Link href={`/services/${x.slug}`} className="after:absolute after:inset-0">{x.title}</Link></h3><p className="mt-25 max-w-[480px]">{x.summary}</p></div>
                  <ArrowRight size={24} aria-hidden className="shrink-0 transition-transform duration-500 group-hover:translate-x-75" />
                </li>
              ))}
            </ul>
            <div className="mt-300"><Link href="/products#solar" className="btn btn-primary">See solar products</Link></div>
          </div>
          <div className="relative min-h-[420px] lg:col-span-6 lg:min-h-0" data-reveal>
            <div className="absolute inset-y-0 left-0 w-[72%]"><Photo src={s.heroEnergyImage} alt="Solar panels on a frame in open farmland in West Gojam" sizes="(min-width: 1024px) 480px, 80vw" position="object-bottom" /></div>
            <div className="absolute right-0 bottom-[8%] aspect-[4/3] w-[52%] border-8 border-gold"><Photo src="/images/products/solar-room.jpg" alt="Inverters and batteries on the wall of a solar powered water plant by Moerk Water" sizes="(min-width: 1024px) 320px, 50vw" position="object-right" /></div>
          </div>
        </div>
      </section>

      {monitoring && (
        <section id="monitoring" className="on-leaf bg-leaf-dark text-white">
          <div className="wrap py-800 lg:py-900">
            <div className="grid items-end gap-200 pb-500 lg:grid-cols-12" data-reveal>
              <h2 className="heading-1 lg:col-span-7">Know before a machine stops</h2>
              <p className="title-2 max-w-[480px] font-normal text-leaf-tint lg:col-span-5">Early warning for medium and large factories, and live readings from your solar and water systems.</p>
            </div>
            <Monitoring />
            <div className="mt-500 flex flex-wrap gap-100">
              <Link href={monitorLink(monitoring.title)} className="btn btn-gold">Ask for monitoring</Link>
              <Link href="/services/monitoring" className="btn btn-onleaf">How it works</Link>
            </div>
          </div>
        </section>
      )}

      {/* After you choose */}
      <section className="wrap py-800 lg:py-900">
        <div className="grid gap-500 lg:grid-cols-12">
          <h2 className="heading-2 lg:col-span-7" data-reveal>We stay after the installation is done</h2>
          <dl className="grid grid-cols-3 gap-200 lg:col-span-5" data-reveal>
            {s.stats.map(([v, l]) => <div key={l} className="flex flex-col-reverse justify-end"><dt className="caption-2 mt-50 text-soft">{l}</dt><dd className="heading-4 text-leaf">{v}</dd></div>)}
          </dl>
        </div>
        <ol className="mt-600 grid gap-300 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => <li key={t} data-reveal className="bg-leaf-tint p-300"><span className="heading-2 text-teal">{i + 1}</span><h3 className="heading-5 mt-300">{t}</h3><p className="mt-75 text-soft">{d}</p></li>)}
        </ol>
      </section>

      {featured.length > 0 && (
        <section className="wrap pb-800 lg:pb-900">
          <div className="flex flex-wrap items-end justify-between gap-200">
            <h2 className="heading-2 max-w-[680px]">Working today, in the places that need it</h2>
            <Link href="/projects" className="body-2 link">All projects</Link>
          </div>
          <div className="mt-500 grid gap-x-300 gap-y-600 lg:grid-cols-12">
            {featured.map((p, i) => <div key={p.id} className={i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}><ProjectCard p={p} wide={i % 4 === 0 || i % 4 === 3} /></div>)}
          </div>
        </section>
      )}

      {/* Statement and coverage */}
      <section className="on-leaf bg-earth text-white">
        <div className="wrap py-800 lg:py-900">
          <Tagline text={s.tagline} />
          {regions.length > 0 && (
            <div className="mt-700 grid gap-400 lg:grid-cols-12">
              <div className="lg:col-span-4"><h2 className="heading-4">Where we have worked</h2><p className="mt-100 text-earth-tint">Completed sites by region, 2025 to 2026.</p></div>
              <ul className="grid gap-x-400 sm:grid-cols-2 lg:col-span-8">
                {regions.map((r) => (
                  <li key={r.id} data-reveal className="grid grid-cols-[1fr_auto] items-baseline gap-x-200 border-t border-white/20 py-200">
                    <h3 className="heading-6">{r.title}</h3><p className="heading-6 tabular-nums">{r.sites} <span className="body-6">{r.sites === 1 ? 'site' : 'sites'}</span></p>
                    <div aria-hidden className="col-span-2 mt-100 h-[4px] bg-white/15"><div className="h-full origin-left bg-gold" style={{ transform: `scaleX(${r.sites / most})` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section aria-label="Partners and clients" className="wrap pt-800">
        <h2 className="heading-3">Who we work with</h2>
        <ul className="mt-300 flex flex-wrap justify-center gap-x-100 gap-y-75 lg:justify-between">
          {partners.map((p) => {
            const logo = <Image src={p.image!} alt={p.title} width={160} height={143} className="h-auto w-full mix-blend-multiply" />
            return <li key={p.id} className="w-[22%] sm:w-[15%] lg:w-[7.5%]">{p.url ? <a href={p.url} target="_blank" rel="noopener" className="block">{logo}</a> : logo}</li>
          })}
        </ul>
      </section>
      {posts.length > 0 && (
        <section className="wrap pt-800 lg:pt-900">
          <div className="flex flex-wrap items-end justify-between gap-200">
            <h2 className="heading-3">From our blog</h2>
            <Link href="/blog" className="body-2 link">All articles</Link>
          </div>
          <div className="mt-400 grid gap-x-300 gap-y-600 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.id} p={postCard(p)} />)}</div>
        </section>
      )}
      <Questions items={faqs.filter((f) => f.page !== 'Water disinfection page')} />
      <FinalCta s={s} title="Tell us how many people you need to reach" />
    </>
  )
}
