// The "gate" is closed while the preloader or a page-transition curtain covers the screen.
// Entrance animations wait for it to open, so they play where the visitor can see them.
let open = false;
let subs = new Set<() => void>();

export const isGateOpen = () => open;

export function closeGate() {
  open = false;
}

export function openGate() {
  open = true;
  const run = subs;
  subs = new Set();
  run.forEach((fn) => fn());
}

/** Run `fn` once the gate is open (immediately if it already is). Returns an unsubscribe. */
export function whenRevealed(fn: () => void): () => void {
  if (open) {
    fn();
    return () => {};
  }
  subs.add(fn);
  return () => subs.delete(fn);
}
