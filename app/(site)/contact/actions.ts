'use server'
import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { clientKey } from '@/lib/auth'
import { store } from '@/lib/store'

export type ContactState = { ok?: boolean; error?: string; fields?: Record<string, string>; values?: Record<string, string> }
const limits: Record<string, number> = { name: 100, organisation: 140, email: 160, phone: 40, topic: 80, message: 4000 }

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const values = Object.fromEntries(Object.entries(limits).map(([k, max]) => [k, String(form.get(k) ?? '').trim().slice(0, max)]))
  // Hidden from people. Only automated senders fill it in.
  if (form.get('website')) return { ok: true }
  const fields: Record<string, string> = {}
  if (!values.name) fields.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fields.email = 'Enter an email address like name@example.com.'
  if (values.phone && !/^[+\d][\d\s()./-]{6,}$/.test(values.phone)) fields.phone = 'Enter a phone number with its country code, or leave this empty.'
  if (values.message.length < 10) fields.message = 'Tell us a little more about what you need.'
  if (Object.keys(fields).length) return { fields, values }
  try {
    if ((await store.hit(await clientKey('contact'), 3600e3)) > 6) return { error: 'You have sent several messages in the last hour. Please call us, or try again later.', values }
    await store.put('messages', { id: randomUUID(), ...values, read: false, createdAt: new Date().toISOString() })
  } catch (e) {
    console.error('Contact message was not saved:', e)
    return { error: 'Your message was not sent because of a problem on our side. Please call or email us instead.', values }
  }
  revalidatePath('/admin', 'layout')
  return { ok: true }
}
