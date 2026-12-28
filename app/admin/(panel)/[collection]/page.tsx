import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FileDashed, Plus } from '@phosphor-icons/react/dist/ssr'
import { MoveButtons } from '@/components/admin/move'
import { Head, Panel, Status } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import { collection } from '@/lib/collections'
import { byOrder } from '@/lib/content'
import { longDate } from '@/lib/format'
import { store } from '@/lib/store'

type Props = { params: Promise<{ collection: string }> }
export async function generateMetadata({ params }: Props) { return { title: collection((await params).collection)?.label } }

export default async function ListPage({ params }: Props) {
  await requireUser()
  const c = collection((await params).collection)
  if (!c) notFound()
  const items = (await store.list(c.name)).sort(c.ordered ? byOrder : (a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')))
  return (
    <>
      <Head title={c.label} text={c.description}><Link href={`/admin/${c.name}/new`} className="btn btn-sm btn-primary"><Plus size={16} aria-hidden />Add a {c.singular}</Link></Head>
      <Panel>
        {items.length ? <ul>{items.map((x, i) => (
          <li key={x.id} className="relative flex items-center gap-200 border-t border-line p-100 transition-colors first:rounded-t-2xl first:border-t-0 last:rounded-b-2xl hover:bg-mist sm:px-200">
            {c.image && <div className="relative size-[56px] shrink-0 overflow-hidden rounded-lg border border-line bg-white">{typeof x[c.image] === 'string' && <Image src={x[c.image] as string} alt="" fill sizes="56px" className={c.name === 'partners' ? 'object-contain' : 'object-cover'} />}</div>}
            <div className="min-w-0 flex-1 py-50">
              <Link href={`/admin/${c.name}/${x.id}`} className="body-4 block truncate after:absolute after:inset-0">{String(x.title)}</Link>
              <p className="body-6 truncate text-soft">{c.detail === 'date' ? longDate(String(x.date)) : String(x[c.detail ?? ''] ?? '')}</p>
            </div>
            <Status value={x.status} />
            {c.ordered && <MoveButtons collection={c.name} id={x.id} title={String(x.title)} first={i === 0} last={i === items.length - 1} />}
          </li>))}</ul>
        : <div className="p-600 text-center"><FileDashed size={40} aria-hidden className="mx-auto text-teal" /><h2 className="title-3 mt-100">Nothing here yet</h2><p className="body-6 mx-auto mt-50 max-w-[400px] text-soft">{c.description}</p><div className="mt-200"><Link href={`/admin/${c.name}/new`} className="btn btn-sm btn-primary">Add the first {c.singular}</Link></div></div>}
      </Panel>
    </>
  )
}
