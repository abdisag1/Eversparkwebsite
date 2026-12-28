import 'server-only'
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { cache } from 'react'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { store } from './store'

export type User = { id: string; email: string; name: string; passwordHash: string; createdAt: string }

const COOKIE = 'es_admin'
const DAYS = 7
// Without a configured secret, development signs with a value that changes on every restart.
const g = globalThis as unknown as { __devSecret?: string }

function secret() {
  const s = process.env.SESSION_SECRET
  if (s && s.length >= 32) return s
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET must be set to 32 characters or more.')
  return (g.__devSecret ??= randomBytes(32).toString('hex'))
}
const sign = (value: string) => createHmac('sha256', secret()).update(value).digest('base64url')
// Part of the token, so changing a password signs out every other session.
const stamp = (u: User) => createHash('sha256').update(u.passwordHash).digest('base64url').slice(0, 12)

export async function startSession(user: User) {
  const body = [user.id, stamp(user), Date.now() + DAYS * 864e5].join('~')
  ;(await cookies()).set(COOKIE, `${body}~${sign(body)}`, {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' && !(await isLocal()), path: '/', maxAge: DAYS * 86400,
  })
}
async function isLocal() {
  const host = (await headers()).get('host') ?? ''
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)
}
/**
 * True only while developing on this computer and before any account exists.
 * On a live site the first account is made with npm run admin:create, so a visitor can never claim the admin.
 */
export async function canCreateFirstUser() {
  return process.env.NODE_ENV === 'development' && (await isLocal()) && (await store.list('users')).length === 0
}
export async function endSession() { (await cookies()).delete({ name: COOKIE, path: '/' }) }

export const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value
  if (!token) return null
  const cut = token.lastIndexOf('~')
  const body = token.slice(0, cut)
  const given = Buffer.from(token.slice(cut + 1)), expected = Buffer.from(sign(body))
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null
  const [id, mark, expires] = body.split('~')
  if (Number(expires) < Date.now()) return null
  const user = (await store.get('users', id)) as User | null
  return user && stamp(user) === mark ? user : null
})

/** Call at the top of every admin page, action and route. A layout check alone is not enough. */
export async function requireUser() {
  const user = await currentUser()
  if (!user) redirect('/admin/login')
  return user
}

export async function clientKey(prefix: string) {
  const h = await headers()
  const ip = h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local'
  return `${prefix}:${createHmac('sha256', secret()).update(ip).digest('base64url').slice(0, 16)}`
}
