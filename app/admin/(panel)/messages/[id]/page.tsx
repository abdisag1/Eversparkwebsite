import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, EnvelopeSimple, Phone } from '@phosphor-icons/react/dist/ssr'
import { Head, Panel } from '@/components/admin/ui'
import { tel } from '@/components/sections'
import { requireUser } from '@/lib/auth'
import type { Message } from '@/lib/content'
import { dateTime } from '@/lib/format'
import { store } from '@/lib/store'
import { MessageTools } from './tools'

export const metadata = { title: 'Message' }
export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser()
  const m = (await store.get('messages', (await params).id)) as Message | null
  if (!m) notFound()
  const facts = [['Email', m.email], ['Phone', m.phone], ['Organisation', m.organisation], ['Needs', m.topic]].filter(([, v]) => v)
  return (
    <div className="max-w-[880px]">
      <Link href="/admin/messages" className="body-5 link mb-200 inline-flex items-center gap-75"><ArrowLeft aria-hidden />Messages</Link>
      <Head title={m.name} text={dateTime(m.createdAt)}><MessageTools id={m.id} read={m.read} name={m.name} /></Head>
      <Panel>
        <dl className="grid gap-200 p-300 sm:grid-cols-2">{facts.map(([k, v]) => <div key={k}><dt className="caption-1 text-soft">{k}</dt><dd className="body-2 break-words">{v}</dd></div>)}</dl>
        <p className="border-t border-line p-300 break-words whitespace-pre-wrap">{m.message}</p>
        <div className="flex flex-wrap gap-75 border-t border-line p-300">
          <a href={`mailto:${encodeURIComponent(m.email).replace('%40', '@')}?subject=${encodeURIComponent(`Your request to Ever Spark${m.topic ? `: ${m.topic}` : ''}`)}`} className="btn btn-sm btn-primary"><EnvelopeSimple size={18} aria-hidden />Reply by email</a>
          {m.phone && <a href={tel(m.phone)} className="btn btn-sm btn-quiet"><Phone size={18} aria-hidden />Call</a>}
        </div>
      </Panel>
    </div>
  )
}
