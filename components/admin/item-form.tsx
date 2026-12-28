'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { deleteItem, saveItem } from '@/app/admin/actions'
import type { Collection } from '@/lib/collections'
import { ConfirmButton } from './confirm'
import { FieldInput } from './fields'
import type { MediaItem } from './library'
import { useToast } from './toast'
import { Panel, Status } from './ui'
import { useSave } from './use-save'

const side = ['image', 'toggle', 'select', 'slug', 'date', 'number']

export function ItemForm({ c, item, media: initial }: { c: Collection; item: Record<string, unknown> | null; media: MediaItem[] }) {
  const router = useRouter(), toast = useToast()
  const [media, setMedia] = useState(initial)
  const id = item ? String(item.id) : null
  const live = item?.status === 'published'
  const { errors, dirty, busy, touch, props } = useSave((f) => saveItem(c.name, id, f), (r) => {
    toast(id ? 'Changes saved' : `New ${c.singular} saved`)
    if (id) router.refresh(); else router.replace(`/admin/${c.name}/${r.id}`)
  })
  const show = (inSide: boolean) => c.fields.filter((f) => side.includes(f.type) === inSide).map((f) =>
    <FieldInput key={f.name} field={f} value={item?.[f.name]} error={errors[f.name]} media={media} onAdd={(m) => setMedia((l) => [m, ...l])} onChange={touch} prefix={c.publicPath} />)
  return (
    <form {...props} className="grid items-start gap-300 pb-900 xl:grid-cols-[1fr_360px]">
      <Panel className="flex flex-col gap-300 p-200 sm:p-300">{show(false)}</Panel>
      <div className="flex flex-col gap-300">
        {c.fields.some((f) => side.includes(f.type)) && <Panel className="flex flex-col gap-300 p-200 sm:p-300">{show(true)}</Panel>}
        {id && <Panel className="p-200 sm:p-300">
          <h2 className="title-4">Delete this {c.singular}</h2><p className="body-6 mt-50 mb-100 text-soft">To hide it for now, save it as a draft instead.</p>
          <ConfirmButton title={`Delete “${item!.title}”?`} text="It will disappear from the website and cannot be brought back." done={`Deleted “${item!.title}”`} action={() => deleteItem(c.name, id)} onDone={() => router.push(`/admin/${c.name}`)}>Delete</ConfirmButton>
        </Panel>}
      </div>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper px-200 py-100 sm:px-400 lg:left-[256px]">
        <div className="flex flex-wrap items-center justify-end gap-75">
          <div className="body-6 mr-auto flex items-center gap-75 text-soft">{item && <Status value={item.status} />}<span className="hidden sm:inline">{dirty ? 'You have unsaved changes' : item ? 'Everything is saved' : ''}</span></div>
          <button name="status" value="draft" disabled={busy} className="btn btn-sm btn-quiet">{live ? 'Unpublish' : 'Save draft'}</button>
          <button name="status" value="published" disabled={busy} className="btn btn-sm btn-primary">{busy ? 'Saving' : live ? 'Save changes' : 'Publish'}</button>
        </div>
      </div>
    </form>
  )
}
