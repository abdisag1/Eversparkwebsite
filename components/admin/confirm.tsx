'use client'
import { useRef, useTransition } from 'react'
import type { Result } from '@/app/admin/actions'
import { useToast } from './toast'

/** A button that asks before doing something that cannot be undone. */
export function ConfirmButton({ children, title, text, confirm = 'Delete', done, action, onDone, className = 'btn btn-sm btn-danger', label }: {
  children: React.ReactNode; title: string; text: string; confirm?: string; done: string; action: () => Promise<Result>; onDone?: () => void; className?: string; label?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const toast = useToast()
  const [busy, start] = useTransition()
  return (
    <>
      <button type="button" aria-label={label} onClick={() => dialog.current?.showModal()} className={className}>{children}</button>
      <dialog ref={dialog} onClick={(e) => e.target === dialog.current && dialog.current.close()} className="m-auto w-[min(440px,calc(100vw-32px))] rounded-2xl bg-paper p-0 text-ink backdrop:bg-ink/50">
        <div className="p-300">
          <h2 className="heading-6">{title}</h2><p className="mt-75 text-soft">{text}</p>
          <div className="mt-300 flex justify-end gap-75">
            <button type="button" autoFocus onClick={() => dialog.current?.close()} className="btn btn-sm btn-quiet">Keep it</button>
            <button type="button" disabled={busy} className="btn btn-sm bg-danger text-white hover:opacity-90" onClick={() => start(async () => {
              const r = await action().catch(() => ({ error: 'No connection. Nothing was changed.' }) as Result)
              dialog.current?.close()
              if (r.error) toast(r.error, true); else { toast(done); onDone?.() }
            })}>{busy ? 'Working' : confirm}</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
