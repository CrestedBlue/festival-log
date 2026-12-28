import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { cardTop, type Box } from './tourLayout'
import type { TourStep } from './tourSteps'
import './tour.css'
import { t } from '../../i18n'

const LIT_PAD = 4
// a number sits off the spot's top right corner, mostly outside it, so it hides little of what it points at
const MARK_PX = 20
const MARK_RISE = 15
const MARK_IN = 6
const EDGE = 16
/** Room between a lit spot's outline and the card, so the card does not sit on it (the user, 2026-12-04). */
const CARD_GAP = LIT_PAD + 20
/** Screens fill in after the tab opens (the map loads on its own): keep looking for the spots this long. */
const LOOK_MS = 2500

interface Props {
  step: TourStep
  index: number
  count: number
  /** The main button: "추가" on the first screen, "다음", "시작" on the last. */
  primary: string
  onPrimary: () => void
  onSkip: () => void
}

interface Spots {
  lit: Box[]
  marks: { box: Box; text: string }[]
}

const toBox = (r: DOMRect): Box => ({ top: r.top, left: r.left, width: r.width, height: r.height })

const onScreen = (r: DOMRect) => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight

/** The first match that is on screen; else the first match, brought into view. */
function find(selector: string, scroll: boolean): Element | null {
  const all = [...document.querySelectorAll(selector)]
  const shown = all.find((el) => onScreen(el.getBoundingClientRect()))
  if (shown) return shown
  if (scroll && all[0]) all[0].scrollIntoView({ block: 'center' })
  return all[0] ?? null
}

function measure(step: TourStep, scroll: boolean): Spots {
  const lit = step.spotlights.flatMap((s) => {
    const el = find(s, scroll)
    return el ? [toBox(el.getBoundingClientRect())] : []
  })
  const marks = step.items.flatMap((item) => {
    const el = find(item.target, false)
    return el ? [{ box: toBox(el.getBoundingClientRect()), text: item.text }] : []
  })
  return { lit, marks }
}

const same = (a: Spots, b: Spots) => JSON.stringify(a) === JSON.stringify(b)

/**
 * One screen of the first-visit tour: the app dimmed, the explained parts lit with a thin outline, a number on each
 * spot, and a card listing what the numbers are. Taps outside the card's buttons do nothing while it is open.
 */
export function Tour({ step, index, count, primary, onPrimary, onSkip }: Props) {
  const [spots, setSpots] = useState<Spots>({ lit: [], marks: [] })
  const [top, setTop] = useState<number | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const primaryRef = useRef<HTMLButtonElement>(null)
  // an id fit for url(#…) too (React's ids carry colons)
  const titleId = `tour${useId().replace(/[^a-zA-Z0-9]/g, '')}`

  // follow the spots while the screen settles (lazy map, a scroll, the window turning)
  useEffect(() => {
    let frame = 0
    let scrolled = false
    const started = performance.now()
    const tick = () => {
      const next = measure(step, !scrolled)
      scrolled = scrolled || next.lit.length > 0
      setSpots((prev) => (same(prev, next) ? prev : next))
      if (performance.now() - started < LOOK_MS) frame = requestAnimationFrame(tick)
    }
    tick()
    const remeasure = () => setSpots(measure(step, false))
    window.addEventListener('resize', remeasure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', remeasure)
    }
  }, [step])

  useLayoutEffect(() => {
    const height = cardRef.current?.offsetHeight ?? 0
    setTop(cardTop(spots.lit, height, window.innerHeight, EDGE, CARD_GAP))
  }, [spots])

  useEffect(() => primaryRef.current?.focus(), [index])

  const lit = spots.lit.map((b) => ({ x: b.left - LIT_PAD, y: b.top - LIT_PAD, w: b.width + 2 * LIT_PAD, h: b.height + 2 * LIT_PAD }))

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <svg className="tour__shade" aria-hidden="true">
        <defs>
          <mask id={`${titleId}-mask`}>
            <rect width="100%" height="100%" fill="#fff" />
            {lit.map((r, i) => (
              <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx="14" fill="#000" />
            ))}
          </mask>
        </defs>
        <rect width="100%" height="100%" className="tour__dim" mask={`url(#${titleId}-mask)`} />
        {lit.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx="14" className="tour__outline" />
        ))}
      </svg>
      {spots.marks.map(({ box }, i) => (
        <span
          key={i}
          className="tour__mark"
          aria-hidden="true"
          style={{ top: Math.max(2, box.top - MARK_RISE), left: Math.min(window.innerWidth - MARK_PX - 2, box.left + box.width - MARK_IN) }}
        >
          {i + 1}
        </span>
      ))}
      <div ref={cardRef} className="tour__card" style={{ top: top ?? 0, visibility: top === null ? 'hidden' : undefined }}>
        <p className="tour__count">
          {index + 1} / {count}
        </p>
        <h2 id={titleId} className="tour__title">
          {step.title}
        </h2>
        <ol className="tour__items">
          {spots.marks.map(({ text }, i) => (
            <li key={text}>
              <span className="tour__num" aria-hidden="true">
                {i + 1}
              </span>
              {text}
            </li>
          ))}
        </ol>
        <div className="tour__actions">
          <button type="button" className="tour__skip" onClick={onSkip}>
            {t.tour.skip}
          </button>
          <button ref={primaryRef} type="button" className="tour__next" onClick={onPrimary}>
            {primary}
          </button>
        </div>
      </div>
    </div>
  )
}
