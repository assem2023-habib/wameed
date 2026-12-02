/** بديل ثابت بنفس مساحة المشهد: يظهر بلا WebGL وأثناء التحميل الكسول. */
export function StaticBolt({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-full w-full items-center justify-center ${className}`}>
      <div className="relative h-44 w-44">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-accent/10 blur-3xl"
        />
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="relative h-full w-full text-accent drop-shadow-[0_0_24px_var(--accent-glow)]"
        >
          <circle cx="60" cy="60" r="54" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="6 6" />
          <path
            d="M66 14 40 54h18l-8 14 10-2-4 20 18-26H60l8-14-8-2 6-26Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    </div>
  );
}
