import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/manrope'
import './globals.css'
import { settings, siteUrl } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const s = await settings()
  return {
    metadataBase: new URL(siteUrl),
    title: { default: s.seoTitle, template: '%s | Ever Spark Technologies' },
    description: s.seoDescription,
    openGraph: { type: 'website', siteName: 'Ever Spark Technologies', locale: 'en' },
    twitter: { card: 'summary_large_image' },
  }
}
export const viewport: Viewport = { themeColor: '#fffefc' }

// Development only: keeps errors thrown by browser extensions out of the error window. The site's own errors still show.
const ignoreExtensions = `['error','unhandledrejection'].forEach(function(t){addEventListener(t,function(e){var r=e.reason||e.error;if(/^\\w+-extension:/.test(e.filename||'')||/\\b(chrome|moz|safari-web)-extension:\\/\\//.test(String(r&&r.stack||'')))e.stopImmediatePropagation()},true)})`

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === 'development' && <script dangerouslySetInnerHTML={{ __html: ignoreExtensions }} />}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){window.revealsReady||document.documentElement.classList.remove('js')},3000)" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
