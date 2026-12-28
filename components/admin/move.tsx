'use client'
import { useTransition } from 'react'
import { ArrowDown, ArrowUp } from '@phosphor-icons/react'
import { moveItem } from '@/app/admin/actions'
import { useToast } from './toast'

export function MoveButtons({ collection, id, title, first, last }: { collection: string; id: string; title: string; first: boolean; last: boolean }) {
  const [busy, start] = useTransition()
  const toast = useToast()
  const move = (by: -1 | 1) => start(async () => { const r = await moveItem(collection, id, by).catch(() => ({ error: 'No connection. The order was not changed.' })); if (r.error) toast(r.error, true) })
  const cls = 'grid size-[36px] place-items-center rounded-lg text-soft transition-colors hover:bg-white hover:text-ink disabled:opacity-35'
  return (
    <div className="relative z-10 flex flex-col sm:flex-row">
      <button disabled={first || busy} onClick={() => move(-1)} aria-label={`Move ${title} up`} className={cls}><ArrowUp size={18} /></button>
      <button disabled={last || busy} onClick={() => move(1)} aria-label={`Move ${title} down`} className={cls}><ArrowDown size={18} /></button>
    </div>
  )
}
