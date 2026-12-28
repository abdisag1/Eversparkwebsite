'use client'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { UploadSimple, X } from '@phosphor-icons/react'

export type MediaItem = { id: string; url: string; name: string; builtIn?: boolean }

/** Phone photos are often larger than the server accepts, so shrink them in the browser first. */
async function shrink(file: File): Promise<File> {
  if (file.size < 1.5e6 && file.type !== 'image/heic') return file
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' })
    const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height))
    const c = document.createElement('canvas')
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
    const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/webp', 0.85))
    return blob ? new File([blob], file.name, { type: blob.type }) : file
  } catch { return file }
}

export function useUpload(onDone: (m: MediaItem) => void) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const upload = useCallback(async (files: Iterable<File>) => {
    setBusy(true); setError('')
    for (const file of files) {
      const body = new FormData()
      body.set('file', await shrink(file))
      try {
        const r = await fetch('/api/media', { method: 'POST', body })
        const data = await r.json().catch(() => ({ error: 'The upload failed. Try again.' }))
        if (r.ok) onDone(data); else setError(`${file.name}: ${data.error}`)
      } catch { setError(`${file.name}: the upload failed. Check your connection.`) }
    }
    setBusy(false)
  }, [onDone])
  return { busy, error, upload }
}

export function UploadButton({ upload, busy, multiple }: { upload: (f: File[]) => void; busy: boolean; multiple?: boolean }) {
  return (
    <label className={`btn btn-sm btn-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal ${busy ? 'opacity-55' : 'cursor-pointer'}`}>
      <UploadSimple size={18} aria-hidden />{busy ? 'Uploading' : multiple ? 'Upload photos' : 'Upload a photo'}
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} disabled={busy} className="sr-only" onChange={(e) => { upload([...(e.target.files ?? [])]); e.target.value = '' }} />
    </label>
  )
}

/** Photo picker. Opens as soon as it is rendered. */
export function Library({ media, onPick, onAdd, onClose }: { media: MediaItem[]; onPick: (url: string) => void; onAdd: (m: MediaItem) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const { busy, error, upload } = useUpload((m) => { onAdd(m); onPick(m.url) })
  useEffect(() => { dialog.current?.showModal() }, [])
  const shown = media.filter((m) => m.name.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <dialog ref={dialog} aria-label="Choose a photo" onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()} className="m-auto h-[min(720px,calc(100dvh-32px))] w-[min(880px,calc(100vw-32px))] overflow-hidden rounded-2xl bg-paper p-0 text-ink backdrop:bg-ink/50">
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-100 border-b border-line p-200">
          <h2 className="heading-6 mr-auto">Choose a photo</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid size-[40px] place-items-center rounded-lg hover:bg-mist sm:order-3"><X size={20} /></button>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} aria-label="Search photos" placeholder="Search by name" className="field min-w-0 flex-1 sm:max-w-[240px]" />
          <UploadButton upload={upload} busy={busy} />
        </div>
        {error && <p role="alert" className="body-6 bg-earth-tint px-200 py-100 text-danger">{error}</p>}
        <ul className="grid flex-1 auto-rows-max grid-cols-2 gap-100 overflow-y-auto p-200 sm:grid-cols-4">
          {shown.map((m) => <li key={m.id}><button type="button" onClick={() => onPick(m.url)} className="group block w-full text-left"><span className="relative block aspect-square overflow-hidden rounded-lg border border-line bg-white"><Image src={m.url} alt="" fill sizes="200px" className="object-contain transition-transform duration-500 group-hover:scale-105" /></span><span className="caption-2 mt-50 block truncate">{m.name}</span></button></li>)}
          {!shown.length && <li className="body-6 col-span-full p-400 text-center text-soft">{q ? `No photo is called “${q}”.` : 'No photos yet. Upload the first one.'}</li>}
        </ul>
      </div>
    </dialog>
  )
}
