import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { StarIcon } from '../../components/icons'
import { StageIcon } from '../../components/StageIcon'
import type { Performance, Stage } from '../../data/schema'
import { performanceSpan, timelineRange } from '../../lib/schedule'
import { formatClock, type FestivalMoment } from '../../lib/time'
import { stageColumnWeights } from './columns'
import { fitTimetableText } from './fitText'
import { liveScrollStart } from './liveScroll'
import { t } from '../../i18n'

const PX_PER_MIN = 1.6
const MARK_EVERY_MIN = 30
const COMPACT_BELOW_PX = 44
// Long one-word names that read better broken than shrunk to one line (the user, 2026-12-28). \u200b: may break here.
const NAME_BREAKS = [
  ['극동아시아타이거즈', '극동아시아\u200b타이거즈'],
  ['드링킹소년소녀합창단', '드링킹소년\u200b소녀합창단'],
  ['피치트럭하이재커스', '피치트럭\u200b하이재커스'],
  ['술탄오브더디스코', '술탄오브더\u200b디스코'],
  ['kanekoayano', 'kaneko\u200bayano'],
  ['Hitsujibungaku', 'Hitsuji\u200bbungaku'],
  ['FuturePeerClub', 'FuturePeer\u200bClub'],
  ['TheyNeverChange', 'TheyNever\u200bChange'],
  ['ROLLERCOASTER', 'ROLLER\u200bCOASTER'],
] as const
const breakable = (artist: string) => NAME_BREAKS.reduce((name, [word, broken]) => name.replace(word, broken), artist)

interface Props {
  stages: readonly Stage[]
  performances: readonly Performance[]
  favorites: ReadonlySet<string>
  moment: FestivalMoment | null
  /** Which side the page slides in from after a day was picked (null: no slide). */
  enterFrom?: 'next' | 'prev' | null
  /** The set to open the page at, ringed for a moment (an artist search). */
  found?: string | null
  /** Without it the sets are shown read-only (the admin page). */
  onToggle?: (id: string) => void
}

export function TimetableGrid({ stages, performances, favorites, moment, enterFrom = null, found = null, onToggle }: Props) {
  const range = timelineRange(performances)
  const marks = Array.from({ length: (range.end - range.start) / MARK_EVERY_MIN }, (_, i) => range.start + i * MARK_EVERY_MIN)
  const nowInRange = moment !== null && moment.minutes >= range.start && moment.minutes <= range.end
  const nowTop = moment ? (moment.minutes - range.start) * PX_PER_MIN : 0

  // Opening today's page, start a little above the set playing now (the sticky stage row sits above the body, so the
  // body's pixel offset is the scroll position).
  const scrollRef = useRef<HTMLDivElement>(null)
  const startAt = liveScrollStart(performances.map(performanceSpan), moment?.minutes ?? null)
  useLayoutEffect(() => {
    // a set a search found goes to the middle, wherever the live one is
    const ring = scrollRef.current?.querySelector('.tt-found')
    if (ring) ring.scrollIntoView({ block: 'center', inline: 'nearest' })
    else if (startAt !== null && scrollRef.current) scrollRef.current.scrollTop = Math.max(0, (startAt - range.start) * PX_PER_MIN - 4)
    // only when the page opens: the live set moving on must not pull the view around
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Fit the names again after every change (a star thickens its card's edge), a width change and a late web font.
  const gridRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const fit = () => fitTimetableText(grid)
    fit()
    const resized = new ResizeObserver(fit)
    resized.observe(grid)
    document.fonts.addEventListener('loadingdone', fit)
    return () => {
      resized.disconnect()
      document.fonts.removeEventListener('loadingdone', fit)
    }
  })

  // The star that was just filled by a tap pops once (not every star on opening the page).
  const [popped, setPopped] = useState<string | null>(null)
  const toggle = onToggle && ((id: string) => {
    setPopped(favorites.has(id) ? null : id)
    onToggle(id)
  })
  // Its little stars start where it stands once the names are fitted again (so after the effect above).
  const sparksRef = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const sparks = sparksRef.current
    const card = sparks?.previousElementSibling as HTMLElement | null | undefined
    const star = card?.querySelector<HTMLElement>('.tt-set__star')
    if (!sparks || !card || !star) return
    sparks.style.left = `${card.offsetLeft + card.clientLeft + star.offsetLeft}px`
    sparks.style.top = `${card.offsetTop + card.clientTop + star.offsetTop}px`
  })

  const weights = stageColumnWeights(stages.length)
  const gridStyle = {
    '--stage-weight-sum': weights.reduce((sum, w) => sum + w, 0),
    gridTemplateColumns: `48px ${weights.map((w) => `minmax(0, ${w}fr)`).join(' ')}`,
    '--mark-px': `${MARK_EVERY_MIN * PX_PER_MIN}px`,
    '--body-px': `${(range.end - range.start) * PX_PER_MIN}px`,
  } as CSSProperties

  return (
    <div className="tt-scroll" ref={scrollRef}>
      <div ref={gridRef} className={enterFrom ? `tt-grid tt-grid--from-${enterFrom}` : 'tt-grid'} style={gridStyle}>
        <div className="tt-corner" aria-hidden="true" />
        {stages.map((stage) => (
          <div key={stage.id} className="tt-stage-head" style={{ '--stage-color': stage.color } as CSSProperties}>
            <div className="tt-stage-head__card">
              <StageIcon name={stage.icon} />
              <span className="tt-stage-head__name">{stage.name}</span>
            </div>
          </div>
        ))}

        <div className="tt-hours" aria-hidden="true">
          {marks.map((m) => (
            <span key={m} style={{ top: (m - range.start) * PX_PER_MIN }}>
              {formatClock(m)}
            </span>
          ))}
        </div>

        {stages.map((stage) => (
          <div key={stage.id} className="tt-column" role="list" aria-label={stage.name}>
            {performances
              .filter((p) => p.stageId === stage.id)
              .map((p) => {
                const span = performanceSpan(p)
                const height = (span.end - span.start) * PX_PER_MIN
                const isFavorite = favorites.has(p.id)
                const classes = ['tt-set', isFavorite && 'tt-set--fav', height < COMPACT_BELOW_PX && 'tt-set--compact']
                const setProps = {
                  className: classes.filter(Boolean).join(' '),
                  style: { top: (span.start - range.start) * PX_PER_MIN, height: height + 1, '--stage-color': stage.color } as CSSProperties,
                  'aria-label': t.timetable.set(p.artist, p.start, p.end, isFavorite),
                }
                const body = (
                  <>
                    {onToggle && (
                      <span className={popped === p.id && isFavorite ? 'tt-set__star tt-set__star--pop' : 'tt-set__star'}>
                        <StarIcon filled={isFavorite} />
                      </span>
                    )}
                    <span className="tt-set__artist">{breakable(p.artist)}</span>
                    <span className="tt-set__time">
                      {p.start} - {p.end}
                    </span>
                  </>
                )
                return (
                  <div role="listitem" key={p.id}>
                    {toggle ? (
                      <button type="button" {...setProps} aria-pressed={isFavorite} onClick={() => toggle(p.id)}>
                        {body}
                      </button>
                    ) : (
                      <div {...setProps}>{body}</div>
                    )}
                    {found === p.id && <span className="tt-found" aria-hidden="true" style={{ top: setProps.style.top, height: height + 1 }} />}
                    {popped === p.id && isFavorite && (
                      <span ref={sparksRef} className="tt-sparks" aria-hidden="true" style={{ '--stage-color': stage.color } as CSSProperties} />
                    )}
                  </div>
                )
              })}
          </div>
        ))}

        {nowInRange && moment && (
          <div className="tt-now" style={{ top: nowTop }} aria-label={t.timetable.now(formatClock(moment.minutes))}>
            <span className="tt-now__label">
              <strong>{formatClock(moment.minutes)}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
