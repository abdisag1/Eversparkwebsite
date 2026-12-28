import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Reveals } from '@/components/reveals'
import { tel } from '@/components/sections'
import { published, settings } from '@/lib/content'

/** Pages refresh as soon as something is saved in the admin. This is a safety net, in seconds. */
export const revalidate = 600

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, posts, services] = await Promise.all([settings(), published('posts'), published('services')])
  const links: [string, string][] = [['Products', '/products'], ['Water', '/water'], ['Solar', '/energy'], ['Monitoring', '/services/monitoring'], ['Projects', '/projects'], ['About', '/about']]
  if (posts.length) links.push(['News', '/news'])
  return (
    <>
      <a href="#main" className="btn btn-primary fixed top-100 left-100 z-[60] -translate-y-[80px] focus:translate-y-0">Skip to content</a>
      <Nav links={links} />
      <Reveals />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <footer className="bg-ink text-white">
        <div className="wrap on-leaf grid gap-500 py-700 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/brand/logo-horizontal-light.png" alt="Ever Spark Technologies" width={200} height={38} className="h-auto w-[200px]" />
            <p className="body-6 mt-300 max-w-[280px] text-line">Sustainable water and solar products for Ethiopia and beyond.</p>
          </div>
          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="title-4 text-gold">Services</h2>
            <ul className="body-6 mt-100 flex flex-col gap-50">{services.map((x) => <li key={x.id}><Link href={`/services/${x.slug}`} className="inline-block py-50 text-line transition-colors hover:text-white">{x.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="title-4 text-gold">Company</h2>
            <ul className="body-6 mt-100 flex flex-col gap-50">{[...links.filter(([l]) => l !== 'Water' && l !== 'Solar' && l !== 'Monitoring'), ['Services', '/services'], ['Contact', '/contact']].map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-50 text-line transition-colors hover:text-white">{l}</Link></li>)}</ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="title-4 text-gold">Contact</h2>
            <address className="body-6 mt-100 flex flex-col gap-50 text-line not-italic">
              {s.phones.map((p) => <a key={p} href={tel(p)} className="py-50 transition-colors hover:text-white">{p}</a>)}
              <a href={`mailto:${s.email}`} className="py-50 transition-colors hover:text-white">{s.email}</a>
              <p className="py-50 whitespace-pre-line">{s.address}</p>
              {s.linkedin && <a href={s.linkedin} target="_blank" rel="noopener" className="py-50 transition-colors hover:text-white">LinkedIn</a>}
            </address>
          </div>
        </div>
        <div className="wrap on-leaf caption-2 flex flex-wrap justify-between gap-200 pb-400 text-line">
          <p>© {new Date().getFullYear()} Ever Spark Technologies PLC</p>
          <p className="flex gap-300"><Link href="/privacy" className="hover:text-white">Privacy policy</Link><Link href="/terms" className="hover:text-white">Terms of use</Link></p>
        </div>
      </footer>
    </>
  )
}
