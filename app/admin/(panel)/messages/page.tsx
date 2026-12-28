import Link from 'next/link'
import { EnvelopeSimpleOpen, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr'
import { Head, Panel } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import type { Message } from '@/lib/content'
import { dateTime } from '@/lib/format'
import { store } from '@/lib/store'

export const metadata = { title: 'Messages' }
export default async function Messages({ searchParams }: { searchParams: Promise<{ q?: string; show?: string }> }) {
  await requireUser()
  const { q = '', show } = await searchParams
  const all = ((await store.list('messages')) as Message[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const needle = q.trim().toLowerCase()
  const list = all.filter((m) => (show !== 'unread' || !m.read) && (!needle || [m.name, m.email, m.organisation, m.topic, m.message].join(' ').toLowerCase().includes(needle)))
  const tab = 'title-4 rounded-lg px-100 py-75 transition-colors hover:bg-mist aria-[current]:bg-leaf-tint aria-[current]:text-leaf'
  return (
    <>
      <Head title="Messages" text="Everything sent from the contact page." />
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-100 p-100 sm:px-200">
          <nav aria-label="Filter" className="flex gap-50"><Link href="/admin/messages" aria-current={show !== 'unread' ? 'page' : undefined} className={tab}>All {all.length}</Link><Link href="/admin/messages?show=unread" aria-current={show === 'unread' ? 'page' : undefined} className={tab}>Unread {all.filter((m) => !m.read).length}</Link></nav>
          <form role="search" className="relative w-full sm:w-[280px]"><MagnifyingGlass size={18} aria-hidden className="absolute top-1/2 left-100 -translate-y-1/2 text-soft" />{show && <input type="hidden" name="show" value={show} />}<input name="q" type="search" defaultValue={q} aria-label="Search messages" placeholder="Search messages" className="field pl-500" /></form>
        </div>
        {list.length ? <ul>{list.map((m) => (
          <li key={m.id}><Link href={`/admin/messages/${m.id}`} className="grid gap-x-200 gap-y-25 border-t border-line p-200 transition-colors hover:bg-mist sm:grid-cols-[200px_1fr_auto] sm:px-300">
            <span className={`flex items-center gap-75 ${m.read ? 'body-5' : 'body-4'}`}>{!m.read && <span className="size-[8px] shrink-0 rounded-full bg-gold"><span className="sr-only">Unread</span></span>}<span className="truncate">{m.name}</span></span>
            <span className="body-6 min-w-0 truncate text-soft">{m.topic ? <b className="font-medium text-ink">{m.topic}: </b> : ''}{m.message}</span>
            <span className="caption-2 text-soft">{dateTime(m.createdAt)}</span>
          </Link></li>))}</ul>
        : <div className="border-t border-line p-600 text-center"><EnvelopeSimpleOpen size={40} aria-hidden className="mx-auto text-teal" /><h2 className="title-3 mt-100">{needle ? `Nothing matches “${q}”` : show ? 'No unread messages' : 'No messages yet'}</h2><p className="body-6 mt-50 text-soft">{needle ? 'Try a name, an organisation or part of the message.' : show ? 'New requests will show up here.' : 'Quote requests from the contact page appear here.'}</p></div>}
      </Panel>
    </>
  )
}
