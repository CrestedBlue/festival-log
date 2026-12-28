import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react'
import { isDrag, segmentAfterDrag, segmentAt, segmentPosition } from './segment'
import type { Section } from './section'

const SECTIONS: readonly { id: Section; label: string }[] = [
  { id: 'mine', label: '내 페스티벌' },
  { id: 'browse', label: '둘러보기' },
]
/** The browser's own click follows a lifted finger within this time. */
const CLICK_AFTER_POINTER_MS = 500

/** The hint plays once each time the app is loaded (the user, 2026-12-29: every visit was too much). */
let hintPlayed = false

interface Drag {
  pointerId: number
  startX: number
  lastX: number
  lastTime: number
  /** px/ms of the latest move. */
  velocity: number
  /** How far the fill travels from one side to the other. */
  travel: number
  moved: boolean
}

interface Props {
  section: Section
  onSection: (section: Section) => void
}

/** 내 페스티벌 | 둘러보기: tap a side or drag the fill across. The first time it opens on 내 페스티벌, the fill tugs twice to show it can move. */
export function SectionSwitch({ section, onSection }: Props) {
  const index = section === 'mine' ? 0 : 1
  const drag = useRef<Drag | null>(null)
  const handledAt = useRef(-Infinity)
  const [position, setPosition] = useState<number | null>(null)
  const [hinting, setHinting] = useState(section === 'mine' && !hintPlayed)

  useEffect(() => {
    if (hinting) hintPlayed = true
  }, [hinting])

  const pick = (next: Section | undefined) => {
    if (next && next !== section) onSection(next)
  }

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    setHinting(false)
    if (!e.isPrimary || e.button !== 0) return
    const travel = e.currentTarget.querySelector('button')?.offsetWidth ?? 0
    drag.current = { pointerId: e.pointerId, startX: e.clientX, lastX: e.clientX, lastTime: e.timeStamp, velocity: 0, travel, moved: false }
  }

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current
    if (!d || d.pointerId !== e.pointerId) return
    const moved = d.moved || isDrag(e.clientX - d.startX)
    if (moved && !d.moved) e.currentTarget.setPointerCapture(e.pointerId)
    const dt = e.timeStamp - d.lastTime
    drag.current = { ...d, moved, lastX: e.clientX, lastTime: e.timeStamp, velocity: dt > 0 ? (e.clientX - d.lastX) / dt : d.velocity }
    if (moved) setPosition(segmentPosition(index, e.clientX - d.startX, d.travel))
  }

  const onPointerEnd = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current
    if (!d || d.pointerId !== e.pointerId) return
    drag.current = null
    setPosition(null)
    // pointercancel = the browser took the gesture (a vertical scroll): nothing switches then.
    if (e.type === 'pointercancel') return
    handledAt.current = e.timeStamp
    const box = e.currentTarget.getBoundingClientRect()
    const side = d.moved
      ? segmentAfterDrag(segmentPosition(index, d.lastX - d.startX, d.travel), d.velocity)
      : segmentAt(e.clientX, box.left, box.width)
    pick(SECTIONS[side]?.id)
  }

  // Fingers and mice are settled when let go (above): the click that follows would undo a drag. What is left is the
  // keyboard and screen readers.
  const onClick = (e: MouseEvent, id: Section) => {
    if (e.timeStamp - handledAt.current < CLICK_AFTER_POINTER_MS) return
    setHinting(false)
    pick(id)
  }

  const shown = position ?? index
  const state = position !== null ? ' segmented--dragging' : hinting && section === 'mine' ? ' segmented--hint' : ''
  return (
    <div
      className={`segmented${state}`}
      role="group"
      aria-label="페스티벌 목록"
      style={{ '--segment-index': shown } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      {SECTIONS.map(({ id, label }, i) => (
        <button
          key={id}
          type="button"
          className={Math.round(shown) === i ? 'segmented__on' : undefined}
          aria-pressed={section === id}
          onClick={(e) => onClick(e, id)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
