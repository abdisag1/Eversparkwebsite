import type { Metadata } from 'next'
import { ProjectCard } from '@/components/cards'
import { FinalCta, PageHead } from '@/components/sections'
import { published, settings } from '@/lib/content'

export const metadata: Metadata = { title: 'Projects', description: 'Water and energy systems installed by Ever Spark in hospitals, towns and rural communities in Ethiopia and Kenya.', alternates: { canonical: '/projects' } }

export default async function Projects() {
  const [s, projects] = await Promise.all([settings(), published('projects')])
  return (
    <>
      <PageHead title="Systems in use, and the people who use them" text="Hospitals, border towns and rural communities where our work keeps water safe." />
      <div className="wrap grid gap-x-300 gap-y-700 pb-900 lg:grid-cols-2">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
      <FinalCta s={s} title="Planning something similar?" />
    </>
  )
}
