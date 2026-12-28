'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { saveSettings } from '@/app/admin/actions'
import { FieldInput } from '@/components/admin/fields'
import type { MediaItem } from '@/components/admin/library'
import { useToast } from '@/components/admin/toast'
import { Panel } from '@/components/admin/ui'
import { useSave } from '@/components/admin/use-save'
import { settingsGroups } from '@/lib/collections'

export function SettingsForm({ value, media: initial }: { value: Record<string, unknown>; media: MediaItem[] }) {
  const toast = useToast(), router = useRouter()
  const [media, setMedia] = useState(initial)
  const { errors, dirty, busy, touch, props } = useSave(saveSettings, () => { toast('Settings saved'); router.refresh() })
  return (
    <form {...props} className="flex max-w-[880px] flex-col gap-300 pb-900">
      {settingsGroups.map((g) => (
        <Panel key={g.title} className="flex flex-col gap-300 p-200 sm:p-300">
          <h2 className="heading-6">{g.title}</h2>
          {g.fields.map((f) => <FieldInput key={f.name} field={f} value={value[f.name]} error={errors[f.name]} media={media} onAdd={(m) => setMedia((l) => [m, ...l])} onChange={touch} />)}
        </Panel>
      ))}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-end gap-200 border-t border-line bg-paper px-200 py-100 sm:px-400 lg:left-[256px]">
        <span className="body-6 mr-auto text-soft">{dirty ? 'You have unsaved changes' : 'Everything is saved'}</span>
        <button disabled={busy} className="btn btn-sm btn-primary">{busy ? 'Saving' : 'Save changes'}</button>
      </div>
    </form>
  )
}
