import { promises as fs } from 'node:fs'
import path from 'node:path'
import postgres from 'postgres'
import { seed } from '../content/seed.ts'

/** One saved record. Every collection is stored the same way, so new ones need no migration. */
export type Item = { id: string; [key: string]: unknown }
export type Media = { type: string; bytes: Buffer }

interface Store {
  list(collection: string): Promise<Item[]>
  get(collection: string, id: string): Promise<Item | null>
  put(collection: string, item: Item): Promise<void>
  remove(collection: string, id: string): Promise<void>
  /** Adds one to a counter that starts over after `windowMs`, and returns the new count. */
  hit(key: string, windowMs: number): Promise<number>
  putMedia(id: string, media: Media): Promise<void>
  getMedia(id: string): Promise<Media | null>
  removeMedia(id: string): Promise<void>
}

export class StorageError extends Error {}

/* Postgres, used whenever DATABASE_URL is set. */
function postgresStore(url: string): Store {
  // Supabase: passwords and content must travel encrypted, and its pooler takes one query at a time without prepared statements.
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(url).hostname)
  const sql = postgres(url, { ...(!local && { ssl: 'require' as const }), max: 5, max_pipeline: 1, idle_timeout: 20, connect_timeout: 15, prepare: false, onnotice: () => {} })
  let ready: Promise<void> | undefined
  const init = () =>
    (ready ??= (async () => {
      const seeded = (db: postgres.Sql | postgres.TransactionSql) => db`select 1 from site_content where collection = 'meta' and id = 'seeded'`
      try { if ((await seeded(sql)).length) return } catch (e) { if ((e as { code?: string }).code !== '42P01') throw e } // 42P01: no tables yet
      await sql.begin(async (tx) => {
        // Builds and servers start in parallel. The first one sets everything up while the others wait here.
        await tx`select pg_advisory_xact_lock(7203115)`
        await tx`create table if not exists site_content (
          collection text not null, id text not null, data jsonb not null,
          updated_at timestamptz not null default now(), primary key (collection, id))`
        await tx`create table if not exists site_media (id text primary key, type text not null, bytes bytea not null)`
        await tx`create table if not exists site_hits (key text primary key, count int not null, resets_at timestamptz not null)`
        // Supabase and similar hosts expose tables over a public API. Row level security with no policy closes that door.
        await tx`alter table site_content enable row level security`
        await tx`alter table site_media enable row level security`
        await tx`alter table site_hits enable row level security`
        if ((await seeded(tx)).length) return
        const rows = Object.entries(seed).flatMap(([collection, items]) =>
          items.map((data) => ({ collection, id: data.id, data: tx.json(data as never) })))
        rows.push({ collection: 'meta', id: 'seeded', data: tx.json({ id: 'seeded' }) })
        for (const r of rows) await tx`insert into site_content ${tx(r, 'collection', 'id', 'data')} on conflict do nothing`
      })
    })().catch((e) => { ready = undefined; throw e }))

  return {
    async list(c) { await init(); return (await sql`select data from site_content where collection = ${c}`).map((r) => r.data as Item) },
    async get(c, id) { await init(); const [r] = await sql`select data from site_content where collection = ${c} and id = ${id}`; return (r?.data as Item) ?? null },
    async put(c, item) {
      await init()
      await sql`insert into site_content (collection, id, data) values (${c}, ${item.id}, ${sql.json(item as never)})
        on conflict (collection, id) do update set data = excluded.data, updated_at = now()`
    },
    async remove(c, id) { await init(); await sql`delete from site_content where collection = ${c} and id = ${id}` },
    async hit(key, ms) {
      await init()
      const [r] = await sql`insert into site_hits as h (key, count, resets_at) values (${key}, 1, now() + ${ms} * interval '1 millisecond')
        on conflict (key) do update set
          count = case when h.resets_at < now() then 1 else h.count + 1 end,
          resets_at = case when h.resets_at < now() then excluded.resets_at else h.resets_at end
        returning count`
      return r.count as number
    },
    async putMedia(id, m) { await init(); await sql`insert into site_media (id, type, bytes) values (${id}, ${m.type}, ${m.bytes})` },
    async getMedia(id) { await init(); const [r] = await sql`select type, bytes from site_media where id = ${id}`; return r ? { type: r.type, bytes: r.bytes } : null },
    async removeMedia(id) { await init(); await sql`delete from site_media where id = ${id}` },
  }
}

/* Windows refuses to replace or open a file for a moment while something else is using it, so try again for about two seconds. */
async function patiently<T>(fn: () => Promise<T>): Promise<T> {
  for (let i = 0; ; i++) {
    try { return await fn() } catch (e) {
      if (i >= 40 || !['EPERM', 'EACCES', 'EBUSY'].includes((e as NodeJS.ErrnoException).code ?? '')) throw e
      await new Promise((r) => setTimeout(r, 10 + Math.random() * 80))
    }
  }
}

/* A JSON file in .data, for working on your own computer. */
function fileStore(dir: string): Store {
  type Db = Record<string, Record<string, Item>>
  const file = path.join(dir, 'db.json')
  const mediaFile = (id: string) => path.join(dir, 'media', path.basename(id))
  let queue: Promise<unknown> = Promise.resolve()
  const hits = new Map<string, { count: number; resets: number }>()

  // Reads and the file swap take turns, because Windows cannot replace a file that is open.
  let swap: Promise<unknown> | null = null
  const reading = new Set<Promise<unknown>>()
  const load = async () => {
    while (swap) await swap
    const job = patiently(() => fs.readFile(file, 'utf8'))
    const done = job.catch(() => {}).finally(() => reading.delete(done))
    reading.add(done)
    return job
  }
  const replace = () => {
    const job = Promise.all(reading).then(() => patiently(() => fs.rename(file + '.tmp', file)))
    swap = job.catch(() => {}).finally(() => { swap = null })
    return job
  }

  const read = async (): Promise<Db> => {
    try { return JSON.parse(await load()) } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
      return Object.fromEntries(Object.entries(seed).map(([c, items]) => [c, Object.fromEntries(items.map((i) => [i.id, i]))]))
    }
  }
  const change = (fn: (db: Db) => void) => {
    const run = queue.then(async () => {
      const db = await read()
      fn(db)
      try {
        await fs.mkdir(dir, { recursive: true })
        await fs.writeFile(file + '.tmp', JSON.stringify(db, null, 2))
        await replace()
      } catch { throw new StorageError('This server cannot save files. Set DATABASE_URL to a Postgres database.') }
    })
    queue = run.catch(() => {})
    return run
  }
  return {
    async list(c) { return Object.values((await read())[c] ?? {}) },
    async get(c, id) { const all = (await read())[c]; return all && Object.hasOwn(all, id) ? all[id] : null },
    put: (c, item) => change((db) => { (db[c] ??= {})[item.id] = item }),
    remove: (c, id) => change((db) => { if (db[c]) delete db[c][id] }),
    async hit(key, ms) {
      const now = Date.now(); const h = hits.get(key)
      const next = !h || h.resets < now ? { count: 1, resets: now + ms } : { ...h, count: h.count + 1 }
      hits.set(key, next); return next.count
    },
    async putMedia(id, m) {
      try { await fs.mkdir(path.join(dir, 'media'), { recursive: true }); await fs.writeFile(mediaFile(id), m.bytes); await fs.writeFile(mediaFile(id) + '.type', m.type) }
      catch { throw new StorageError('This server cannot save files. Set DATABASE_URL to a Postgres database.') }
    },
    async getMedia(id) {
      try { return { bytes: await fs.readFile(mediaFile(id)), type: await fs.readFile(mediaFile(id) + '.type', 'utf8') } } catch { return null }
    },
    async removeMedia(id) { await fs.rm(mediaFile(id), { force: true }); await fs.rm(mediaFile(id) + '.type', { force: true }) },
  }
}

// Kept on globalThis so hot reloading does not open new database connections.
const g = globalThis as unknown as { __store?: Store }
export const store: Store = (g.__store ??= process.env.DATABASE_URL
  ? postgresStore(process.env.DATABASE_URL)
  : fileStore(path.join(/* turbopackIgnore: true */ process.cwd(), '.data')))
