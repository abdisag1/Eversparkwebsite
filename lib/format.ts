export const longDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Addis_Ababa' })
export const dateTime = (d: string) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Addis_Ababa' })
export const slugify = (s: string) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)

/** Opens the quote form with monitoring chosen and a short list of what to tell us. */
export const monitorLink = (title: string) => `/contact?for=monitoring&topic=${encodeURIComponent(title)}`

export type PostSummary = { id: string; slug: string; title: string; summary: string; date: string; topic?: string; image?: string }
/** Only what a list needs, so the full text of every article is not sent to the browser. */
export const postCard = ({ id, slug, title, summary, date, topic, image }: PostSummary): PostSummary => ({ id, slug, title, summary, date, topic, image })
export const readMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200))
