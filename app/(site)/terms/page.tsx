import type { Metadata } from 'next'
import { Body } from '@/components/body'
import { PageHead } from '@/components/sections'
import { settings } from '@/lib/content'

export const metadata: Metadata = { title: 'Terms of use', alternates: { canonical: '/terms' } }
export default async function Terms() {
  const s = await settings()
  return (
    <>
      <PageHead title="Terms of use" text="Last updated 24 December 2026" />
      <div className="wrap pb-900"><Body text={`## About this website
This website is run by Ever Spark Technologies PLC, Hawassa, Ethiopia. It describes our products, services and projects.

## Product information
Capacities and specifications are maximum values provided by the manufacturers. Real performance depends on water quality, power and how the system is used. The system finder gives a first estimate, not a final design.

## Quotes and orders
Nothing on this website is an offer to sell. Prices, delivery and warranty terms are set out in the written quote or contract we agree with you.

## Text, photos and logos
Our text, photos and logo belong to Ever Spark Technologies PLC. Partner names and logos belong to their owners. Please ask before you reuse them.

## Links
We link to the websites of partners. We are not responsible for what they publish.

## Questions
Write to ${s.email}.`} /></div>
    </>
  )
}
