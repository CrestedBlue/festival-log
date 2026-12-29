import { useRef } from 'react'
import type { LineupImage } from '../../data/catalog/lineup'
import type { Festival } from '../../data/schema'
import { updateData } from '../../data/store'
import { toggleFavorite } from '../../data/userData'
import { festivalMoment } from '../../lib/time'
import { Lineup } from './Lineup'
import type { TimetableSelection } from './selection'
import { TimetableGrid } from './TimetableGrid'
import './timetable.css'
import { t } from '../../i18n'

interface Props {
  festival: Festival
  /** Shown instead while the festival has no timetable. */
  lineup: readonly LineupImage[]
  favorites: readonly string[]
  now: Date
  /** The day, picked in the header (TimetableControls). */
  selection: TimetableSelection
  /** The set a search opened, shown in the middle with a ring around it. */
  found?: string | null
  /** Not on my list: no favorites to set. */
  readOnly?: boolean
}

export function TimetableView({ festival, lineup, favorites, now, selection, found = null, readOnly = false }: Props) {
  const moment = festivalMoment(now)
  // Going to a later day slides the page in from the right, an earlier one from the left (only when a day is picked
  // here, not when the tab opens).
  const shownDay = useRef(selection.day)
  const enterFrom = useRef<'next' | 'prev' | null>(null)
  if (shownDay.current !== selection.day) {
    enterFrom.current = selection.day > shownDay.current ? 'next' : 'prev'
    shownDay.current = selection.day
  }
  const favoriteSet = new Set(favorites)
  const dayPerformances = festival.performances.filter((p) => p.day === selection.day)
  const liveMoment = selection.day === moment.day ? moment : null
  const toggle = (id: string) => updateData((d) => toggleFavorite(d, id))
  // not on my list: the stars are not there to tap
  const onToggle = readOnly ? undefined : toggle

  // Before the timetable is out there are no days or favorites to pick (the dates may not be set either).
  if (festival.performances.length === 0) {
    return (
      <section className="timetable" aria-label={lineup.length > 0 ? t.timetable.lineup : t.tabs.timetable}>
        {lineup.length > 0 ? <Lineup images={lineup} /> : <p className="timetable__empty">{t.timetable.notOut}</p>}
      </section>
    )
  }

  return (
    <section className="timetable" aria-label={t.tabs.timetable}>
      {festival.stages.length === 0 || dayPerformances.length === 0 ? (
        <p className="timetable__empty">{t.timetable.noSets}</p>
      ) : (
        <TimetableGrid
          key={selection.day}
          enterFrom={enterFrom.current}
          stages={festival.stages}
          performances={dayPerformances}
          favorites={favoriteSet}
          moment={liveMoment}
          found={found}
          onToggle={onToggle}
        />
      )}
    </section>
  )
}
