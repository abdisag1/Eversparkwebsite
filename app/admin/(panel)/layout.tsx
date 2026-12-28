import { Shell } from '@/components/admin/shell'
import { Toasts } from '@/components/admin/toast'
import { requireUser } from '@/lib/auth'
import { store } from '@/lib/store'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()
  const unread = (await store.list('messages')).filter((m) => !m.read).length
  return <Toasts><Shell unread={unread} user={user.name}>{children}</Shell></Toasts>
}
