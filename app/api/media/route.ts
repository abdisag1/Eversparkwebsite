import { randomUUID } from 'node:crypto'
import { currentUser } from '@/lib/auth'
import { StorageError, store } from '@/lib/store'

const MAX = 4 * 1024 * 1024
const fail = (error: string, status: number) => Response.json({ error }, { status })

/** Trust the file's own first bytes, not the name or type the browser sent. */
function kind(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return ['jpg', 'image/jpeg']
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ['png', 'image/png']
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return ['webp', 'image/webp']
}

export async function POST(req: Request) {
  if (!(await currentUser())) return fail('Your session has ended. Sign in again.', 401)
  const origin = req.headers.get('origin')
  if (!origin || new URL(origin).host !== (req.headers.get('x-forwarded-host') ?? req.headers.get('host'))) return fail('This request came from another website.', 403)
  if (Number(req.headers.get('content-length')) > MAX + 10000) return fail('The photo is over 4 MB.', 413)
  const file = (await req.formData()).get('file')
  if (!(file instanceof File)) return fail('No photo was received.', 400)
  if (file.size > MAX) return fail('The photo is over 4 MB.', 413)
  const bytes = Buffer.from(await file.arrayBuffer())
  const k = kind(bytes)
  if (!k) return fail('Use a JPG, PNG or WebP photo.', 415)
  const id = `${randomUUID()}.${k[0]}`
  const item = { id, url: `/media/${id}`, name: file.name.replace(/\.\w+$/, '').slice(0, 80) || 'Photo', createdAt: new Date().toISOString() }
  try { await store.putMedia(id, { type: k[1], bytes }); await store.put('media', item) } catch (e) {
    console.error(e)
    return fail(e instanceof StorageError ? e.message : 'The photo was not saved. Try again.', 500)
  }
  return Response.json(item)
}
