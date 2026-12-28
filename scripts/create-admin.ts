// Creates an administrator, or sets a new password for an existing one.  npm run admin:create
import { randomUUID } from 'node:crypto'
import { createInterface } from 'node:readline'
import { hashPassword, MIN_PASSWORD } from '../lib/password.ts'
import { store } from '../lib/store.ts'

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY })
const lines = rl[Symbol.asyncIterator]()
let hide = false
const write = (rl as unknown as { _writeToOutput: (s: string) => void })
const original = write._writeToOutput?.bind(rl)
if (original) write._writeToOutput = (s) => { if (!hide) original(s) }
async function ask(label: string, secret = false) {
  process.stdout.write(label)
  hide = secret
  const { value } = await lines.next()
  if (secret) process.stdout.write('\n')
  hide = false
  return String(value ?? '')
}
const stop = (m: string): never => { console.error(m); process.exit(1) }

console.log(process.env.DATABASE_URL ? `Saving to the database at ${new URL(process.env.DATABASE_URL).hostname}` : 'DATABASE_URL is empty, so this account is only for this computer.')
const email = (process.env.ADMIN_EMAIL ?? (await ask('Email: '))).trim().toLowerCase()
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) stop('That is not an email address.')
const existing = (await store.list('users')).find((u) => u.email === email)
if (existing) console.log('This account exists. You are setting a new password for it.')
const name = existing ? String(existing.name) : (process.env.ADMIN_NAME ?? (await ask('Full name: '))).trim() || email
const password = process.env.ADMIN_PASSWORD ?? (await ask(`Password, ${MIN_PASSWORD} characters or more: `, true))
if (password.length < MIN_PASSWORD) stop(`The password needs ${MIN_PASSWORD} characters or more.`)
await store.put('users', { id: existing?.id ?? randomUUID(), createdAt: existing?.createdAt ?? new Date().toISOString(), name, email, passwordHash: await hashPassword(password) })
console.log(`Done. Sign in at /admin with ${email}.`)
process.exit(0)
