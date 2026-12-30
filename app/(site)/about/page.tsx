import type { Metadata } from 'next'
import { Photo } from '@/components/photo'
import { FinalCta, PageHead } from '@/components/sections'
import { ABOUT_IMAGE, published, settings } from '@/lib/content'

export const metadata: Metadata = { title: 'About us', description: 'A team of Ethiopian engineers in Hawassa who install, monitor and maintain clean water and solar energy systems.', alternates: { canonical: '/about' } }

const values = [
  ['Make a real impact', 'We use smart, green technology to make daily life better.'],
  ['Teamwork', 'We talk openly and work closely with our staff and partners.'],
  ['Honesty', 'We are clear, open and responsible in everything we do.'],
  ['Always growing', 'We keep learning and getting better at our jobs.'],
  ['Care for the earth', 'We build systems that last and use clean energy to protect our future.'],
  ['Put customers first', 'We make sure our systems work day and night, and we are there to help.'],
]

export default async function About() {
  const [s, team] = await Promise.all([settings(), published('team')])
  return (
    <>
      <PageHead title="Good technology fails without people nearby who can fix it" text="Ever Spark Technologies was founded in Hawassa in 2024 to be those people." />
      <section className="wrap grid gap-500 pb-800 lg:grid-cols-12">
        <div className="relative aspect-[4/3] bg-mist lg:col-span-7"><Photo src={s.aboutImage} alt={s.aboutImage === ABOUT_IMAGE ? 'The Ever Spark team with health facility staff after commissioning' : 'Ever Spark Technologies at work'} sizes="(min-width: 1024px) 720px, 100vw" eager /></div>
        <div className="flex flex-col justify-end gap-200 text-soft lg:col-span-5">
          <h2 className="heading-4 text-ink">Why we started</h2>
          <p>Our founders worked alongside international firms and saw the same thing happen again and again. Excellent water and energy equipment reached Ethiopia, then stopped working because nobody close by could install it well or repair it.</p>
          <p>So we built a company that does the whole job: sourcing, installation, remote monitoring and maintenance. We measure success by how long a system keeps running, not by the day it is switched on.</p>
          <p>We focus on places that are often left out: rural communities, health centers and towns far from the grid.</p>
        </div>
      </section>
      <section className="grid lg:grid-cols-2">
        <div className="bleed-left bg-leaf p-400 text-white sm:p-700"><h2 className="heading-5 text-gold-light">Our mission</h2><p className="heading-5 mt-200 font-medium">To deliver innovative, smart technologies that provide sustainable water, sanitation and renewable energy, improve lives and build healthier, more self reliant communities.</p></div>
        <div className="bleed-right bg-gold-tint p-400 sm:p-700"><h2 className="heading-5 text-leaf">Our vision</h2><p className="heading-5 mt-200 font-medium">To be a leading provider of clean water, health and energy solutions, giving communities the smart, renewable tools they need to thrive.</p></div>
      </section>
      <section className="wrap py-800 lg:py-900">
        <h2 className="heading-3">What we hold ourselves to</h2>
        <ul className="mt-500 grid gap-x-300 gap-y-400 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([t, d]) => <li key={t} data-reveal className="border-t border-line pt-200"><h3 className="heading-6">{t}</h3><p className="mt-75 text-soft">{d}</p></li>)}
        </ul>
      </section>
      {team.length > 0 && (
        <section className="bg-mist"><div className="wrap py-800 lg:py-900">
          <h2 className="heading-3">The people you will work with</h2>
          <ul className="mt-500 grid grid-cols-2 gap-x-200 gap-y-400 sm:grid-cols-3 lg:grid-cols-5">
            {team.map((m) => (
              <li key={m.id} data-reveal>
                <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-white"><Photo src={m.image} alt={`Portrait of ${m.title}`} sizes="200px" /></div>
                <h3 className="body-1 mt-200">{m.title}</h3><p className="body-5 mt-25 text-leaf">{m.role}</p><p className="body-6 mt-75 text-soft">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div></section>
      )}
      <FinalCta s={s} />
    </>
  )
}
