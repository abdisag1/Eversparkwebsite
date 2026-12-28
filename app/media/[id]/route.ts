import { store } from '@/lib/store'

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const media = /^[a-f0-9-]{36}\.(jpg|png|webp)$/.test(id) ? await store.getMedia(id) : null
  if (!media) return new Response('Not found', { status: 404 })
  return new Response(new Uint8Array(media.bytes), { headers: { 'Content-Type': media.type, 'Cache-Control': 'public, max-age=31536000, s-maxage=86400, immutable' } })
}
