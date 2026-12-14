import { useLayoutEffect, useRef } from "react";
import { gsap, reducedMotion } from "./gsap";

/**
 * Runs GSAP code scoped to the returned ref. Every tween and ScrollTrigger created
 * inside is reverted on unmount or when deps change. Return a function from `fn` for extra cleanup.
 */
export function useGsap<T extends HTMLElement = HTMLDivElement>(
  fn: (opts: { reduced: boolean; root: T }) => void | (() => void),
  deps: unknown[] = []
) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const root = ref.current;
    const ctx = gsap.context(() => fn({ reduced: reducedMotion(), root }), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}
