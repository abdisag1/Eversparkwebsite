'use client'
import { useEffect, useRef, useState, useTransition } from 'react'
import type { Result } from '@/app/admin/actions'
import { useToast } from './toast'

/** Submits a form without clearing it, shows errors in place and warns before unsaved work is lost. */
export function useSave(save: (form: FormData) => Promise<Result>, onOk: (r: Result) => void) {
  const form = useRef<HTMLFormElement>(null)
  const toast = useToast()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [dirty, setDirty] = useState(false)
  const [busy, start] = useTransition()
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (a && !a.target && !confirm('Leave without saving? Your changes will be lost.')) { e.preventDefault(); e.stopPropagation() }
    }
    addEventListener('beforeunload', warn); document.addEventListener('click', click, true)
    return () => { removeEventListener('beforeunload', warn); document.removeEventListener('click', click, true) }
  }, [dirty])
  useEffect(() => { if (Object.keys(errors).length) form.current?.querySelector('[data-error]')?.scrollIntoView({ block: 'center' }) }, [errors])
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter)
    start(async () => {
      const r = await save(data).catch(() => ({ error: 'No connection. Your changes are still on this page, so try again.' }) as Result)
      setErrors(r.fields ?? {})
      if (r.ok) { setDirty(false); onOk(r) } else if (r.error) toast(r.error, true)
    })
  }
  return { errors, dirty, busy, touch: () => setDirty(true), props: { ref: form, onSubmit, onChange: () => setDirty(true), noValidate: true } }
}
