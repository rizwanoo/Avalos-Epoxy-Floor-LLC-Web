import { MoveHorizontal } from 'lucide-react';
import { useState } from 'react';

interface BeforeAfterRevealProps {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export function BeforeAfterReveal({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
}: BeforeAfterRevealProps) {
  const [splitPercent, setSplitPercent] = useState(52);

  return (
    <div className="w-full">
      <div className="relative w-full aspect-[16/9] max-h-[620px] overflow-hidden bg-[#293746] select-none">
        {/* After Layer (Finished Floor) */}
        <img
          src={afterSrc}
          alt={afterAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Layer (Raw Concrete / Prep) clipped cleanly */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Crisp Architectural Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-[#0D1520] text-white flex items-center justify-center shadow-xl border border-white/25">
            <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Corner Labels */}
        <span className="absolute bottom-5 left-5 text-xs font-extrabold uppercase tracking-[0.16em] text-white bg-[#0D1520]/85 rounded-xl px-3.5 py-2 pointer-events-none">
          Surface Prep Stage
        </span>
        <span className="absolute bottom-5 right-5 text-xs font-extrabold uppercase tracking-[0.16em] text-white bg-[#2563EB]/90 rounded-xl px-3.5 py-2 pointer-events-none">
          Finished Flake Quartz
        </span>

        {/* Accessible Range Scrub Overlay */}
        <input
          type="range"
          min={8}
          max={92}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label="Compare floor preparation stage and finished epoxy floor"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 text-xs text-[#75818E]">
        <span>Drag across the floor to compare concrete preparation and finished installation</span>
        <span className="font-semibold uppercase tracking-wide tabular-nums">
          View Split: {splitPercent}% / {100 - splitPercent}%
        </span>
      </div>
    </div>
  );
}
