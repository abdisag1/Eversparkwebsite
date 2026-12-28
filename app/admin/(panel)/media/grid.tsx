'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Trash } from '@phosphor-icons/react'
import { deleteMedia } from '@/app/admin/actions'
import { ConfirmButton } from '@/components/admin/confirm'
import { UploadButton, useUpload, type MediaItem } from '@/components/admin/library'
import { useToast } from '@/components/admin/toast'
import { Head, Panel } from '@/components/admin/ui'

export function MediaGrid({ media }: { media: MediaItem[] }) {
  const router = useRouter(), toast = useToast()
  const { busy, error, upload } = useUpload((m) => { toast(`Uploaded ${m.name}`); router.refresh() })
  return (
    <>
      <Head title="Photos" text="JPG, PNG or WebP. Large photos are made smaller before they are sent."><UploadButton upload={upload} busy={busy} multiple /></Head>
      {error && <p role="alert" className="body-6 mb-200 rounded-lg bg-earth-tint p-100 text-danger">{error}</p>}
      <Panel className="p-200"><ul className="grid grid-cols-2 gap-200 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {media.map((m) => (
          <li key={m.id}>
            <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-mist"><Image src={m.url} alt={m.name} fill sizes="240px" className="object-contain" /></div>
            <div className="mt-50 flex min-h-[36px] items-center justify-between gap-50"><span className="caption-2 truncate">{m.name}</span>
              {!m.builtIn && <ConfirmButton label={`Delete ${m.name}`} title="Delete this photo?" text="It cannot be brought back. Photos in use are protected." done="Photo deleted" action={() => deleteMedia(m.id)} onDone={() => router.refresh()} className="grid size-[36px] shrink-0 place-items-center rounded-lg text-soft hover:bg-mist hover:text-danger"><Trash size={18} /></ConfirmButton>}</div>
          </li>
        ))}
      </ul></Panel>
    </>
  )
}
