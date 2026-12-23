import type { ReactNode } from "react";

/** Plain wrapper (the 3D tilt effect was removed for a calmer, more professional feel). */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string; max?: number }) {
  return <div className={className}>{children}</div>;
}
