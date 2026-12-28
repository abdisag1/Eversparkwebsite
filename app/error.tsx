'use client'
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="wrap flex min-h-dvh flex-col items-start justify-center gap-200">
      <h1 className="heading-3">This page did not load</h1>
      <p className="max-w-[480px] text-soft">Something went wrong on our side. Try again, and if it keeps happening please call us.</p>
      <div className="flex gap-100"><button onClick={reset} className="btn btn-primary">Try again</button><a href="/" className="btn btn-quiet">Go to the home page</a></div>
    </main>
  )
}
