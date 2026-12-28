'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import { ProductPhoto } from './photo'

export type Treatment = { slug: string; title: string; image?: string; reach: string | null }
const problems = [
  ['High fluoride', 'Common in Rift Valley groundwater', 'Reverse osmosis with membranes chosen for fluoride. The water is tested first.', ['brackish-water-ro']],
  ['Salty wells', 'Salinity up to 5,000 ppm', 'Reverse osmosis pushes the water through a dense membrane and leaves the salt behind.', ['brackish-water-ro']],
  ['Muddy rivers and lakes', 'Rainy season and floods', 'Fibre filters take out the mud, then sand or a membrane finishes the job, inside one container.', ['containerized-smf', 'containerized-sand']],
  ['Hard or iron rich water', 'Common in highland aquifers', 'Tanks of softening and iron removal media, on their own or before another step.', ['multimedia-filters']],
  ['Bacteria and viruses', 'Rural surface sources', 'Fine filters and ultraviolet light, with no chemicals added.', ['uv-filtration', 'uv-led-disinfection']],
  ['Wastewater nearby', 'Rivers close to urban areas', 'Ceramic membranes, combined with ultraviolet light.', ['silicon-carbide-ultrafiltration']],
  ['No supply after a disaster', 'Tanks, pools, wells or the sea', 'Portable filters that run without electricity, or with their own engine.', ['acti-supply-filter', 'acti-supply-sw8000']],
] as const

/** Leads with the water problem, because most people know that before they know the treatment. */
export function WaterProblem({ products }: { products: Treatment[] }) {
  const [at, setAt] = useState(0)
  const [name, , text, slugs] = problems[at]
  const match = slugs.flatMap((s) => products.find((p) => p.slug === s) ?? [])
  return (
    <div className="grid gap-300 lg:grid-cols-12" onClickCapture={(e) => { e.currentTarget.dataset.moved = '' }}>
      <div role="group" aria-label="What is in your water?" className="lg:col-span-5">
        {problems.map(([t, where], i) => (
          <button key={t} type="button" aria-pressed={i === at} aria-controls="treatment" onClick={() => setAt(i)} className={`flex w-full items-center justify-between gap-200 px-200 py-100 text-left transition-colors lg:py-200 ${i === at ? 'bg-leaf text-white' : 'hover:bg-white'}`}>
            <span><span className="heading-6 block">{t}</span><span className={`body-6 ${i === at ? 'text-leaf-tint' : 'text-soft'}`}>{where}</span></span>
            <ArrowRight size={20} aria-hidden className={`shrink-0 transition-opacity duration-300 ${i === at ? '' : 'opacity-0'}`} />
          </button>
        ))}
      </div>
      <div id="treatment" className="flex flex-col bg-white p-300 sm:p-500 lg:col-span-7" aria-live="polite">
        <div key={name} className="rise flex grow flex-col">
          <p className="heading-5 max-w-[560px]">{text}</p>
          <ul className={`mt-300 grid grow gap-300 ${match.length > 1 ? 'grid-cols-2' : ''}`}>
            {match.map((p) => (
              <li key={p.slug} className="group relative flex flex-col">
                <ProductPhoto src={p.image} alt="" sizes="(min-width: 1024px) 640px, 100vw" className="min-h-[200px] grow bg-leaf-tint lg:min-h-[280px]" />
                <h3 className="body-1 mt-200 sm:heading-6"><Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                <p className="body-4 text-teal-dark">{p.reach ?? 'Sized to your water test'}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
