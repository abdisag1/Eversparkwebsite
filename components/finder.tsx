'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Product } from '@/lib/content'
import { LITRES_EACH, models, needs, reach, show } from '@/lib/ranges'
import { ProductPhoto } from './photo'

export type Item = Pick<Product, 'slug' | 'title' | 'image' | 'category' | 'sizes' | 'needs' | 'bestFor'> & { surface?: string }

const steps = [
  { people: 10, name: 'Family or field team', crowd: 4 },
  { people: 500, name: 'School or health post', crowd: 14 },
  { people: 2500, name: 'Village', crowd: 46 },
  { people: 10000, name: 'Small town', crowd: 94 },
  { people: 50000, name: 'Town', crowd: 156 },
  { people: 100000, name: 'City', crowd: 238 },
]
const ACROSS = 16, UP = 15
/** One path holding a crowd of people, filled from the bottom row up. */
const crowd = (n: number) => Array.from({ length: n }, (_, i) => {
  const row = Math.floor(i / ACROSS), inRow = Math.min(ACROSS, n - row * ACROSS)
  const x = (ACROSS * 10 - inRow * 10) / 2 + (i % ACROSS) * 10 + 5, y = (UP - row) * 14 - 13
  return `M${x} ${y}a2.1 2.1 0 1 0 .01 0zM${x - 3} ${y + 12.4}v-4.4a3 3 0 0 1 6 0v4.4z`
}).join('')

/** Products chosen by the number of people they have to serve. */
export function Finder({ items, limit = 8 }: { items: Item[]; limit?: number }) {
  const [step, setStep] = useState(2)
  const [each, setEach] = useState(LITRES_EACH)
  const [need, setNeed] = useState('')
  const [all, setAll] = useState(false)
  const paths = useMemo(() => steps.map((s) => crowd(s.crowd)), [])
  const { people, name } = steps[step]
  const wanted = people * each
  const suits = items.filter((p) => !need || p.needs?.includes(need))
  // The smallest model that is large enough. Anything over 15 times the need is left out as too large.
  const enough = suits.flatMap((p) => { const m = models(p).find((x) => x.litres >= wanted); return m ? [{ p, m }] : [] }).sort((a, b) => a.m.litres - b.m.litres)
  const right = enough.filter(({ m }) => m.litres <= wanted * 15)
  const found = right.length ? right : enough.slice(0, 1)
  const custom = suits.filter((p) => !models(p).length && p.needs?.length)
  const shown = all ? found : found.slice(0, limit)
  const pill = (on: boolean) => `body-5 rounded-full border px-200 py-75 transition-colors ${on ? 'border-leaf bg-leaf text-white' : 'border-line bg-white text-ink hover:bg-mist'}`

  return (
    <div onClickCapture={(e) => { e.currentTarget.dataset.moved = '' }}>
      <fieldset className="on-leaf bg-leaf text-white">
        <legend className="sr-only">Number of people</legend>
        <div className="wrap grid grid-cols-6 pt-500 lg:pt-700">
          {steps.map((s, i) => {
            const on = i === step
            return (
              <label key={s.people} className="group relative flex cursor-pointer flex-col justify-end px-25 pb-200 sm:px-75 lg:pb-400">
                <input type="radio" name="people" className="peer sr-only" checked={on} onChange={() => { setStep(i); setAll(false) }} />
                <svg viewBox={`0 0 ${ACROSS * 10} ${UP * 14}`} aria-hidden className={`w-full transition-colors duration-500 ${on ? 'text-gold-light' : 'text-leaf-tint/45 group-hover:text-leaf-tint/80'}`}><path d={paths[i]} fill="currentColor" /></svg>
                <span aria-hidden className={`mt-75 h-[4px] w-full transition-colors duration-500 lg:mt-100 ${on ? 'bg-gold-light' : 'bg-white/20'}`} />
                <span className={`caption-3 mt-100 text-center tabular-nums sm:heading-6 lg:heading-5 ${on ? 'text-white' : 'text-leaf-tint'}`}>{show(s.people)}</span>
                <span className={`body-6 sr-only text-center lg:not-sr-only ${on ? 'text-white' : 'text-leaf-tint'}`}>{s.name}</span>
                <span aria-hidden className="pointer-events-none absolute inset-25 rounded-lg peer-focus-visible:outline-2 peer-focus-visible:outline-gold" />
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="wrap pt-400 lg:pt-500">
        <div className="flex flex-col gap-300 lg:flex-row lg:items-start lg:justify-between">
          <fieldset>
            <legend className="title-4 mb-100">What do you need to do?</legend>
            <div className="flex flex-wrap gap-75">{['', ...needs].map((x) => <button key={x} type="button" aria-pressed={need === x} onClick={() => { setNeed(x); setAll(false) }} className={pill(need === x)}>{x || 'Show everything'}</button>)}</div>
          </fieldset>
          <fieldset className="shrink-0">
            <legend className="title-4 mb-100">Water for each person, each day</legend>
            <div className="flex flex-wrap gap-75">{[[5, '5 L, drinking only'], [20, '20 L, basic needs']].map(([v, l]) => <button key={v} type="button" aria-pressed={each === v} onClick={() => { setEach(v as number); setAll(false) }} className={pill(each === v)}>{l}</button>)}</div>
          </fieldset>
        </div>

        <p aria-live="polite" className="heading-4 mt-500 max-w-[900px]">{right.length ? `${right.length} ${right.length === 1 ? 'product fits' : 'products fit'}` : found.length ? 'Our smallest unit is more than enough for' : 'No single unit fits'} <span className="text-soft">a {name.toLowerCase()} of about {show(people)} people</span></p>
        {found.length > 0 ? (
          <ul className="mt-300 grid grid-cols-2 gap-x-200 gap-y-400 lg:grid-cols-4 lg:gap-x-300">
            {shown.map(({ p, m }, i) => (
              <li key={`${p.slug}-${step}-${each}-${need}`} style={{ '--i': i % 8 } as React.CSSProperties} className={`rise group relative flex flex-col ${i > 3 && !all ? 'max-lg:hidden' : ''}`}>
                <ProductPhoto src={p.image} alt="" sizes="(min-width: 1024px) 300px, 50vw" className="aspect-[4/3] bg-leaf-tint" />
                <p className="caption-1 mt-200 text-soft">{p.category}</p>
                <h3 className="body-1 mt-25 sm:heading-6"><Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                <p className="body-4 mt-75 text-teal-dark">{need === needs[1] && p.surface ? `${p.surface} L a day for surfaces, at 0.1%` : `Up to ${show(reach(m.litres, each))} people`}</p>
                <p className="body-6 text-soft">{m.name !== p.title && `Model ${m.name}, `}{show(m.litres)} L of water a day</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-200 max-w-[560px] text-soft">{need ? 'We can combine several units, or treat the water in more than one step. ' : ''}Send us your numbers and we will work out a system with you.</p>
        )}
        <div className="mt-500 flex flex-wrap items-center gap-200">
          <Link href={`/contact?people=${people}&litres=${wanted}`} className="btn btn-primary">Get a quote for {show(people)} people</Link>
          {found.length > 4 && !all && <button type="button" onClick={() => setAll(true)} className={`btn btn-quiet ${found.length > limit ? '' : 'lg:hidden'}`}>Show all {found.length}</button>}
        </div>
        {custom.length > 0 && <p className="body-6 mt-300 max-w-[760px] text-soft">Also sized for each site: {custom.map((p, i) => <span key={p.slug}>{i ? ', ' : ''}<Link href={`/products/${p.slug}`} className="link">{p.title}</Link></span>)}.</p>}
        <p className="body-6 mt-100 max-w-[760px] text-soft">A first guide from the makers&rsquo; ratings. We test your water and confirm the size before you order.</p>
      </div>
    </div>
  )
}
