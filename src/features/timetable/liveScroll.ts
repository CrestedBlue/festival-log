import type { Span } from '../../lib/schedule'

/** How many start times above the set playing now stay in view. */
export const ROWS_ABOVE_LIVE = 2

/**
 * Where (in festival minutes) the timetable should start showing: two start times above the earliest set playing now,
 * or null when nothing is playing (or the day is not today).
 */
export function liveScrollStart(spans: readonly Span[], now: number | null): number | null {
  if (now === null) return null
  const live = spans.filter((s) => s.start <= now && now < s.end)
  if (live.length === 0) return null
  const earliest = Math.min(...live.map((s) => s.start))
  const starts = [...new Set(spans.map((s) => s.start))].sort((a, b) => a - b)
  return starts[Math.max(0, starts.indexOf(earliest) - ROWS_ABOVE_LIVE)] ?? null
}
