'use client'
import Image from 'next/image'
import { useState } from 'react'
import { WarningChart } from './warning-chart'
import { ArrowRight, Bell, FileText, MapPin, SlidersHorizontal } from '@phosphor-icons/react'

const LIVE = 'From the Ever Spark Monitoring dashboard, with sample data.'
const kinds = [
  { name: 'Factory machines', note: 'For medium and large plants', image: '', chart: '', source: 'An example, not real readings. Offered as a pilot, set up with your engineers.', text: 'Worn bearings, misalignment and overheating show early signs. We warn your team while there is still time to plan the repair.', reads: ['Vibration', 'Motor current', 'Bearing temperature'] },
  { name: 'Solar energy', note: 'Panels, inverters, batteries and pumps', image: 'voltage', source: LIVE, chart: 'System voltage over 24 hours', text: 'See the voltage rise and fall with the sun, and spot a weak battery or panel early.', reads: ['System voltage', 'Inverters and batteries', 'Solar pumps'] },
  { name: 'Water', note: 'Quality, flow and disinfectant', image: 'quality', source: LIVE, chart: 'Active chlorine and pH over 24 hours', text: 'Know that the water is safe, and how much has been treated, without visiting the site.', reads: ['Active chlorine and pH', 'Flow and total water treated', 'Disinfectant left in the tank'] },
]
const facts = [
  [Bell, 'Alarms by email and SMS', 'The right people hear the moment something needs attention.'],
  [FileText, 'Reports in your inbox', 'Daily, weekly, monthly or yearly, as a PDF and a spreadsheet.'],
  [MapPin, 'Every site on one map', 'See which sites are online and which have gone quiet.'],
  [SlidersHorizontal, 'Settings from the office', 'Adjust a Clara system remotely, with a confirmation each time.'],
] as const

/** What we can watch, each with the matching chart from our own dashboard. Stands on a dark green section. */
export function Monitoring() {
  const [at, setAt] = useState(0)
  const kind = kinds[at]
  return (
    <div onClickCapture={(e) => { e.currentTarget.dataset.moved = '' }}>
      <div className="grid gap-300 lg:grid-cols-12">
        <div role="group" aria-label="What do you want to monitor?" className="lg:col-span-5 lg:flex lg:flex-col">
          {kinds.map((k, i) => (
            <button key={k.name} type="button" aria-pressed={i === at} aria-controls="monitor-view" onClick={() => setAt(i)} className={`flex w-full items-center justify-between gap-200 px-200 py-200 text-left transition-colors lg:grow lg:px-400 lg:py-300 ${i === at ? 'bg-gold text-ink' : 'text-white hover:bg-white/10'}`}>
              <span><span className="heading-5 block">{k.name}</span><span className={`body-5 ${i === at ? '' : 'text-leaf-tint'}`}>{k.note}</span></span>
              <ArrowRight size={24} aria-hidden className={`shrink-0 transition-opacity duration-300 ${i === at ? '' : 'opacity-0'}`} />
            </button>
          ))}
        </div>
        <div id="monitor-view" aria-live="polite" className="bg-paper p-200 text-ink sm:p-400 lg:col-span-7">
          {/* The dashboard charts load together, so a choice never shows an empty box */}
          <div className="relative aspect-[1120/664]">
            {!kind.image && <WarningChart />}
            {kinds.map((k, i) => k.image && <Image key={k.image} src={`/images/monitoring/${k.image}.png`} alt={i === at ? `Dashboard chart: ${k.chart.toLowerCase()}` : ''} aria-hidden={i !== at} fill sizes="(min-width: 1024px) 640px, 100vw" className={`object-contain transition-opacity duration-500 ${i === at ? '' : 'opacity-0'}`} />)}
          </div>
          <div key={kind.name} className="rise">
            <p className="caption-2 mt-100 text-soft">{kind.source}</p>
            <p className="body-1 mt-200 max-w-[560px]">{kind.text}</p>
            <ul className="mt-200 flex flex-wrap gap-75">{kind.reads.map((r) => <li key={r} className="body-6 bg-leaf-tint px-100 py-50">{r}</li>)}</ul>
          </div>
        </div>
      </div>
      <ul className="mt-500 grid grid-cols-1 gap-x-300 gap-y-300 sm:grid-cols-2 lg:mt-600 lg:grid-cols-4">
        {facts.map(([Icon, t, d]) => <li key={t} className="flex gap-200 lg:block"><Icon size={28} aria-hidden className="shrink-0 text-gold-light" /><div><h3 className="heading-6 lg:mt-200">{t}</h3><p className="body-5 mt-50 text-leaf-tint">{d}</p></div></li>)}
      </ul>
    </div>
  )
}
