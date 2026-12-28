import type { Field } from './collections'
import { slugify } from './format'

const isImage = (v: string) => /^\/(images|media)\/[\w./-]+$/.test(v) && !v.includes('..')
const json = (raw: string): unknown => { try { return JSON.parse(raw) } catch { return null } }

/** Reads and checks a submitted form against its field list. The browser is never trusted to have done this. */
export function parseForm(fields: Field[], form: FormData) {
  const data: Record<string, unknown> = {}, errors: Record<string, string> = {}
  for (const f of fields) {
    const raw = String(form.get(f.name) ?? '').trim().replace(/\r\n/g, '\n')
    let value: unknown = raw || undefined
    if (f.type === 'toggle') value = raw === 'on'
    else if (f.type === 'number') {
      value = raw === '' ? undefined : Number(raw)
      if (value !== undefined && (!Number.isFinite(value) || (value as number) < 0)) errors[f.name] = 'Enter a number, zero or higher.'
    } else if (f.type === 'list') { const l = raw.split('\n').map((x) => x.trim()).filter(Boolean); value = l.length ? l : undefined }
    else if (f.type === 'checks') { const l = form.getAll(f.name).map(String).filter((x) => f.options!.includes(x)); value = l.length ? l : undefined }
    else if (f.type === 'pairs') {
      const p = json(raw)
      const rows = Array.isArray(p) ? p.filter((r) => Array.isArray(r) && r.length === 2).map((r: unknown[]) => r.map((x) => String(x).trim())).filter(([a, b]: string[]) => a || b) : []
      if (rows.some(([a, b]: string[]) => !a || !b)) errors[f.name] = 'Fill in both sides of every row, or remove the row.'
      if (f.numeric && rows.some(([, b]: string[]) => !/^[\d,. ]*\d$/.test(b))) errors[f.name] ??= 'Use numbers only on the right side.'
      value = rows.length ? rows : undefined
    } else if (f.type === 'gallery') {
      const g = json(raw); const list = Array.isArray(g) ? g.map(String).filter(isImage) : []
      value = list.length ? [...new Set(list)] : undefined
      if (f.max && new Set(list).size > f.max) errors[f.name] = `Choose up to ${f.max} photos.`
    } else if (f.type === 'slug') value = slugify(raw || String(form.get('title') ?? '')) || undefined
    else if (raw) {
      if (f.type === 'image' && !isImage(raw)) errors[f.name] = 'Choose a photo from the library.'
      if (f.type === 'url' && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(raw)) errors[f.name] = 'Enter a full address that starts with https://'
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) errors[f.name] = 'Enter an email address like name@example.com.'
      if (f.type === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(raw)) errors[f.name] = 'Choose a date.'
      if (f.type === 'select' && !f.options!.includes(raw)) errors[f.name] = 'Choose one of the options.'
      const max = f.max ?? 20000
      if (raw.length > max) errors[f.name] = `Shorten this to ${max} characters. It is now ${raw.length}.`
    }
    if (f.required && (value === undefined || value === '') && !errors[f.name]) errors[f.name] = `${f.label} is required.`
    if (f.type === 'slug' && !value && !errors.title) errors[f.name] = 'Enter a web address using letters or numbers.'
    data[f.name] = value
  }
  return { data, errors }
}
