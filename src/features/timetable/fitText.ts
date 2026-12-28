// Names on a phone are longer than the cards are wide: instead of breaking inside a word or running past the card,
// each name takes the largest size (from the CSS one down) at which it fits.
const MIN_PX = 9
const STEP_PX = 0.5
// Smaller than this just to keep the time on a short set: the time goes instead (the user, 2026-12-28).
const MIN_WITH_TIME_PX = 11

const sticksOut = (el: HTMLElement): boolean => el.scrollWidth > el.clientWidth

/**
 * Shrinks the element's text until `overflows` says no, or the smallest size is reached. Words are kept whole
 * (`overflow-wrap: normal`, so a long one sticks out and can be measured); only one too long even at the smallest
 * size is allowed to break.
 */
function shrink(el: HTMLElement, overflows: () => boolean = () => sticksOut(el), min = MIN_PX): void {
  el.style.fontSize = ''
  el.style.overflowWrap = 'normal'
  for (let size = parseFloat(getComputedStyle(el).fontSize); overflows() && size > min; ) {
    size = Math.max(min, size - STEP_PX)
    el.style.fontSize = `${size}px`
  }
  if (sticksOut(el)) el.style.overflowWrap = ''
}

function fitSet(card: HTMLElement): void {
  const name = card.querySelector<HTMLElement>('.tt-set__artist')
  if (!name) return
  card.classList.remove('tt-set--tight')
  const time = card.querySelector<HTMLElement>('.tt-set__time')
  // by height, not position: the text is centred, so too much of it runs out of the top as well (a hidden time is 0)
  const tooTall = () => name.offsetHeight + (time?.offsetHeight ?? 0) > card.clientHeight - 2
  const overflows = () => tooTall() || sticksOut(name)
  shrink(name, overflows, MIN_WITH_TIME_PX)
  // a short set with a long title: the name alone, its time is read off the hour column
  if (tooTall()) card.classList.add('tt-set--tight')
  // (again from the full size: without the time there is more room; a very long word may go smaller)
  shrink(name, overflows)
}

export function fitTimetableText(grid: HTMLElement): void {
  grid.querySelectorAll<HTMLElement>('.tt-set').forEach(fitSet)
  grid.querySelectorAll<HTMLElement>('.tt-stage-head__name').forEach((name) => shrink(name))
}
