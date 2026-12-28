import type { Metadata } from 'next'
import Link from 'next/link'
import { PostList } from '@/components/posts'
import { Photo } from '@/components/photo'
import { FinalCta, PageHead } from '@/components/sections'
import { published, settings } from '@/lib/content'
import { postCard } from '@/lib/format'

export async function generateMetadata(): Promise<Metadata> {
  // An empty list has nothing for search engines yet.
  return { title: 'Blog', description: 'Practical advice on clean water and solar power, and updates from our projects.', alternates: { canonical: '/blog' }, ...(!(await published('posts')).length && { robots: { index: false } }) }
}

export default async function Blog() {
  const [s, posts] = await Promise.all([settings(), published('posts')])
  return (
    <>
      <PageHead title="Stories and advice from the field" text="Practical advice on clean water and solar power, and updates from our projects." />
      <div className="wrap pb-900">
        {posts.length ? <PostList posts={posts.map(postCard)} /> : (
          <div className="grid items-center gap-400 bg-mist lg:grid-cols-2">
            <div className="p-400 sm:p-600"><h2 className="heading-4">Our first articles are on the way</h2><p className="mt-100 max-w-[480px] text-soft">Until then, our project stories show what we have been working on.</p><div className="mt-300"><Link href="/projects" className="btn btn-primary">See our projects</Link></div></div>
            <div className="relative aspect-[4/3]"><Photo src="/images/gojam-carry.jpg" alt="Community members help carry a Clara system to its site" sizes="(min-width: 1024px) 600px, 100vw" /></div>
          </div>
        )}
      </div>
      <FinalCta s={s} />
    </>
  )
}
