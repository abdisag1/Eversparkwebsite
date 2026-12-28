'use server'
import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { after } from 'next/server'
import { canCreateFirstUser, clientKey, endSession, requireUser, startSession, type User } from '@/lib/auth'
import { collection, settingsGroups } from '@/lib/collections'
import { byOrder } from '@/lib/content'
import { checkPassword, hashPassword, MIN_PASSWORD } from '@/lib/password'
import { StorageError, store } from '@/lib/store'
import { parseForm } from '@/lib/validate'

export type Result = { ok?: boolean; id?: string; error?: string; fields?: Record<string, string> }

const failed = (e: unknown): Result => {
  console.error(e)
  return { error: e instanceof StorageError ? e.message : 'This was not saved because the database could not be reached. Try again in a moment.' }
}
// Every public page shares the menu and footer, so refresh the whole site after a change.
// A page being built at the moment of saving can still hold the old text, so refresh once more when those are finished.
const refresh = () => {
  revalidatePath('/', 'layout')
  after(async () => { await new Promise((r) => setTimeout(r, 2000)); revalidatePath('/', 'layout') })
}

const password = (form: FormData) => String(form.get('password') ?? '').slice(0, 200)
function readUser(form: FormData) {
  const user = {
    id: randomUUID(), name: String(form.get('name') ?? '').trim().slice(0, 100),
    email: String(form.get('email') ?? '').trim().toLowerCase().slice(0, 160), createdAt: new Date().toISOString(),
  }
  const fields: Record<string, string> = {}
  if (!user.name) fields.name = 'Enter a name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) fields.email = 'Enter an email address like name@example.com.'
  if (password(form).length < MIN_PASSWORD) fields.password = `Use ${MIN_PASSWORD} characters or more.`
  return { user, fields }
}

export async function signIn(_: Result, form: FormData): Promise<Result> {
  const email = String(form.get('email') ?? '').trim().toLowerCase()
  const password = String(form.get('password') ?? '')
  if (!email || !password) return { error: 'Enter your email and password.' }
  let user: User | undefined
  try {
    const [byIp, byEmail] = await Promise.all([store.hit(await clientKey('login'), 900e3), store.hit(`login-email:${email.slice(0, 160)}`, 900e3)])
    if (byIp > 10 || byEmail > 20) return { error: 'Too many attempts. Wait 15 minutes, then try again.' }
    user = ((await store.list('users')) as User[]).find((u) => u.email === email)
  } catch (e) { console.error(e); return { error: 'Sign in is not available because the database could not be reached.' } }
  // Always do the slow check, so response time does not reveal which emails exist.
  const valid = await checkPassword(password.slice(0, 200), user?.passwordHash ?? (await hashPassword('no such user')))
  if (!user || !valid) return { error: 'That email and password do not match.' }
  await startSession(user)
  redirect('/admin')
}
export async function createFirstUser(_: Result, form: FormData): Promise<Result> {
  if (!(await canCreateFirstUser())) return { error: 'An account already exists. Reload the page and sign in.' }
  const { user, fields } = readUser(form)
  if (Object.keys(fields).length) return { fields }
  const first = { ...user, passwordHash: await hashPassword(password(form)) }
  try { await store.put('users', first) } catch (e) { return failed(e) }
  await startSession(first)
  redirect('/admin')
}
export async function signOut() { await endSession(); redirect('/admin/login') }

export async function saveItem(name: string, id: string | null, form: FormData): Promise<Result> {
  await requireUser()
  const c = collection(name)
  if (!c) return { error: 'This section does not exist.' }
  const { data, errors } = parseForm(c.fields, form)
  try {
    const all = await store.list(name)
    const before = id ? all.find((x) => x.id === id) : undefined
    if (id && !before) return { error: 'This entry was deleted by someone else.' }
    if (data.slug && all.some((x) => x.slug === data.slug && x.id !== id)) errors.slug = 'Another entry already uses this web address.'
    if (Object.keys(errors).length) return { fields: errors, error: 'Some fields need your attention.' }
    const now = new Date().toISOString()
    const item = {
      ...data, id: id ?? randomUUID(), status: form.get('status') === 'published' ? 'published' : 'draft',
      order: before?.order ?? Math.max(0, ...all.map((x) => Number(x.order ?? 0))) + 1, createdAt: before?.createdAt ?? now, updatedAt: now,
    }
    await store.put(name, item)
    refresh()
    return { ok: true, id: item.id }
  } catch (e) { return failed(e) }
}
export async function deleteItem(name: string, id: string): Promise<Result> {
  await requireUser()
  if (!collection(name)) return { error: 'This section does not exist.' }
  try { await store.remove(name, id); refresh(); return { ok: true } } catch (e) { return failed(e) }
}
export async function moveItem(name: string, id: string, by: -1 | 1): Promise<Result> {
  await requireUser()
  if (!collection(name)?.ordered) return { error: 'This section cannot be reordered.' }
  try {
    const all = (await store.list(name)).sort(byOrder)
    const at = all.findIndex((x) => x.id === id), to = at + (by < 0 ? -1 : 1)
    if (at < 0 || to < 0 || to >= all.length) return { ok: true }
    ;[all[at], all[to]] = [all[to], all[at]]
    for (const [i, x] of all.entries()) if (x.order !== i + 1) await store.put(name, { ...x, order: i + 1 })
    refresh()
    return { ok: true }
  } catch (e) { return failed(e) }
}

export async function saveSettings(form: FormData): Promise<Result> {
  await requireUser()
  const { data, errors } = parseForm(settingsGroups.flatMap((g) => g.fields), form)
  if (Object.keys(errors).length) return { fields: errors, error: 'Some fields need your attention.' }
  try { await store.put('settings', { stats: [], hours: [], ...JSON.parse(JSON.stringify(data)), id: 'site' }); refresh(); return { ok: true } } catch (e) { return failed(e) }
}

export async function markMessage(id: string, read: boolean): Promise<Result> {
  await requireUser()
  try {
    const m = await store.get('messages', id)
    if (m && m.read !== read) { await store.put('messages', { ...m, read }); revalidatePath('/admin', 'layout') }
    return { ok: true }
  } catch (e) { return failed(e) }
}
export async function deleteMessage(id: string): Promise<Result> {
  await requireUser()
  try { await store.remove('messages', id); revalidatePath('/admin', 'layout'); return { ok: true } } catch (e) { return failed(e) }
}

export async function deleteMedia(id: string): Promise<Result> {
  await requireUser()
  try {
    const m = await store.get('media', id)
    if (!m) return { ok: true }
    if (m.builtIn) return { error: 'This photo is part of the website files and cannot be deleted here.' }
    for (const name of ['settings', 'products', 'services', 'projects', 'posts', 'partners', 'team']) {
      const user = (await store.list(name)).find((x) => JSON.stringify(x).includes(`"${m.url}"`))
      if (user) return { error: `This photo is used in ${name === 'settings' ? 'site settings' : `“${user.title}”`}. Replace it there first.` }
    }
    await store.remove('media', id); await store.removeMedia(id)
    revalidatePath('/admin', 'layout')
    return { ok: true }
  } catch (e) { return failed(e) }
}

export async function changePassword(form: FormData): Promise<Result> {
  const user = await requireUser()
  const next = String(form.get('next') ?? '')
  try {
    if ((await store.hit(`password:${user.id}`, 900e3)) > 10) return { error: 'Too many attempts. Wait 15 minutes, then try again.' }
    if (!(await checkPassword(String(form.get('current') ?? '').slice(0, 200), user.passwordHash))) return { fields: { current: 'This is not your current password.' } }
    if (next.length < MIN_PASSWORD) return { fields: { next: `Use ${MIN_PASSWORD} characters or more.` } }
    const updated = { ...user, passwordHash: await hashPassword(next.slice(0, 200)) }
    await store.put('users', updated)
    await startSession(updated)
    return { ok: true }
  } catch (e) { return failed(e) }
}
export async function addUser(form: FormData): Promise<Result> {
  await requireUser()
  const { user, fields } = readUser(form)
  try {
    if (!fields.email && (await store.list('users')).some((u) => u.email === user.email)) fields.email = 'This person already has an account.'
    if (Object.keys(fields).length) return { fields }
    await store.put('users', { ...user, passwordHash: await hashPassword(password(form)) })
    revalidatePath('/admin', 'layout')
    return { ok: true }
  } catch (e) { return failed(e) }
}
export async function removeUser(id: string): Promise<Result> {
  const me = await requireUser()
  if (me.id === id) return { error: 'You cannot remove your own account.' }
  try { await store.remove('users', id); revalidatePath('/admin', 'layout'); return { ok: true } } catch (e) { return failed(e) }
}
