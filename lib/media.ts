import 'server-only'
import { store } from './store'
import type { MediaItem } from '@/components/admin/library'

/** Uploaded photos first, newest at the top, then the ones that ship with the site. */
export const mediaList = async () =>
  (await store.list('media')).sort((a, b) => Number(!!a.builtIn) - Number(!!b.builtIn) || String(b.createdAt).localeCompare(String(a.createdAt)))
    .map(({ id, url, name, builtIn }) => ({ id, url, name, builtIn: !!builtIn }) as MediaItem)
