export default function GridSkeleton() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 animate-pulse" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i}>
          <div className="aspect-[16/10] rounded-2xl bg-canvas-sand" />
          <div className="mt-5 h-3 w-20 rounded bg-canvas-sand" />
          <div className="mt-3 h-5 w-5/6 rounded bg-canvas-sand" />
          <div className="mt-2 h-4 w-2/3 rounded bg-canvas-sand" />
        </div>
      ))}
    </div>
  )
}
