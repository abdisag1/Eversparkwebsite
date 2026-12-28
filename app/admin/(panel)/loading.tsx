export default function Loading() {
  return (
    <div role="status" aria-label="Loading">
      <div className="h-[36px] w-[220px] rounded-lg bg-line" /><div className="mt-100 h-[20px] w-[320px] max-w-full rounded-lg bg-line" />
      <div className="mt-400 rounded-2xl border border-line bg-white">
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex items-center gap-200 border-t border-line p-200 first:border-t-0"><div className="skeleton size-[56px] rounded-lg" /><div className="flex flex-1 flex-col gap-75"><div className="skeleton h-[16px] w-1/3 rounded-md" /><div className="skeleton h-[12px] w-2/3 rounded-md" /></div></div>)}
      </div>
    </div>
  )
}
