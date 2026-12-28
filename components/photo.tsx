import Image from 'next/image'

/** Fills its parent. Shows a quiet block with the brand mark when no photo has been added. */
export function Photo({ src, alt, sizes, eager, contain, position = 'object-[50%_25%]' }: { src?: string; alt: string; sizes: string; eager?: boolean; contain?: boolean; position?: string }) {
  if (!src) return <div className="absolute inset-0 grid place-items-center bg-leaf-tint"><Image src="/brand/mark.png" alt="" width={96} height={36} /></div>
  return <Image src={src} alt={alt} fill sizes={sizes} preload={eager} className={contain ? 'object-contain' : `object-cover ${position}`} />
}
/** Cut outs (png) stand on a tinted tile. Photos fill it. */
export function ProductPhoto({ className = 'aspect-[4/3] bg-leaf-tint', position = 'object-center', ...props }: { src?: string; alt: string; sizes: string; eager?: boolean; className?: string; position?: string }) {
  const cut = !!props.src?.endsWith('.png')
  return <div className={`relative w-full overflow-hidden ${className}`}><div className={`absolute ${cut ? 'inset-200' : 'inset-0'}`}><Photo {...props} contain={cut} position={position} /></div></div>
}
