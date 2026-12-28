'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { ArrowSquareOut, ChatsCircle, EnvelopeSimple, GearSix, Handshake, House, Images, List, MapPin, Newspaper, Package, Question, SignOut, UserCircle, UsersThree, Wrench, Buildings, X, type Icon } from '@phosphor-icons/react'
import { signOut } from '@/app/admin/actions'

const groups: { title?: string; items: [string, string, Icon][] }[] = [
  { items: [['Overview', '/admin', House], ['Messages', '/admin/messages', EnvelopeSimple]] },
  { title: 'Website content', items: [['Products', '/admin/products', Package], ['Services', '/admin/services', Wrench], ['Projects', '/admin/projects', Buildings], ['Coverage', '/admin/regions', MapPin], ['News', '/admin/posts', Newspaper], ['Partners', '/admin/partners', Handshake], ['Team', '/admin/team', UsersThree], ['Questions', '/admin/faqs', Question], ['Photos', '/admin/media', Images]] },
  { title: 'Setup', items: [['Site settings', '/admin/settings', GearSix], ['Accounts', '/admin/account', UserCircle]] },
]

function Menu({ unread, user }: { unread: number; user: string }) {
  const path = usePathname()
  const on = (href: string) => (href === '/admin' ? path === href : path === href || path.startsWith(href + '/'))
  return (
    <div className="flex min-h-full flex-col p-200">
      <Link href="/admin" className="block px-75 py-75"><Image src="/brand/logo-horizontal.png" alt="Ever Spark admin overview" width={160} height={30} loading="eager" className="h-auto w-[160px]" /></Link>
      <nav aria-label="Admin" className="mt-200 flex flex-col gap-200">
        {groups.map((g, i) => (
          <div key={i}>
            {g.title && <h2 className="caption-3 px-100 pb-50 text-soft">{g.title}</h2>}
            <ul className="flex flex-col gap-25">
              {g.items.map(([label, href, I]) => (
                <li key={href}><Link href={href} aria-current={on(href) ? 'page' : undefined} className="title-4 flex items-center gap-100 rounded-lg px-100 py-75 text-soft transition-colors hover:bg-mist hover:text-ink aria-[current]:bg-leaf aria-[current]:text-white">
                  <I size={20} aria-hidden />{label}
                  {href === '/admin/messages' && unread > 0 && <span className="caption-3 ml-auto min-w-[24px] rounded-full bg-gold px-75 py-25 text-center text-ink">{unread}<span className="sr-only"> unread</span></span>}
                </Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mt-auto pt-300">
        <a href="/" target="_blank" className="title-4 flex items-center gap-100 rounded-lg px-100 py-75 text-soft transition-colors hover:bg-mist hover:text-ink"><ArrowSquareOut size={20} aria-hidden />Open the website</a>
        <form action={signOut}><button className="title-4 flex w-full items-center gap-100 rounded-lg px-100 py-75 text-soft transition-colors hover:bg-mist hover:text-ink"><SignOut size={20} aria-hidden />Sign out <span className="caption-2 ml-auto max-w-[96px] truncate">{user}</span></button></form>
      </div>
    </div>
  )
}

export function Shell({ children, unread, user }: { children: React.ReactNode; unread: number; user: string }) {
  const drawer = useRef<HTMLDialogElement>(null)
  const path = usePathname()
  useEffect(() => { drawer.current?.close(); document.documentElement.scrollTop = 0 }, [path])
  return (
    <div className="lg:grid lg:grid-cols-[256px_1fr]">
      <a href="#main" className="btn btn-primary fixed top-100 left-100 z-[60] -translate-y-[80px] focus:translate-y-0">Skip to content</a>
      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r border-line bg-paper lg:block"><Menu unread={unread} user={user} /></aside>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper px-200 py-100 lg:hidden">
        <Link href="/admin"><Image src="/brand/logo-horizontal.png" alt="Ever Spark admin overview" width={150} height={28} loading="eager" className="h-auto w-[150px]" /></Link>
        <div className="flex gap-50">
          {unread > 0 && <Link href="/admin/messages" aria-label={`${unread} unread messages`} className="relative grid size-[40px] place-items-center rounded-lg hover:bg-mist"><ChatsCircle size={22} /><span className="absolute top-[6px] right-[6px] size-[10px] rounded-full border-2 border-paper bg-gold" /></Link>}
          <button onClick={() => drawer.current?.showModal()} aria-label="Open menu" className="grid size-[40px] place-items-center rounded-lg hover:bg-mist"><List size={24} /></button>
        </div>
      </header>
      <dialog ref={drawer} aria-label="Menu" onClick={(e) => e.target === drawer.current && drawer.current.close()} className="m-0 ml-auto h-dvh max-h-none w-[min(320px,88vw)] overflow-y-auto bg-paper text-ink backdrop:bg-ink/50 lg:hidden">
        <button onClick={() => drawer.current?.close()} aria-label="Close menu" className="absolute top-200 right-200 grid size-[40px] place-items-center rounded-lg hover:bg-mist"><X size={22} /></button>
        <Menu unread={unread} user={user} />
      </dialog>
      <main id="main" tabIndex={-1} className="min-h-dvh min-w-0 bg-mist px-200 py-300 outline-none sm:px-400 lg:py-400">{children}</main>
    </div>
  )
}
