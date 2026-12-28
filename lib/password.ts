import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto'

const N = 2 ** 15, r = 8, p = 3
const scrypt = (password: string, salt: Buffer) =>
  new Promise<Buffer>((ok, fail) => scryptCb(password.normalize('NFKC'), salt, 32, { N, r, p, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? fail(e) : ok(k))))

export const MIN_PASSWORD = 12

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  return `${salt.toString('base64url')}.${(await scrypt(password, salt)).toString('base64url')}`
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split('.').map((s) => Buffer.from(s, 'base64url'))
  return timingSafeEqual(await scrypt(password, salt), key)
}
