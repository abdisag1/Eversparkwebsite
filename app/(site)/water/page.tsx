import type { Metadata } from 'next'
import { AreaPage } from '@/components/area-page'
import { areas } from '@/lib/areas'

export const metadata: Metadata = { title: areas.water.name, description: areas.water.seo, alternates: { canonical: areas.water.href } }
export default function Page() { return <AreaPage area="water" /> }
