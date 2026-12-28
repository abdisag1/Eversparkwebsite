'use client'
import { useState } from 'react'
import { LinkSimple, LinkedinLogo, WhatsappLogo } from '@phosphor-icons/react'

export function Share({ url, title }: { url: string; title: string }) {
  const [note, setNote] = useState('')
  const copy = async () => { try { await navigator.clipboard.writeText(url); setNote('Link copied') } catch { setNote(url) } }
  const u = encodeURIComponent(url)
  return (
    <div className="mt-600 border-t border-line pt-300">
      <h2 className="title-3">Share this article</h2>
      <div className="mt-100 flex flex-wrap items-center gap-75">
        <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener" className="btn btn-sm btn-quiet"><WhatsappLogo size={18} aria-hidden />WhatsApp</a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener" className="btn btn-sm btn-quiet"><LinkedinLogo size={18} aria-hidden />LinkedIn</a>
        <button type="button" onClick={copy} className="btn btn-sm btn-quiet"><LinkSimple size={18} aria-hidden />Copy link</button>
        <span role="status" className="body-6 break-all text-soft">{note}</span>
      </div>
    </div>
  )
}
