'use client'
import { useActionState, useEffect, useRef, useState } from 'react'
import { CheckCircle, WarningCircle } from '@phosphor-icons/react'
import { sendMessage, type ContactState } from './actions'

export function ContactForm({ products, services }: { products: { slug: string; title: string }[]; services: string[] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {})
  const [start, setStart] = useState({ topic: '', message: '' })
  const status = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)

  // The system finder and product pages pass their choice in the address.
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const product = products.find((p) => p.slug === q.get('system'))
    const litres = Number(q.get('litres')), people = Number(q.get('people'))
    const topic = services.find((x) => x === q.get('topic'))
    if (topic) setStart({ topic, message: q.get('for') === 'monitoring' ? 'Type of plant or site: \nMachines or systems to monitor: \nProblems you have now: \nLocation: ' : '' })
    else if (product || litres > 0) setStart({ topic: product?.title ?? '', message: litres > 0 ? `We need ${people > 0 ? `water for about ${people.toLocaleString('en-US')} people, or ` : 'about '}${litres.toLocaleString('en-US')} litres a day.\nLocation: \nWater source: ` : '' })
  }, [products, services])
  useEffect(() => {
    if (state.fields) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    else if (state.ok || state.error) status.current?.focus()
  }, [state])

  if (state.ok) return (
    <div ref={status} tabIndex={-1} role="status" className="bg-leaf-tint p-400 outline-none">
      <CheckCircle size={40} aria-hidden className="text-leaf" />
      <h2 className="heading-5 mt-200">Your message is with our team</h2>
      <p className="mt-75 text-soft">We will reply to the email address you gave us. If it is urgent, please call.</p>
    </div>
  )
  const v = state.values ?? {}
  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={name} className="title-4 mb-50 block">{label}</label>
      <input id={name} name={name} defaultValue={v[name]} aria-invalid={!!state.fields?.[name]} aria-describedby={state.fields?.[name] && `${name}-error`} className="field" {...props} />
      {state.fields?.[name] && <p id={`${name}-error`} className="body-6 mt-50 text-danger">{state.fields[name]}</p>}
    </div>
  )
  return (
    <form ref={form} action={action} noValidate key={start.topic + start.message + JSON.stringify(v)} className="flex flex-col gap-200">
      {state.error && <div ref={status} tabIndex={-1} role="alert" className="flex gap-100 bg-earth-tint p-200 text-danger outline-none"><WarningCircle size={24} aria-hidden className="shrink-0" />{state.error}</div>}
      <div className="grid gap-200 sm:grid-cols-2">
        {text('name', 'Full name', { autoComplete: 'name', required: true })}
        {text('organisation', 'Organisation (optional)', { autoComplete: 'organization' })}
        {text('email', 'Email', { type: 'email', autoComplete: 'email', required: true })}
        {text('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel' })}
      </div>
      <div>
        <label htmlFor="topic" className="title-4 mb-50 block">What do you need?</label>
        <select id="topic" name="topic" defaultValue={v.topic ?? start.topic} className="field">
          <option value="">I am not sure yet</option>
          <optgroup label="Services">{services.map((x) => <option key={x}>{x}</option>)}</optgroup>
          <optgroup label="Products">{products.map((p) => <option key={p.slug}>{p.title}</option>)}</optgroup>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="title-4 mb-50 block">Tell us about the site</label>
        <textarea id="message" name="message" rows={6} required defaultValue={v.message ?? start.message} placeholder="Location, number of people, water source and power supply" aria-invalid={!!state.fields?.message} aria-describedby={state.fields?.message && 'message-error'} className="field" />
        {state.fields?.message && <p id="message-error" className="body-6 mt-50 text-danger">{state.fields.message}</p>}
      </div>
      <div className="absolute left-[-9999px]" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex flex-wrap items-center gap-200">
        <button disabled={pending} className="btn btn-primary">{pending ? 'Sending' : 'Request a quote'}</button>
        <p className="body-6 text-soft">We only use your details to reply. See our <a href="/privacy" className="link">privacy policy</a>.</p>
      </div>
    </form>
  )
}
