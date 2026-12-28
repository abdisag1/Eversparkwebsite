'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { deleteMessage, markMessage } from '@/app/admin/actions'
import { ConfirmButton } from '@/components/admin/confirm'
import { useToast } from '@/components/admin/toast'

export function MessageTools({ id, read, name }: { id: string; read: boolean; name: string }) {
  const router = useRouter(), toast = useToast(), opened = useRef(false)
  // Opening a message marks it as read, once.
  useEffect(() => { if (!opened.current) { opened.current = true; if (!read) markMessage(id, true) } }, [id, read])
  return (
    <>
      <button className="btn btn-sm btn-quiet" onClick={async () => { const r = await markMessage(id, false); if (r.error) toast(r.error, true); else { toast('Marked as unread'); router.push('/admin/messages') } }}>Mark as unread</button>
      <ConfirmButton title="Delete this message?" text={`The message from ${name} will be removed for good.`} done="Message deleted" action={() => deleteMessage(id)} onDone={() => router.push('/admin/messages')}>Delete</ConfirmButton>
    </>
  )
}
