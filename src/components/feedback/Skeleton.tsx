function Bar({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block animate-pulse rounded-full bg-panel-soft motion-reduce:animate-none ${className}`}
    />
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <Bar className={className} />;
}

/** هيكل بطاقة مشروع: نفس مساحة الصورة والنص والأزرار. */
export function SkeletonCard() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Bar className="h-10 w-10 rounded-full" />
          <div className="space-y-1.5">
            <Bar className="h-4 w-32" />
            <Bar className="h-2.5 w-20" />
          </div>
        </div>
        <Bar className="h-6 w-16" />
      </div>

      <div className="relative h-56 overflow-hidden rounded-2xl bg-panel-deep">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-accent/15 to-transparent motion-reduce:hidden" />
        <div className="absolute bottom-4 end-4 flex gap-2">
          <span className="block h-4 w-14 rounded bg-canvas/60" />
          <span className="block h-4 w-16 rounded bg-canvas/60" />
        </div>
      </div>

      <div className="space-y-2">
        <Bar className="h-5 w-3/4" />
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-2/3" />
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex gap-2">
          <Bar className="h-8 w-8 rounded-full" />
          <Bar className="h-8 w-8 rounded-full" />
        </div>
        <Bar className="h-8 w-28" />
      </div>
    </div>
  );
}

/** هيكل بطاقتي مقاييس صغيرتين. */
export function SkeletonStats() {
  return (
    <div aria-hidden="true" className="grid grid-cols-2 gap-4">
      {[0, 1].map((index) => (
        <div
          key={index}
          className="flex flex-col gap-2 rounded-xl bg-panel p-4 ring-1 ring-line/60"
        >
          <Bar className="h-8 w-8 rounded-full" />
          <Bar className="h-3 w-20" />
          <Bar className="h-6 w-14" />
        </div>
      ))}
    </div>
  );
}

/** هيكل خط المعالجة: ثلاثة صفوف وشريط تقدم. */
export function SkeletonPipeline() {
  const widths = ["w-28", "w-36", "w-24"];
  const timeWidths = ["w-10", "w-14", "w-8"];

  return (
    <div
      aria-hidden="true"
      className="flex flex-1 flex-col justify-between gap-4 rounded-xl bg-panel p-5 ring-1 ring-line/60"
    >
      <div className="flex items-center justify-between">
        <Bar className="h-4 w-32" />
        <Bar className="h-4 w-12" />
      </div>

      <div className="space-y-3">
        {widths.map((width, index) => (
          <div
            key={width}
            className="flex items-center justify-between rounded-lg bg-panel-deep p-3"
          >
            <div className="flex items-center gap-3">
              <Bar className="h-6 w-6 rounded-full" />
              <Bar className={`h-3 ${width}`} />
            </div>
            <Bar className={`h-3 ${timeWidths[index]}`} />
          </div>
        ))}
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-panel-deep">
        <div className="h-full w-[68%] animate-pulse rounded-full bg-accent/60 motion-reduce:animate-none" />
      </div>
    </div>
  );
}
