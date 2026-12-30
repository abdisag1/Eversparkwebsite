import 'server-only'
import { cache } from 'react'
import { store, type Item } from './store'

type Base = Item & { status: 'published' | 'draft'; order: number; title: string; image?: string }
export type Product = Base & { slug: string; category: string; maker?: string; summary: string; body?: string; bestFor?: string; sizes?: [string, string][]; doses?: [string, string][]; needs?: string[]; gallery?: string[]; features?: string[]; specs?: [string, string][] }
export type Service = Base & { slug: string; area: 'Energy' | 'Water' | 'Support'; icon: string; summary: string; body?: string; points?: string[] }
export type Project = Base & { slug: string; client?: string; location: string; year?: string; metric?: string; summary: string; body?: string; results?: string[]; gallery?: string[]; featured?: boolean }
export type Post = Base & { slug: string; date: string; topic?: string; author?: string; summary: string; body: string; gallery?: string[] }
export type Partner = Base & { kind: string; url?: string }
export type Member = Base & { role: string; bio?: string }
export type Faq = Base & { answer: string; page: string }
export type Region = Base & { sites: number; note?: string }
export type Message = Item & { name: string; email: string; phone: string; organisation: string; topic: string; message: string; read: boolean; createdAt: string }
export type Settings = Item & {
  heroTitle: string; heroText: string; heroImage: string; heroImages: string[]; heroEnergyImage: string; aboutImage: string; tagline: string; stats: [string, string][]
  phones: string[]; email: string; address: string; hours: string[]; linkedin?: string; seoTitle: string; seoDescription: string
}
type Types = { products: Product; services: Service; projects: Project; posts: Post; partners: Partner; team: Member; faqs: Faq; regions: Region }

export const byOrder = (a: Item, b: Item) => Number(a.order ?? 0) - Number(b.order ?? 0)

export const published = cache(async <K extends keyof Types>(name: K): Promise<Types[K][]> => {
  const items = ((await store.list(name)) as Types[K][]).filter((i) => i.status === 'published')
  return name === 'posts' ? items.sort((a, b) => String((b as Post).date).localeCompare(String((a as Post).date))) : items.sort(byOrder)
})
export const bySlug = async <K extends 'products' | 'services' | 'projects' | 'posts'>(name: K, slug: string) =>
  (await published(name)).find((i) => i.slug === slug) as Types[K] | undefined

export const ABOUT_IMAGE = '/images/health-team.jpg'
export const settings = cache(async () => {
  const s = (await store.get('settings', 'site')) as Settings
  return { ...s, aboutImage: s.aboutImage || ABOUT_IMAGE, heroImages: s.heroImages?.length ? s.heroImages : [s.heroImage] }
})

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.eversparktech.com').replace(/\/$/, '')
