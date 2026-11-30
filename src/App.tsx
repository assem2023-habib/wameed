const STACK = ["React 19", "Vite 8", "TypeScript", "Tailwind CSS 4"];

function Emblem() {
  return (
    <svg
      viewBox="30 55 160 160"
      role="img"
      aria-label="شعار وميض"
      className="h-32 w-32 drop-shadow-[0_0_28px_rgba(0,212,255,0.28)] sm:h-40 sm:w-40"
    >
      <polygon
        points="176.5,162.6 137.6,201.5 82.4,201.5 43.5,162.6 43.5,107.4 82.4,68.5 137.6,68.5 176.5,107.4"
        fill="#13235B"
        stroke="#00D4FF"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon points="116,78 88,142 108,142 96,192 134,120 114,120 140,78" fill="#00D4FF" />
      <polygon points="116,78 124,78 100,142 88,142" fill="#F4F7FF" />
    </svg>
  );
}

export default function App() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="maze-backdrop pointer-events-none fixed inset-0 opacity-50"
      />

      <section className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <Emblem />

        <p className="mt-8 font-mono text-xs tracking-[0.28em] text-neon" dir="ltr">
          WAMEED · SOFTWARE TEAM
        </p>

        <h1 className="mt-3 text-5xl font-black sm:text-6xl">وميض</h1>

        <p className="mt-5 max-w-xl text-balance text-mist">
          تم تحويل المشروع إلى React. هذه سقالة جاهزة بالهوية البصرية المعتمدة، وبعدها
          نبدأ في بناء صفحات الموقع.
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {STACK.map((item) => (
            <li
              key={item}
              className="rounded-brand border border-rule bg-royal/50 px-3 py-1 font-mono text-xs text-neon"
              dir="ltr"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <footer className="relative z-10 border-t border-rule py-6 text-center text-sm text-mist">
        © 2026 وميض للبرمجيات — Wameed Software Team
      </footer>
    </main>
  );
}
