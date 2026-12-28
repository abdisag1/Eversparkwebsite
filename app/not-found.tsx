import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }
export default function NotFound() {
  return (
    <main className="on-leaf relative flex min-h-dvh flex-col justify-between overflow-hidden bg-leaf text-white">
      <Image src="/brand/loops.svg" alt="" width={900} height={900} unoptimized className="pointer-events-none absolute right-[-200px] bottom-[-200px] w-[900px] max-w-none" />
      <div className="wrap relative pt-400"><Link href="/"><Image src="/brand/logo-horizontal-light.png" alt="Ever Spark Technologies, home" width={200} height={38} className="h-auto w-[200px]" /></Link></div>
      <div className="wrap relative pb-900">
        <h1 className="heading-1 max-w-[680px]">This page has run dry</h1>
        <p className="mt-200 max-w-[480px] text-leaf-tint">The address may have changed or been typed wrongly. The home page is still flowing.</p>
        <div className="mt-300 flex flex-wrap gap-100"><Link href="/" className="btn btn-gold">Go to the home page</Link><Link href="/contact" className="btn btn-onleaf">Contact us</Link></div>
      </div>
    </main>
  )
}
