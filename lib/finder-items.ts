import type { Product } from './content'
/** Only what the finder needs, so the page stays light. */
export const finderItems = (products: Product[]) => products.filter((p) => p.needs?.length).map(({ slug, title, image, category, sizes, needs, bestFor, doses }) => ({ slug, title, image, category, sizes, needs, bestFor, surface: doses?.find(([k]) => k === '0.1%')?.[1] }))
