import type { MetadataRoute } from 'next'
import { published, siteUrl } from '@/lib/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, products, projects, posts] = await Promise.all([published('services'), published('products'), published('projects'), published('posts')])
  const items = (base: string, list: { slug: string; updatedAt?: unknown }[]) => list.map((x) => ({ url: `${siteUrl}${base}/${x.slug}`, lastModified: x.updatedAt as string }))
  return [
    ...['', '/energy', '/water', '/services', '/products', '/projects', '/about', '/contact', ...(posts.length ? ['/blog'] : [])].map((p) => ({ url: siteUrl + p })),
    ...items('/services', services), ...items('/products', products), ...items('/projects', projects), ...items('/blog', posts),
  ]
}
