import type { Performance } from '../../data/schema'
import { formatDayLabel } from '../../lib/time'
import type { FoundSet } from './browse'
import { t } from '../../i18n'

/** A short search ("a") finds half a line-up: this many are listed, the rest only counted. */
const MAX_LISTED = 5

interface Props {
  sets: readonly FoundSet[]
  onOpen: (performance: Performance) => void
}

/** The sets a search found in a festival, under its row: a tap opens the timetable at that set. */
export function FoundSets({ sets, onOpen }: Props) {
  const more = sets.length - MAX_LISTED
  return (
    <ul className="found-sets">
      {sets.slice(0, MAX_LISTED).map(({ performance, name, stage }) => (
        <li key={performance.id}>
          <button type="button" className="found-set" onClick={() => onOpen(performance)}>
            <span className="found-set__artist">{name}</span>
            <span className="found-set__meta">
              {formatDayLabel(performance.day)} <strong>{performance.start}</strong>
              {stage && ` · ${stage}`}
            </span>
          </button>
        </li>
      ))}
      {more > 0 && <li className="found-sets__more">{t.manage.moreSets(more)}</li>}
    </ul>
  )
}
