import type { Metadata } from 'next'
import { Clock, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react/dist/ssr'
import { PageHead, tel } from '@/components/sections'
import { published, settings } from '@/lib/content'
import { ContactForm } from './form'

export const metadata: Metadata = { title: 'Request a quote', description: 'Contact Ever Spark Technologies in Hawassa for solar power, solar pumps, water disinfection, water ATMs, monitoring or repair.', alternates: { canonical: '/contact' } }

export default async function Contact() {
  const [s, products, services] = await Promise.all([settings(), published('products'), published('services')])
  const row = 'flex gap-200 border-t border-line py-200'
  return (
    <>
      <PageHead title="Request a quote" text="Tell us what you need. The more you can say about the site, the more precise our answer will be." />
      <div className="wrap grid gap-600 pb-900 lg:grid-cols-12">
        <div className="lg:col-span-7"><ContactForm products={products.map(({ slug, title }) => ({ slug, title }))} services={services.map((x) => x.title)} /></div>
        <address className="not-italic lg:col-span-4 lg:col-start-9">
          <h2 className="heading-5 mb-200">Prefer to talk?</h2>
          <div className={row}><Phone size={24} aria-hidden className="shrink-0 text-teal" /><div className="flex flex-col gap-50">{s.phones.map((p) => <a key={p} href={tel(p)} className="link body-2">{p}</a>)}</div></div>
          <div className={row}><EnvelopeSimple size={24} aria-hidden className="shrink-0 text-teal" /><a href={`mailto:${s.email}`} className="link body-2 break-all">{s.email}</a></div>
          <div className={row}><MapPin size={24} aria-hidden className="shrink-0 text-teal" /><p className="whitespace-pre-line">{s.address}</p></div>
          {!!s.hours?.length && <div className={row}><Clock size={24} aria-hidden className="shrink-0 text-teal" /><ul>{s.hours.map((h) => <li key={h}>{h}</li>)}</ul></div>}
        </address>
      </div>
    </>
  )
}
