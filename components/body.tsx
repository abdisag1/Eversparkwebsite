/** Turns the simple text format used in the admin into headings, lists and paragraphs. */
export function Body({ text }: { text?: string }) {
  if (!text) return null
  const blocks = text.replace(/\r\n/g, '\n').replace(/^(## .+)\n(?!\n)/gm, '$1\n\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className="prose-es max-w-[680px] text-soft">
      {blocks.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i} className="text-ink">{b.slice(3)}</h2>
        const lines = b.split('\n')
        if (lines.every((l) => l.startsWith('* '))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
        return <p key={i} className="whitespace-pre-line">{b}</p>
      })}
    </div>
  )
}
