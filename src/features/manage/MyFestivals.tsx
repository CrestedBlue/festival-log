import { TrashIcon } from '../../components/icons'
import { activeFestival, resolveFestival } from '../../data/resolve'
import type { Festival, UserData } from '../../data/schema'
import { getUserData, showNotice, updateData } from '../../data/store'
import { hasNewContent, markSeen } from '../../data/updates'
import { removeMyFestival, restoreMyFestival, setActiveFestival } from '../../data/userData'
import { groupByMonth } from './browse'
import { FestivalRow } from './FestivalRow'
import { LanguagePicker } from './LanguagePicker'
import { YearChips } from './YearChips'
import { ALL_YEARS, inShownYear } from './years'
import { t } from '../../i18n'

interface Props {
  data: UserData
  today: string
  /** The year chip picked (as in browse: a year or "all"), null for the viewed festival's year. */
  year: string | null
  onYear: (year: string) => void
  onBrowse: () => void
}

/**
 * The festivals the user added, by year (chips as in browse, "전체" first) and month, latest first: tap to switch (and
 * to see what is new: the red dot goes), the bin inside its row to take one off the list. The language
 * is at the very end: the app starts in the phone's, so it is seldom changed.
 */
export function MyFestivals({ data, today, year, onYear, onBrowse }: Props) {
  const mine = data.myFestivalIds.flatMap((id) => resolveFestival(data, id)?.festival ?? [])
  const archived = new Set(data.archivedFestivals.map((f) => f.id))

  if (mine.length === 0) {
    return (
      <div className="manage__list">
        <div className="manage__empty">
          <p>{t.manage.empty}</p>
          <button type="button" className="btn btn--primary" onClick={onBrowse}>
            {t.manage.browse}
          </button>
        </div>
        <LanguagePicker />
      </div>
    )
  }

  const pick = (festival: Festival) => {
    if (data.activeFestivalId === festival.id && !hasNewContent(data, festival.id)) return
    updateData((d) => markSeen(setActiveFestival(d, festival.id), festival.id))
  }
  const remove = (festival: Festival) => {
    // No question first: the notice's undo puts it all back (pins and ticket link too).
    const before = getUserData()
    updateData((d) => removeMyFestival(d, festival.id))
    showNotice('info', t.manage.removed(festival.name), {
      label: t.manage.undo,
      run: () => updateData((d) => restoreMyFestival(d, before, festival.id)),
    })
  }

  const shown = inShownYear(mine, year, activeFestival(data)?.festival.startDate.slice(0, 4), today)
  const groups = groupByMonth(shown.festivals, { withYear: shown.year === ALL_YEARS })

  return (
    <>
      <YearChips years={shown.years} shown={shown.year} onYear={onYear} />
      <div className="manage__list">
        {groups.map((group) => (
          <section key={group.label} className="month" aria-label={group.label}>
            <h3 className="month__label">{group.label}</h3>
            <ul className="fest-list">
              {group.festivals.map((festival) => {
                const active = data.activeFestivalId === festival.id
                return (
                  <li key={festival.id} className="fest-list__mine">
                    <FestivalRow
                      festival={festival}
                      today={today}
                      active={active}
                      tag={archived.has(festival.id) ? t.manage.custom : undefined}
                      trailing={
                        <span className="fest-row__state fest-row__state--remove" aria-hidden="true">
                          <TrashIcon />
                        </span>
                      }
                      updated={hasNewContent(data, festival.id)}
                      onPick={() => pick(festival)}
                    />
                    <button type="button" className="fest-row-hit" aria-label={t.manage.remove(festival.name)} onClick={() => remove(festival)} />
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
        <LanguagePicker />
      </div>
    </>
  )
}
