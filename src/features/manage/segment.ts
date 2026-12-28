/** px/ms: a flick this fast switches even when it did not reach the middle. */
const FLICK_VELOCITY = 0.4

/** Where the fill stands while dragged: 0 is the left side, 1 the right; it never leaves the switch. */
export function segmentPosition(start: number, dx: number, width: number): number {
  if (width <= 0) return start
  return Math.min(1, Math.max(0, start + dx / width))
}

/** The side it settles on once let go: the way it was flicked, else the nearer one. */
export function segmentAfterDrag(position: number, velocity: number): 0 | 1 {
  if (Math.abs(velocity) >= FLICK_VELOCITY) return velocity > 0 ? 1 : 0
  return position >= 0.5 ? 1 : 0
}

/** Fingers slide a little while tapping: up to this far it is still a tap, not a drag. */
const TAP_SLOP_PX = 12

export const isDrag = (dx: number) => Math.abs(dx) > TAP_SLOP_PX

/** The side under a tap at `x`, on a switch starting at `left` and `width` px wide. */
export const segmentAt = (x: number, left: number, width: number): 0 | 1 => (x >= left + width / 2 ? 1 : 0)
