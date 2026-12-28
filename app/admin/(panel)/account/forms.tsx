'use client'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'
import { addUser, changePassword, removeUser } from '@/app/admin/actions'
import { ConfirmButton } from '@/components/admin/confirm'
import { useToast } from '@/components/admin/toast'
import { Panel } from '@/components/admin/ui'
import { useSave } from '@/components/admin/use-save'

type U = { id: string; name: string; email: string; since: string; me: boolean }
function Input({ name, label, error, help, ...p }: { name: string; label: string; error?: string; help?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div><label htmlFor={`a-${name}`} className="title-4 mb-50 block">{label}</label><input id={`a-${name}`} name={name} aria-invalid={!!error} aria-describedby={`a-${name}-note`} className="field" {...p} /><p id={`a-${name}-note`} data-error={error ? '' : undefined} className={error ? 'body-6 mt-50 text-danger' : 'caption-2 mt-50 text-soft'}>{error ?? help}</p></div>
}
export function AccountForms({ users }: { users: U[] }) {
  const toast = useToast(), router = useRouter()
  const add = useRef(() => {}), pass = useRef(() => {})
  const a = useSave(addUser, () => { toast('Account added'); add.current(); router.refresh() })
  const p = useSave(changePassword, () => { toast('Password changed. Other devices are signed out.'); pass.current() })
  add.current = () => a.props.ref.current?.reset(); pass.current = () => p.props.ref.current?.reset()
  return (
    <div className="grid items-start gap-300 xl:grid-cols-2">
      <Panel className="xl:col-span-2"><ul>{users.map((u) => (
        <li key={u.id} className="flex flex-wrap items-center gap-x-200 gap-y-50 border-t border-line p-200 first:border-t-0 sm:px-300">
          <div className="min-w-0 flex-1"><p className="body-4">{u.name}{u.me && <span className="body-6 text-soft"> (you)</span>}</p><p className="body-6 truncate text-soft">{u.email}, added {u.since}</p></div>
          {!u.me && <ConfirmButton title={`Remove ${u.name}?`} text="They will be signed out and will lose access at once." confirm="Remove" done={`Removed ${u.name}`} action={() => removeUser(u.id)} onDone={() => router.refresh()}>Remove</ConfirmButton>}
        </li>))}</ul></Panel>
      <Panel className="p-200 sm:p-300"><form {...a.props} className="flex flex-col gap-200"><h2 className="heading-6">Add an administrator</h2>
        <Input name="name" label="Full name" error={a.errors.name} autoComplete="off" /><Input name="email" label="Email" type="email" error={a.errors.email} autoComplete="off" />
        <Input name="password" label="First password" type="password" error={a.errors.password} help="12 characters or more. Ask them to change it after signing in." autoComplete="new-password" />
        <button disabled={a.busy} className="btn btn-sm btn-primary self-start">Add account</button></form></Panel>
      <Panel className="p-200 sm:p-300"><form {...p.props} className="flex flex-col gap-200"><h2 className="heading-6">Change your password</h2>
        <Input name="current" label="Current password" type="password" error={p.errors.current} autoComplete="current-password" /><Input name="next" label="New password" type="password" error={p.errors.next} help="12 characters or more." autoComplete="new-password" />
        <button disabled={p.busy} className="btn btn-sm btn-primary self-start">Change password</button></form></Panel>
    </div>
  )
}
