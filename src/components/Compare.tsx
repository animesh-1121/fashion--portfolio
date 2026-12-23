import { useState } from "react";

/** Before/after slider (e.g. toile vs final, 3D render vs real garment). Keyboard-accessible via the range input. */
export function Compare({ before, after, beforeLabel, afterLabel, className = "" }: { before: string; after: string; beforeLabel: string; afterLabel: string; className?: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={`relative overflow-hidden select-none ${className}`} data-cursor="Drag">
      <img src={after} alt={afterLabel} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={beforeLabel} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="absolute inset-y-0 w-px bg-bone/80 pointer-events-none" style={{ left: `${pos}%` }}>
        <span className="glass absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center text-sm">⇆</span>
      </div>
      <span className="glass absolute left-4 bottom-4 rounded-full px-4 py-2 eyebrow pointer-events-none">{beforeLabel}</span>
      <span className="glass absolute right-4 bottom-4 rounded-full px-4 py-2 eyebrow pointer-events-none">{afterLabel}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
