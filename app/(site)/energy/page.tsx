import type { Metadata } from 'next'
import { AreaPage } from '@/components/area-page'
import { areas } from '@/lib/areas'

export const metadata: Metadata = { title: areas.energy.label, description: areas.energy.seo, alternates: { canonical: areas.energy.href } }
export default function Page() { return <AreaPage area="energy" /> }
