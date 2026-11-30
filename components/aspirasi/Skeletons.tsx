export function AspirasiGridSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-[250px] animate-pulse rounded-2xl bg-brand-line/60" />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <div className="h-4 w-32 animate-pulse rounded bg-brand-line/60" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-brand-line/60" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="h-[420px] animate-pulse rounded-2xl bg-brand-line/60" />
        <div className="h-[420px] animate-pulse rounded-2xl bg-brand-line/60" />
      </div>
    </div>
  );
}