"use client";

export default function KolamDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-6 ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="w-full h-6 opacity-70"
      >
        <defs>
          <linearGradient id="kolamGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="15%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#22D3EE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="20" x2="1200" y2="20" stroke="url(#kolamGrad)" strokeWidth="1" />
        {Array.from({ length: 25 }).map((_, i) => {
          const x = 24 + i * 48;
          const isPeak = i % 2 === 0;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={20}
                r={isPeak ? 3 : 1.6}
                fill="url(#kolamGrad)"
              />
              {isPeak && (
                <path
                  d={`M ${x - 16} 20 Q ${x} ${i % 4 === 0 ? 4 : 36} ${x + 16} 20`}
                  stroke="url(#kolamGrad)"
                  strokeWidth="1"
                  fill="none"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
