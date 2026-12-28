import Link from 'next/link'
import { ArrowRight, EnvelopeSimpleOpen, Plus, Warning } from '@phosphor-icons/react/dist/ssr'
import { Head, Panel } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import { collections } from '@/lib/collections'
import type { Message } from '@/lib/content'
import { dateTime } from '@/lib/format'
import { store } from '@/lib/store'

export const metadata = { title: 'Overview' }
export default async function Overview() {
  const user = await requireUser()
  const [messages, ...lists] = await Promise.all([store.list('messages') as Promise<Message[]>, ...collections.map((c) => store.list(c.name))])
  messages.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const unread = messages.filter((m) => !m.read).length
  const drafts = lists.flatMap((l, i) => l.filter((x) => x.status !== 'published').map((x) => ({ x, c: collections[i] })))
  return (
    <>
      <Head title={`Hello, ${user.name.split(' ')[0]}`} text={unread ? `You have ${unread} unread ${unread === 1 ? 'message' : 'messages'}.` : 'You have read every message.'}>
        <Link href="/admin/posts/new" className="btn btn-sm btn-quiet"><Plus size={16} aria-hidden />Write an article</Link>
        <Link href="/admin/projects/new" className="btn btn-sm btn-primary"><Plus size={16} aria-hidden />Add a project</Link>
      </Head>
      {process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL && (
        <p role="alert" className="body-6 mb-300 flex gap-100 rounded-2xl border border-line bg-gold-tint p-200"><Warning size={20} aria-hidden className="shrink-0" />No database is connected. Content is kept in files on this server and may be lost when it restarts. Set DATABASE_URL to fix this.</p>
      )}
      <div className="grid items-start gap-300 xl:grid-cols-[1fr_360px]">
        <Panel>
          <div className="flex items-center justify-between p-200 sm:px-300"><h2 className="heading-6">Latest messages</h2>{messages.length > 0 && <Link href="/admin/messages" className="body-5 link">See all {messages.length}</Link>}</div>
          {messages.length ? (
            <ul>{messages.slice(0, 6).map((m) => (
              <li key={m.id}><Link href={`/admin/messages/${m.id}`} className="grid gap-x-200 gap-y-25 border-t border-line p-200 transition-colors hover:bg-mist sm:grid-cols-[1fr_auto] sm:px-300">
                <span className={`flex items-center gap-75 ${m.read ? 'body-5' : 'body-4'}`}>{!m.read && <span className="size-[8px] shrink-0 rounded-full bg-gold"><span className="sr-only">Unread</span></span>}{m.name}{m.organisation && <span className="body-6 truncate text-soft">{m.organisation}</span>}</span>
                <span className="caption-2 text-soft">{dateTime(m.createdAt)}</span>
                <span className="body-6 truncate text-soft sm:col-span-2">{m.topic ? `${m.topic}: ` : ''}{m.message}</span>
              </Link></li>
            ))}</ul>
          ) : (
            <div className="border-t border-line p-400 text-center"><EnvelopeSimpleOpen size={40} aria-hidden className="mx-auto text-teal" /><h3 className="title-3 mt-100">No messages yet</h3><p className="body-6 mx-auto mt-50 max-w-[360px] text-soft">Quote requests from the contact page appear here as soon as someone sends one.</p></div>
          )}
        </Panel>
        <div className="flex flex-col gap-300">
          <Panel>
            <h2 className="heading-6 p-200">Drafts</h2>
            {drafts.length ? <ul>{drafts.slice(0, 6).map(({ x, c }) => <li key={x.id}><Link href={`/admin/${c.name}/${x.id}`} className="flex items-center justify-between gap-100 border-t border-line px-200 py-100 transition-colors hover:bg-mist"><span className="min-w-0"><span className="body-5 block truncate">{String(x.title)}</span><span className="caption-2 text-soft">{c.label}</span></span><ArrowRight aria-hidden className="shrink-0" /></Link></li>)}</ul>
              : <p className="body-6 border-t border-line p-200 text-soft">Everything you have written is published.</p>}
          </Panel>
          <Panel>
            <h2 className="heading-6 p-200">Published</h2>
            <dl>{collections.map((c, i) => <div key={c.name} className="flex justify-between border-t border-line px-200 py-75"><dt className="body-6"><Link href={`/admin/${c.name}`} className="link">{c.label}</Link></dt><dd className="body-5 tabular-nums">{lists[i].filter((x) => x.status === 'published').length}</dd></div>)}</dl>
          </Panel>
        </div>
      </div>
    </>
  )
}
