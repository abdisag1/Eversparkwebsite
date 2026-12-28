import { Fragment } from 'react'
import Link from 'next/link'

/** **bold** and [links](https://example.com). Anything else stays plain text. */
function inline(text: string) {
  return text.split(/(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\((?:https?:\/\/|mailto:|\/(?!\/))[^\s)]*\))/g).map((t, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{t}</Fragment>
    if (t.startsWith('**')) return <strong key={i} className="font-semibold text-ink">{t.slice(2, -2)}</strong>
    const [, label, href] = t.match(/^\[(.+)\]\((.+)\)$/)!
    return href.startsWith('/') ? <Link key={i} href={href} className="link text-ink">{label}</Link> : <a key={i} href={href} target="_blank" rel="noopener" className="link text-ink">{label}</a>
  })
}

/** Turns the simple text format used in the admin into headings, lists and paragraphs. */
export function Body({ text }: { text?: string }) {
  if (!text) return null
  const blocks = text.replace(/\r\n/g, '\n').replace(/^(## .+)\n(?!\n)/gm, '$1\n\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className="prose-es max-w-[680px] text-soft">
      {blocks.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i} className="text-ink">{b.slice(3)}</h2>
        const lines = b.split('\n')
        if (lines.every((l) => l.startsWith('* '))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
        return <p key={i} className="whitespace-pre-line">{inline(b)}</p>
      })}
    </div>
  )
}
