/** An example of how a machine fault builds up, and what a warning changes. Drawn, not real readings. Fills its parent. */
export function WarningChart() {
  const label = 'caption-2 absolute whitespace-nowrap'
  return (
    <div role="img" aria-label="Example chart. Vibration stays normal, then slowly rises. A warning is sent, the repair is planned and the machine returns to normal. Without a warning, vibration keeps rising until the machine breaks down." className="absolute inset-0 flex flex-col">
      <p className="body-1">Machine vibration</p>
      <div className="relative mt-100 grow">
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
          <rect width="100" height="17" className="fill-earth-tint" /><rect y="17" width="100" height="16" className="fill-gold-tint" /><rect y="33" width="100" height="27" className="fill-leaf-tint" />
          <g fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
            <path vectorEffect="non-scaling-stroke" className="stroke-danger" strokeDasharray="2 8" d="M67 24C75 20 82 13 90 4" />
            <path vectorEffect="non-scaling-stroke" className="stroke-leaf" d="M0 50L4 48 8 51 12 49 16 50 20 48 24 51 28 49 32 50 36 47 40 47 44 44 48 42 52 38 56 34 60 29 64 26 67 24 70 24 72 49 76 51 80 49 84 50 88 48 92 50 96 49 100 50" />
          </g>
        </svg>
        <span className={`${label} top-[58%] left-[3%] text-leaf`}>Normal</span>
        <span className={`${label} top-[33%] left-[3%]`}>Early signs</span>
        <span className={`${label} left-[3%] top-[6%] text-danger`}>Danger</span>
        <span className="absolute top-[48.3%] left-[60%] size-[14px] -translate-1/2 rounded-full border-2 border-paper bg-gold" />
        <span className={`${label} top-[33%] right-[42%]`}>Warning</span>
        <span className={`${label} bottom-[22%] left-[74%] text-leaf`}>Repaired</span>
        <span className="absolute top-[6.6%] left-[90%] size-[14px] -translate-1/2 rounded-full border-2 border-paper bg-danger" />
        <span className={`${label} top-[2%] right-[16%] text-danger`}>Breakdown</span>
      </div>
    </div>
  )
}
