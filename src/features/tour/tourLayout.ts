/** A box on screen, in CSS pixels from the viewport's top left. */
export interface Box {
  top: number
  left: number
  width: number
  height: number
}

const STEP_PX = 8

const overlap = (top: number, height: number, box: Box): number =>
  Math.max(0, Math.min(top + height, box.top + box.height) - Math.max(top, box.top)) * box.width

/**
 * Where the card goes, top edge: the spot covering the least of the lit boxes, the one nearest the middle of the
 * screen when several cover as little. The card keeps `margin` from the screen's edges and `gap` from the lit boxes.
 */
export function cardTop(lit: readonly Box[], cardHeight: number, viewportHeight: number, margin: number, gap = 0): number {
  // the card keeps `gap` clear of every lit box, above and below
  const kept = lit.map((box) => ({ ...box, top: box.top - gap, height: box.height + 2 * gap }))
  const lowest = margin
  const highest = Math.max(lowest, viewportHeight - margin - cardHeight)
  const middle = (viewportHeight - cardHeight) / 2
  let best = { top: lowest, covered: Infinity, offCentre: Infinity }
  for (let top = lowest; top <= highest; top += STEP_PX) {
    const covered = kept.reduce((sum, box) => sum + overlap(top, cardHeight, box), 0)
    const offCentre = Math.abs(top - middle)
    if (covered < best.covered || (covered === best.covered && offCentre < best.offCentre)) best = { top, covered, offCentre }
  }
  return best.top
}
