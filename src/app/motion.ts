/** Camera flights are motion too: visitors who ask for less motion jump straight there. */
export function cameraDuration(ms: number): number {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms;
}
