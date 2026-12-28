'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from '@phosphor-icons/react'

const SECONDS = 5

/** Photos that fade from one to the next. Fills its parent. Each photo loads just before its turn, so the first screen stays fast. */
export function Slides({ images, sizes, controls }: { images: string[]; sizes: string; controls: string }) {
  const [broken, setBroken] = useState<string[]>([])
  const [{ at, last, upTo }, setTurn] = useState({ at: 0, last: 0, upTo: 1 })
  const [playing, setPlaying] = useState(true)
  const loaded = useRef(new Set<string>())
  const list = images.filter((x) => !broken.includes(x))
  const now = at % Math.max(1, list.length), next = (now + 1) % Math.max(1, list.length)
  const show = (i: number) => setTurn((t) => ({ at: i, last: t.at, upTo: Math.max(t.upTo, i + 2) }))

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    setTurn((t) => ({ ...t, upTo: Math.max(t.upTo, 2) }))
  }, [])
  const upcoming = list[next], several = list.length > 1
  useEffect(() => {
    if (!playing || !several) return
    let timer: ReturnType<typeof setTimeout>
    // Waits while the tab is hidden or the next photo is still on its way.
    const turn = () => { if (document.hidden || !loaded.current.has(upcoming)) timer = setTimeout(turn, 500); else show(next) }
    timer = setTimeout(turn, SECONDS * 1000)
    return () => clearTimeout(timer)
  }, [playing, several, upcoming, next])

  return (
    <div role="group" aria-label="Photos of our work" className="absolute inset-0 isolate">
      {list.map((src, i) => i < upTo && (
        <Image key={src} src={src} alt="" fill sizes={sizes} preload={i === 0} loading={i === 0 ? undefined : 'eager'} onLoad={() => { loaded.current.add(src) }} onError={() => setBroken((b) => [...b, src])}
          className={`object-cover object-[50%_20%] transition-opacity duration-1000 ${i === now ? 'z-[2] opacity-100' : i === last ? 'z-[1] opacity-100' : 'opacity-0'}`} />
      ))}
      {several && (
        <div className={`absolute z-[3] flex items-center rounded-full bg-leaf-dark/80 px-75 text-white ${controls}`}>
          {list.map((src, i) => (
            <button key={src} type="button" aria-label={`Show photo ${i + 1} of ${list.length}`} aria-current={i === now} onClick={() => show(i)} className="grid h-[36px] w-[24px] place-items-center">
              <span className={`size-[8px] rounded-full transition-colors duration-500 ${i === now ? 'bg-gold-light' : 'bg-white/50'}`} />
            </button>
          ))}
          <button type="button" aria-label={playing ? 'Stop the photos changing' : 'Let the photos change'} onClick={() => setPlaying(!playing)} className="grid size-[36px] place-items-center">{playing ? <Pause size={16} weight="fill" /> : <Play size={16} weight="fill" />}</button>
        </div>
      )}
    </div>
  )
}
