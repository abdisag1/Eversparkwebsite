// Creates an administrator, or sets a new password for an existing one.
// This computer: npm run admin:create    Live website: npm run admin:live
import { randomUUID } from 'node:crypto'
import { createInterface } from 'node:readline'
import { hashPassword, MIN_PASSWORD } from '../lib/password.ts'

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

const live = process.argv.includes('--live')
if (live) {
  // Asked for here, so the address never has to be stored in a file.
  const given = (process.env.LIVE_DATABASE_URL ?? (await ask('Paste the database address from Supabase (it stays hidden), then press Enter: ', true))).trim().replace(/^["']|["']$/g, '')
  if (!given) stop('Nothing was pasted, so no account was made. Try again.')
  let url: URL | undefined
  try { url = new URL(given) } catch { stop('That address cannot be read. If the password has symbols, reset it to one with only letters and numbers.') }
  if (!/^postgres(ql)?:$/.test(url!.protocol)) stop('The address must start with postgresql://')
  if (/YOUR-PASSWORD/i.test(given)) stop('Replace [YOUR-PASSWORD] in the address with your database password first.')
  if (/^db\..*\.supabase\.co$/.test(url!.hostname)) stop('This is the direct address. Copy the Transaction pooler one, which ends in :6543/postgres.')
  process.env.DATABASE_URL = given
}
// Loaded after the address is known, because it connects to whichever database is set.
const { store } = await import('../lib/store.ts')
const place = process.env.DATABASE_URL ? `the database at ${new URL(process.env.DATABASE_URL).hostname}` : 'this computer only. For the live website, run npm run admin:live'
console.log(`Saving to ${place}`)
const users = await store.list('users').catch((e) => stop(`The database refused the connection: ${String(e.message).replace(/postgres(ql)?:\/\/\S+/g, 'address hidden')}`))

const email = (process.env.ADMIN_EMAIL ?? (await ask('Email: '))).trim().toLowerCase()
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) stop('That is not an email address.')
const existing = users.find((u) => u.email === email)
if (existing) console.log('This account exists. You are setting a new password for it.')
const name = existing ? String(existing.name) : (process.env.ADMIN_NAME ?? (await ask('Full name: '))).trim() || email
const password = process.env.ADMIN_PASSWORD ?? (await ask(`Password, ${MIN_PASSWORD} characters or more: `, true))
if (password.length < MIN_PASSWORD) stop(`The password needs ${MIN_PASSWORD} characters or more.`)
await store.put('users', { id: existing?.id ?? randomUUID(), createdAt: existing?.createdAt ?? new Date().toISOString(), name, email, passwordHash: await hashPassword(password) })
if (!(await store.list('users')).some((u) => u.email === email)) stop('The account could not be found after saving. Try again.')
console.log(`Done, and checked. The account ${email} is saved in ${place}.`)
process.exit(0)
