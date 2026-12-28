'use client'
import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, ImageSquare, Plus, Trash, X } from '@phosphor-icons/react'
import type { Field } from '@/lib/collections'
import { Library, type MediaItem } from './library'

type Props = { field: Field; value: unknown; error?: string; media: MediaItem[]; onAdd: (m: MediaItem) => void; onChange: () => void; prefix?: string }

export function FieldInput({ field: f, value, error, media, onAdd, onChange, prefix }: Props) {
  const id = `f-${f.name}`
  const described = [f.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  const common = { id, name: f.name, 'aria-invalid': !!error, 'aria-describedby': described, className: 'field' }
  const text = value == null ? '' : String(value)

  if (f.type === 'toggle') return (
    <label className="flex items-center gap-100"><input type="checkbox" name={f.name} defaultChecked={!!value} className="size-[20px] accent-leaf" /><span className="title-4">{f.label}</span></label>
  )
  const group = ['pairs', 'image', 'gallery', 'checks'].includes(f.type)
  const label = <>{f.label}{!f.required && f.type !== 'slug' && <span className="body-6 text-soft"> (optional)</span>}</>
  return (
    <div role={group ? 'group' : undefined} aria-labelledby={group ? `${id}-label` : undefined}>
      {group ? <p id={`${id}-label`} className="title-4 mb-50">{label}</p> : <label htmlFor={id} className="title-4 mb-50 block">{label}</label>}
      {f.type === 'textarea' ? <textarea {...common} rows={3} defaultValue={text} />
        : f.type === 'body' ? <textarea {...common} rows={12} defaultValue={text} />
        : f.type === 'list' ? <textarea {...common} rows={Math.max(3, ((value as string[]) ?? []).length + 1)} defaultValue={((value as string[]) ?? []).join('\n')} />
        : f.type === 'select' ? <select {...common} defaultValue={text}>{!text && <option value="">Choose one</option>}{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
        : f.type === 'checks' ? <div className="flex flex-col gap-75">{f.options!.map((o) => <label key={o} className="flex items-center gap-100"><input type="checkbox" name={f.name} value={o} defaultChecked={((value as string[]) ?? []).includes(o)} className="size-[20px] accent-leaf" /><span className="body-3">{o}</span></label>)}</div>
        : f.type === 'pairs' ? <Pairs name={f.name} value={(value as [string, string][]) ?? []} onChange={onChange} />
        : f.type === 'image' ? <ImageField name={f.name} value={text} media={media} onAdd={onAdd} onChange={onChange} required={f.required} />
        : f.type === 'gallery' ? <Gallery max={f.max} name={f.name} value={(value as string[]) ?? []} media={media} onAdd={onAdd} onChange={onChange} />
        : f.type === 'slug' ? <div className="flex items-stretch"><span className="body-6 flex items-center rounded-l-lg border border-r-0 border-line bg-mist px-100 text-soft">{prefix}/</span><input {...common} defaultValue={text} spellCheck={false} className="field rounded-l-none" /></div>
        : <input {...common} type={({ number: 'number', date: 'date', url: 'url', email: 'email' } as Record<string, string>)[f.type] ?? 'text'} min={f.type === 'number' ? 0 : undefined} step={f.type === 'number' ? 'any' : undefined} defaultValue={text} />}
      {f.help && <p id={`${id}-help`} className="caption-2 mt-50 text-soft">{f.help}</p>}
      {error && <p id={`${id}-error`} data-error className="body-6 mt-50 text-danger">{error}</p>}
    </div>
  )
}

const mini = 'grid size-[36px] shrink-0 place-items-center rounded-lg text-soft transition-colors hover:bg-mist hover:text-ink disabled:opacity-40'

function Pairs({ name, value, onChange }: { name: string; value: [string, string][]; onChange: () => void }) {
  const [rows, setRows] = useState(() => value.map(([a, b], i) => ({ key: i, a, b })))
  const set = (next: typeof rows) => { setRows(next); onChange() }
  return (
    <div className="flex flex-col gap-75">
      <input type="hidden" name={name} value={JSON.stringify(rows.map((r) => [r.a, r.b]))} />
      {rows.map((r, i) => (
        <div key={r.key} className="flex items-center gap-75">
          <div className="flex min-w-0 flex-1 flex-col gap-50 sm:flex-row sm:gap-75">
          <input aria-label={`Row ${i + 1}, left`} value={r.a} onChange={(e) => set(rows.map((x) => (x === r ? { ...x, a: e.target.value } : x)))} className="field min-w-0 sm:flex-2" />
          <input aria-label={`Row ${i + 1}, right`} value={r.b} onChange={(e) => set(rows.map((x) => (x === r ? { ...x, b: e.target.value } : x)))} className="field min-w-0 sm:flex-3" />
          </div>
          <button type="button" aria-label={`Remove row ${i + 1}`} onClick={() => set(rows.filter((x) => x !== r))} className={mini}><Trash size={18} /></button>
        </div>
      ))}
      <button type="button" onClick={() => set([...rows, { key: Date.now(), a: '', b: '' }])} className="btn btn-sm btn-quiet self-start"><Plus size={16} aria-hidden />Add a row</button>
    </div>
  )
}

function ImageField({ name, value, media, onAdd, onChange, required }: { name: string; value: string; media: MediaItem[]; onAdd: (m: MediaItem) => void; onChange: () => void; required?: boolean }) {
  const [url, setUrl] = useState(value)
  const [open, setOpen] = useState(false)
  const set = (v: string) => { setUrl(v); setOpen(false); onChange() }
  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <div className="relative aspect-[4/3] w-full max-w-[320px] overflow-hidden rounded-lg border border-line bg-mist">
        {url ? <Image src={url} alt="Chosen photo" fill sizes="320px" className="object-contain" /> : <span className="absolute inset-0 grid place-items-center text-soft"><ImageSquare size={40} aria-hidden /></span>}
      </div>
      <div className="mt-75 flex gap-75">
        <button type="button" onClick={() => setOpen(true)} className="btn btn-sm btn-quiet">{url ? 'Change photo' : 'Choose a photo'}</button>
        {url && !required && <button type="button" onClick={() => set('')} className="btn btn-sm btn-quiet">Remove</button>}
      </div>
      {open && <Library media={media} onAdd={onAdd} onPick={set} onClose={() => setOpen(false)} />}
    </div>
  )
}

function Gallery({ max, name, value, media, onAdd, onChange }: { max?: number; name: string; value: string[]; media: MediaItem[]; onAdd: (m: MediaItem) => void; onChange: () => void }) {
  const [urls, setUrls] = useState(value)
  const [open, setOpen] = useState(false)
  const set = (next: string[]) => { setUrls(next); onChange() }
  const swap = (i: number, j: number) => { const n = [...urls]; [n[i], n[j]] = [n[j], n[i]]; set(n) }
  const chip = 'grid size-[28px] place-items-center rounded-md bg-white text-ink hover:bg-leaf-tint disabled:opacity-40'
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      {urls.length > 0 && <ul className="mb-75 grid grid-cols-2 gap-75 sm:grid-cols-4">
        {urls.map((u, i) => (
          <li key={u} className="relative aspect-square overflow-hidden rounded-lg border border-line bg-mist">
            <Image src={u} alt={`Photo ${i + 1}`} fill sizes="180px" className="object-cover" />
            <div className="absolute inset-x-50 bottom-50 flex gap-50">
              <button type="button" disabled={!i} aria-label={`Move photo ${i + 1} earlier`} onClick={() => swap(i, i - 1)} className={chip}><ArrowLeft size={14} /></button>
              <button type="button" disabled={i === urls.length - 1} aria-label={`Move photo ${i + 1} later`} onClick={() => swap(i, i + 1)} className={chip}><ArrowRight size={14} /></button>
              <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => set(urls.filter((x) => x !== u))} className={`${chip} ml-auto`}><X size={14} /></button>
            </div>
          </li>
        ))}
      </ul>}
      <div className="flex items-center gap-100">
        {(!max || urls.length < max) && <button type="button" onClick={() => setOpen(true)} className="btn btn-sm btn-quiet"><Plus size={16} aria-hidden />Add a photo</button>}
        {max && <span className="body-6 text-soft">{urls.length} of {max} photos</span>}
      </div>
      {open && <Library media={media} onAdd={onAdd} onPick={(u) => { if (!urls.includes(u)) set([...urls, u]); setOpen(false) }} onClose={() => setOpen(false)} />}
    </div>
  )
}
