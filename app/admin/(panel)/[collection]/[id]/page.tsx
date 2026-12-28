import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowSquareOut } from '@phosphor-icons/react/dist/ssr'
import { ItemForm } from '@/components/admin/item-form'
import { Head } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import { collection } from '@/lib/collections'
import { mediaList } from '@/lib/media'
import { store } from '@/lib/store'

type Props = { params: Promise<{ collection: string; id: string }> }
export async function generateMetadata({ params }: Props) { return { title: `Edit ${collection((await params).collection)?.singular ?? ''}` } }

export default async function EditPage({ params }: Props) {
  await requireUser()
  const { collection: name, id } = await params
  const c = collection(name)
  if (!c) notFound()
  const item = id === 'new' ? null : await store.get(name, id)
  if (id !== 'new' && !item) notFound()
  return (
    <>
      <Link href={`/admin/${name}`} className="body-5 link mb-200 inline-flex items-center gap-75"><ArrowLeft aria-hidden />{c.label}</Link>
      <Head title={item ? String(item.title) : `New ${c.singular}`}>
        {item?.status === 'published' && c.publicPath && <a href={`${c.publicPath}/${item.slug}`} target="_blank" className="btn btn-sm btn-quiet">View on the website <ArrowSquareOut size={16} aria-hidden /></a>}
      </Head>
      <ItemForm key={id} c={c} item={item} media={await mediaList()} />
    </>
  )
}
