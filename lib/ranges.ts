import type { Product } from './content'

/** Product ranges, in the order they appear across the site. The names match the product categories in the admin. */
export const ranges = [
  { id: 'surface', name: 'Surface and pool disinfection', short: 'Surfaces and pools', text: 'WATA kits that make disinfectant from salt, for floors, wards, laundry, tools and swimming pools.' },
  { id: 'drinking-water', name: 'Drinking water disinfection', short: 'Drinking water', text: 'Electrochlorination from Clara and Aqua Research, from one family to a city.' },
  { id: 'water-atm', name: 'Water ATMs', short: 'Water ATM', text: 'Our own water kiosk, with digital payment and every litre recorded.' },
  { id: 'treatment', name: 'Treatment and filtration', short: 'Treatment', text: 'Reverse osmosis, membranes, media filters and UV, chosen from a test of your water.' },
  { id: 'solar', name: 'Solar energy', short: 'Solar', text: 'Pumps, panels, inverters and batteries, as parts or as one installed system.' },
  { id: 'testing', name: 'Monitoring and testing', short: 'Testing', text: 'Test kits for chlorine, and our gateway for watching equipment from a distance.' },
] as const
export const rangeNames = ranges.map((r) => r.name) as string[]

export const needs = ['Disinfect clear water', 'Clean surfaces and pools', 'Muddy river or lake water', 'Salty or high fluoride wells', 'Seawater']

/** Litres a day for each person: enough for drinking, cooking and hygiene. The finder also offers 5, for drinking only. */
export const LITRES_EACH = 20
export const number = (raw: string) => Number(String(raw).replace(/[^\d.]/g, '')) || 0
export const show = (n: number) => n.toLocaleString('en-US')
/** Rounded down to two leading digits, so a reach is never overstated. */
export const reach = (litres: number, each = LITRES_EACH) => {
  const v = Math.floor(litres / each), p = 10 ** Math.max(0, String(v).length - 2)
  return Math.floor(v / p) * p
}
export const models = (p: Pick<Product, 'sizes'>) => (p.sizes ?? []).map(([name, l]) => ({ name, litres: number(l) })).filter((m) => m.litres > 0).sort((a, b) => a.litres - b.litres)
export function reachText(p: Pick<Product, 'sizes'>) {
  const m = models(p)
  if (!m.length) return null
  const low = reach(m[0].litres), high = reach(m.at(-1)!.litres)
  return low === high ? `Up to ${show(high)} people` : `${show(low)} to ${show(high)} people`
}
