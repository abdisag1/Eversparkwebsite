'use client'
import { useState } from 'react'
import type { PostSummary } from '@/lib/format'
import { PostCard } from './post-card'

const STEP = 9

/** Every article, newest first, with a choice of topics once there is more than one. */
export function PostList({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useState(''), [count, setCount] = useState(STEP + 1)
  const topics = [...new Set(posts.map((p) => p.topic).filter(Boolean))] as string[]
  const list = topic ? posts.filter((p) => p.topic === topic) : posts
  const choose = (t: string) => { setTopic(t); setCount(STEP + 1) }
  return (
    <>
      {topics.length > 1 && (
        <div role="group" aria-label="Topic" className="mb-500 flex flex-wrap gap-75">
          {['', ...topics].map((t) => <button key={t} type="button" aria-pressed={topic === t} onClick={() => choose(t)} className="btn btn-sm btn-quiet aria-pressed:border-leaf aria-pressed:bg-leaf-tint aria-pressed:text-leaf">{t || 'All topics'}</button>)}
        </div>
      )}
      <div aria-live="polite" className="grid gap-x-300 gap-y-600 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, count).map((p, i) => <PostCard key={p.id} p={p} large={i === 0} />)}
      </div>
      {list.length > count && <button type="button" onClick={() => setCount(count + STEP)} className="btn btn-quiet mt-600">Show more articles</button>}
    </>
  )
}
