// faint pcb texture behind the whole page
export function CircuitBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="pcb"
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
            patternTransform="translate(0 0)"
          >
            <path
              d="M0 40 H70 L110 80 H220 M40 0 V70 L80 110 V220 M220 150 H150 L110 190 H0 M180 220 V150"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeOpacity="0.9"
            />
            <circle cx="70" cy="40" r="3" fill="none" stroke="var(--accent)" />
            <circle cx="40" cy="70" r="3" fill="none" stroke="var(--accent)" />
            <circle cx="150" cy="150" r="3" fill="none" stroke="var(--accent)" />
            <circle cx="110" cy="80" r="2" fill="var(--accent)" />
            <circle cx="110" cy="190" r="2" fill="var(--accent)" />
          </pattern>
          <radialGradient id="pcb-fade" cx="50%" cy="38%" r="75%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="70%" stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="pcb-mask">
            <rect width="100%" height="100%" fill="url(#pcb-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#pcb)"
          mask="url(#pcb-mask)"
          opacity="0.05"
        />
      </svg>
    </div>
  );
}
