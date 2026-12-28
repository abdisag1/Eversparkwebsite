import { Plus } from '@phosphor-icons/react/dist/ssr'
import type { Faq } from '@/lib/content'
import { JsonLd } from './sections'

export function Questions({ items, title = 'Questions we are often asked' }: { items: Faq[]; title?: string }) {
  if (!items.length) return null
  return (
    <section className="wrap grid gap-400 py-800 lg:grid-cols-12 lg:py-900">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.title, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }} />
      <h2 className="heading-3 lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8">
        {items.map((f) => (
          <details key={f.id} name="faq" className="border-t border-line last:border-b">
            <summary className="heading-6 flex items-center justify-between gap-200 py-200 transition-colors hover:text-leaf">{f.title}<Plus aria-hidden className="plus shrink-0 text-teal" /></summary>
            <p className="max-w-[680px] pb-300 text-soft">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
