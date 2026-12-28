import { Head } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import { longDate } from '@/lib/format'
import { store } from '@/lib/store'
import { AccountForms } from './forms'

export const metadata = { title: 'Accounts' }
export default async function Account() {
  const me = await requireUser()
  // Only what the page shows is sent to the browser. Password data stays on the server.
  const users = (await store.list('users')).map((u) => ({ id: u.id, name: String(u.name), email: String(u.email), since: longDate(String(u.createdAt)), me: u.id === me.id }))
  return <><Head title="Accounts" text="People who can sign in here. Everyone listed can change all content." /><AccountForms users={users} /></>
}
