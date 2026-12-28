'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import { show } from '@/lib/ranges'

export type Kit = { slug: string; title: string; image?: string; bestFor?: string; doses: Record<string, number>; batch?: string }
const jobs = [
  { key: '0.1%', name: 'Floors and surfaces', note: 'Litres of 0.1% solution a day, for everyday cleaning.' },
  { key: '0.5%', name: 'High risk areas', note: 'Litres of 0.5% solution a day, for spills and isolation rooms.' },
  { key: '0.05%', name: 'Hands and laundry', note: 'Litres of 0.05% solution a day.' },
  { key: 'pool', name: 'Swimming pools', note: 'Grams of active chlorine a day. The dose depends on the pool, so we size it with you.' },
]
const can = 'M3 5h3V2h3v3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'

/** WATA kits side by side. Each small can stands for 20 litres, the size people carry water in. */
export function Disinfect({ kits }: { kits: Kit[] }) {
  const [job, setJob] = useState(jobs[0])
  const pool = job.key === 'pool'
  // A 0.5% solution holds 5 g of active chlorine in each litre.
  const amount = (k: Kit) => (pool ? (k.doses['0.5%'] ?? 0) * 5 : k.doses[job.key] ?? 0)
  return (
    <div onClickCapture={(e) => { e.currentTarget.dataset.moved = '' }}>
      <div role="group" aria-label="What do you need to disinfect?" className="flex flex-wrap gap-75">
        {jobs.map((j) => <button key={j.key} type="button" aria-pressed={j === job} onClick={() => setJob(j)} className={`body-1 rounded-full border px-200 py-75 transition-colors ${j === job ? 'border-leaf bg-leaf text-white' : 'border-line bg-white text-ink hover:bg-mist'}`}>{j.name}</button>)}
      </div>
      <p className="mt-200 text-soft" aria-live="polite">{job.note}</p>
      <ul className="mt-300 grid grid-cols-2 gap-x-200 gap-y-400 lg:min-h-[600px] lg:grid-cols-4 lg:gap-x-300">
        {kits.map((k) => {
          const n = amount(k), unit = pool ? 15 : 20, count = Math.max(1, Math.ceil(n / unit))
          return (
            <li key={k.slug} className="group relative flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-leaf-tint">
                {k.image && <Image src={k.image} alt="" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
              </div>
              <h3 className="heading-6 lg:heading-5 mt-200"><Link href={`/products/${k.slug}`} className="after:absolute after:inset-0">{k.title}</Link></h3>
              <p className="body-6 text-soft">{k.bestFor}</p>
              <p className="heading-2 mt-200 text-leaf">{show(n)} <span className="body-2 tracking-normal text-soft">{pool ? 'grams a day' : 'litres a day'}</span></p>
              <svg key={job.key} viewBox={`0 0 320 ${Math.ceil(count / 20) * 24}`} role="img" aria-label={pool ? `${show(n)} grams` : `About ${show(count)} cans of 20 litres`} className="rise mt-100 w-full text-gold">
                {Array.from({ length: count }, (_, i) => pool
                  ? <circle key={i} cx={(i % 20) * 16 + 6} cy={Math.floor(i / 20) * 24 + 10} r="6" fill="currentColor" />
                  : <path key={i} d={can} transform={`translate(${(i % 20) * 16} ${Math.floor(i / 20) * 24}) scale(.82)`} fill="currentColor" />)}
              </svg>
            </li>
          )
        })}
      </ul>
      <p className="body-6 text-soft">{pool ? 'One dot is 15 g of active chlorine.' : 'One can is 20 litres.'} Figures are the maker&rsquo;s maximum, with six batches a day.</p>
      <Link href="/products#surface" className="body-1 mt-300 inline-flex items-center gap-75 text-leaf">See the kits and test kits <ArrowRight aria-hidden /></Link>
    </div>
  )
}
