import type { ResolvedFestival } from '../../data/resolve'
import type { Festival } from '../../data/schema'
import { formatDayLabel } from '../../lib/time'
import { selectionParams, type TimetableSelection } from './selection'
import { ShareButton } from './share/ShareButton'
import './timetable.css'
import { t } from '../../i18n'

interface Props {
  festival: Festival
  favorites: readonly string[]
  selection: TimetableSelection
  today: string
  setParams: (params: Record<string, string | undefined>) => void
  /** For the shared picture: "GMF 2026", the main color and the title picture. */
  edition: ResolvedFestival['edition']
  accent: string | null
  art: string | null
}

/**
 * Day tickets and the share button. They sit in their own block under the app header (App). The "my plan" switch
 * (starred sets only) was removed: the user did not expect it to be used (2026-12-04).
 */
export function TimetableControls({ festival, favorites, selection, today, setParams, edition, accent, art }: Props) {
  const dayPerformances = festival.performances.filter((p) => p.day === selection.day)
  const select = (next: { day?: string }) => setParams(selectionParams(selection, next))

  return (
    <div className="timetable-controls">
      <div className="day-tickets" role="group" aria-label={t.timetable.days}>
        {selection.days.map((day) => (
          <button
            key={day}
            type="button"
            className="day-ticket"
            aria-pressed={day === selection.day}
            onClick={() => select({ day })}
          >
            {formatDayLabel(day)}
            {day === today && <span className="day-ticket__today" aria-label={t.timetable.today} />}
          </button>
        ))}
      </div>
      {dayPerformances.length > 0 && (
        <ShareButton festival={festival} day={selection.day} favorites={favorites} edition={edition} accent={accent} art={art} />
      )}
    </div>
  )
}
