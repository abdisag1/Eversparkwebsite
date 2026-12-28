import type { Metadata } from 'next'
import { ServiceCard } from '@/components/cards'
import { FinalCta, PageHead } from '@/components/sections'
import { areas } from '@/lib/areas'
import { published, settings } from '@/lib/content'

export const metadata: Metadata = { title: 'Services', description: 'Solar power, solar pumping, building electrics, water disinfection, on site chlorine, water ATMs, monitoring and maintenance in Ethiopia.', alternates: { canonical: '/services' } }

export default async function Services() {
  const [s, services] = await Promise.all([settings(), published('services')])
  const groups = [
    { name: 'Energy', text: areas.energy.home },
    { name: 'Water', text: areas.water.home },
    { name: 'Support', text: 'We look after the equipment we install, and equipment that others have left behind.' },
  ]
  return (
    <>
      <PageHead title="Energy, water and the care that keeps both running" text="Design, supply, installation, training, monitoring and repair from one team." />
      <div className="wrap pb-900">
        {groups.map((g) => {
          const own = services.filter((x) => x.area === g.name)
          return own.length > 0 && (
            <section key={g.name} className="border-t border-line py-600">
              <h2 className="heading-3">{g.name}</h2><p className="mt-100 max-w-[560px] text-soft">{g.text}</p>
              <div className="mt-400 grid gap-300 sm:grid-cols-2 lg:grid-cols-3">{own.map((x) => <ServiceCard key={x.id} x={x} />)}</div>
            </section>
          )
        })}
      </div>
      <FinalCta s={s} />
    </>
  )
}
