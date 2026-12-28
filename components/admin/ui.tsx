export function Head({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-200 pb-300">
      <div><h1 className="heading-4">{title}</h1>{text && <p className="body-6 mt-50 max-w-[560px] text-soft">{text}</p>}</div>
      {children && <div className="flex flex-wrap gap-75">{children}</div>}
    </div>
  )
}
export const Panel = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <section className={`rounded-2xl border border-line bg-white ${className}`}>{children}</section>
export const Status = ({ value }: { value: unknown }) => value === 'published'
  ? <span className="caption-3 rounded-full bg-leaf-tint px-75 py-25 text-leaf">Published</span>
  : <span className="caption-3 rounded-full bg-gold-tint px-75 py-25 text-earth">Draft</span>
