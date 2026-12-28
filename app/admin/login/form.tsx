'use client'
import { useActionState, useState } from 'react'
import { Eye, EyeSlash } from '@phosphor-icons/react'
import { createFirstUser, signIn } from '../actions'

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {})
  const [email, setEmail] = useState('')
  const [show, setShow] = useState(false)
  return (
    <form action={action} className="mt-300 flex flex-col gap-200">
      {state.error && <p role="alert" className="body-6 bg-earth-tint p-100 text-danger">{state.error}</p>}
      <div><label htmlFor="email" className="title-4 mb-50 block">Email</label><input id="email" name="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></div>
      <div><label htmlFor="password" className="title-4 mb-50 block">Password</label>
        <div className="relative"><input id="password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required className="field pr-600" />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 grid w-[40px] place-items-center rounded-lg text-soft hover:text-ink">{show ? <EyeSlash size={20} /> : <Eye size={20} />}</button></div></div>
      <button disabled={pending} className="btn btn-primary">{pending ? 'Signing in' : 'Sign in'}</button>
    </form>
  )
}

export function FirstUserForm() {
  const [state, action, pending] = useActionState(createFirstUser, {})
  const [v, setV] = useState({ name: '', email: '', password: '' })
  const [show, setShow] = useState(false)
  const field = (name: keyof typeof v, label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={name} className="title-4 mb-50 block">{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} value={v[name]} onChange={(e) => setV({ ...v, [name]: e.target.value })} aria-invalid={!!state.fields?.[name]} aria-describedby={`${name}-note`} className="field" />
      <p id={`${name}-note`} className={`body-6 mt-50 ${state.fields?.[name] ? 'text-danger' : 'text-soft'}`}>{state.fields?.[name] ?? (name === 'password' ? '12 characters or more.' : '')}</p>
    </div>
  )
  return (
    <form action={action} noValidate className="mt-300 flex flex-col gap-100">
      {state.error && <p role="alert" className="body-6 bg-earth-tint p-100 text-danger">{state.error}</p>}
      {field('name', 'Full name', 'text', 'name')}
      {field('email', 'Email', 'email', 'username')}
      {field('password', 'Password', show ? 'text' : 'password', 'new-password')}
      <label className="body-6 flex items-center gap-75"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password</label>
      <button disabled={pending} className="btn btn-primary mt-100">{pending ? 'Creating account' : 'Create account'}</button>
    </form>
  )
}
