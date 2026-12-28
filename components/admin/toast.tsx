'use client'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { CheckCircle, WarningCircle, X } from '@phosphor-icons/react'

type Toast = { text: string; bad?: boolean; key: number }
const Ctx = createContext<(text: string, bad?: boolean) => void>(() => {})
export const useToast = () => useContext(Ctx)

export function Toasts({ children }: { children: React.ReactNode }) {
  const [t, set] = useState<Toast | null>(null)
  const show = useCallback((text: string, bad?: boolean) => set({ text, bad, key: Date.now() }), [])
  useEffect(() => {
    if (!t || t.bad) return
    const id = setTimeout(() => set(null), 5000)
    return () => clearTimeout(id)
  }, [t])
  return (
    <Ctx.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-200 bottom-200 z-50 flex justify-center sm:justify-end">
        {t && (
          <div key={t.key} className="body-5 pointer-events-auto flex max-w-[420px] items-center gap-100 rounded-xl bg-ink py-50 pr-50 pl-200 text-white">
            {t.bad ? <WarningCircle size={20} aria-hidden className="shrink-0 text-gold-light" /> : <CheckCircle size={20} aria-hidden className="shrink-0 text-leaf-tint" />}
            <span className="py-75">{t.text}</span>
            <button onClick={() => set(null)} aria-label="Dismiss" className="grid size-[36px] shrink-0 place-items-center rounded-lg hover:bg-white/15"><X size={16} /></button>
          </div>
        )}
      </div>
    </Ctx.Provider>
  )
}
