export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-maze opacity-30"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="wameed-maze"
            width="360"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            >
              <path d="M20 40H60V60H90" />
              <path d="M360 60H322V92H300V70H280" />
              <path d="M20 232H50V212H78" />
              <path d="M360 232H330V208H302V228H272" />
              <path d="M200 33H240V48H266" />
              <path d="M30 120H30V150" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wameed-maze)" />
      </svg>
    </div>
  );
}
