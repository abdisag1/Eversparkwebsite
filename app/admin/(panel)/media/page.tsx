import { requireUser } from '@/lib/auth'
import { mediaList } from '@/lib/media'
import { MediaGrid } from './grid'

export const metadata = { title: 'Photos' }
export default async function MediaPage() { await requireUser(); return <MediaGrid media={await mediaList()} /> }
