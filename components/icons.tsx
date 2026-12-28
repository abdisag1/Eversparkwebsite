import { Funnel, Drop, Flask, Sun, CreditCard, Broadcast, Wrench, Waves, Lightning, Code, Cpu } from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

const map: Record<string, Icon> = { Funnel, Drop, Flask, Sun, CreditCard, Broadcast, Wrench, Waves, Lightning, Code, Cpu }
export function ServiceIcon({ name, size = 28 }: { name: string; size?: number }) {
  const I = map[name] ?? Drop
  return <I size={size} aria-hidden />
}
