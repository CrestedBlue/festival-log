import { useState } from 'react'
import { CheckIcon, PlusIcon, SearchIcon } from '../../components/icons'
import { CATALOG, catalogEntry } from '../../data/catalog'
import { activeFestival, resolveFestival } from '../../data/resolve'
import type { Festival, Performance, UserData } from '../../data/schema'
import { updateData } from '../../data/store'
import { hasNewContent, markSeen } from '../../data/updates'
import { setActiveFestival, viewFestival } from '../../data/userData'
import { addFestival } from './addFestival'
import { artistHit, foundSets, groupByMonth, matchesQuery } from './browse'
import { FestivalRow } from './FestivalRow'
import { FoundSets } from './FoundSets'
import { ALL_YEARS, inShownYear } from './years'
import { YearChips } from './YearChips'
import { t } from '../../i18n'

interface Props {
  data: UserData
  today: string
  year: string | null
  query: string
  onYear: (year: string) => void
  onQuery: (query: string) => void
  onOpenSet: (performance: Performance) => void
}

// the sets a search found; none while the edition keeps its timetable closed
const setsOf = (festival: Festival, query: string) =>
  catalogEntry(festival.id)?.closedTabs?.includes('timetable') ? [] : foundSets(festival, query)

// a festival's line-up posters, searched for artists when its timetable is not out yet
const lineupOf = (festivalId: string): string[] => catalogEntry(festivalId)?.lineup.map((image) => image.alt) ?? []

/** Every registered festival: search (name, place or artist), year chips ("전체" first), then the festivals by month. */
export function BrowseFestivals({ data, today, year, query, onYear, onQuery, onOpenSet }: Props) {
  const all = [...CATALOG.flatMap((entry) => resolveFestival(data, entry.id)?.festival ?? []), ...data.archivedFestivals]
  // a search looks through every year unless one is picked: an artist's last set may be in another year
  const shown = inShownYear(all, year ?? (query.trim() ? ALL_YEARS : null), activeFestival(data)?.festival.startDate.slice(0, 4), today)
  const groups = groupByMonth(
    shown.festivals.filter((f) => matchesQuery(f, query, lineupOf(f.id))),
    { withYear: shown.year === ALL_YEARS },
  )
  const mine = new Set(data.myFestivalIds)
  // the row whose + was just tapped: its check pops once (rows already added on opening stay still)
  const [justAdded, setJustAdded] = useState<string | null>(null)
  const archived = new Set(data.archivedFestivals.map((f) => f.id))

  // a row opens the festival; one not on my list only to look at (the user, 2026-11-27: only + adds it)
  const pick = (festival: Festival) =>
    updateData((d) => (mine.has(festival.id) ? markSeen(setActiveFestival(d, festival.id), festival.id) : viewFestival(d, festival.id)))

  return (
    <>
      {data.myFestivalIds.length === 0 && <p className="manage__hint">{t.manage.addHint}</p>}
      <label className="search">
        <SearchIcon />
        <span className="visually-hidden">{t.manage.search}</span>
        <input type="search" value={query} placeholder={t.manage.searchPlaceholder} onChange={(e) => onQuery(e.target.value)} />
      </label>
      <YearChips years={shown.years} shown={shown.year} onYear={onYear} />
      <div className="manage__list">
        {groups.length === 0 ? (
          <p className="manage__empty">{query.trim() ? t.manage.noMatch(query.trim()) : t.manage.noneInYear}</p>
        ) : (
          groups.map((group) => (
            <section key={group.label} className="month" aria-label={group.label}>
              <h3 className="month__label">{group.label}</h3>
              <ul className="fest-list">
                {group.festivals.map((festival) => {
                  const sets = setsOf(festival, query)
                  return (
                    <li key={festival.id} data-festival-id={festival.id}>
                      <div className="fest-list__browse">
                        <FestivalRow
                          festival={festival}
                          today={today}
                          active={data.activeFestivalId === festival.id}
                          tag={archived.has(festival.id) ? t.manage.custom : undefined}
                          trailing={
                            mine.has(festival.id) ? (
                              <span className={`fest-row__state is-added${justAdded === festival.id ? ' is-just-added' : ''}`} aria-label={t.manage.added}>
                                <CheckIcon />
                              </span>
                            ) : (
                              <span className="fest-row__state" aria-hidden="true">
                                <PlusIcon />
                              </span>
                            )
                          }
                          updated={hasNewContent(data, festival.id)}
                          note={sets.length > 0 ? undefined : artistHit(festival, query, lineupOf(festival.id)) ?? undefined}
                          onPick={() => pick(festival)}
                        />
                        {/* the + looks as before, inside the row; only a tap on it adds (the row itself just opens it) */}
                        {!mine.has(festival.id) && (
                          <button type="button" className="fest-row-hit" aria-label={t.manage.add(festival.name)} onClick={() => {
                              setJustAdded(festival.id)
                              addFestival(festival)
                            }}
                          />
                        )}
                      </div>
                      {sets.length > 0 && (
                        <FoundSets
                          sets={sets}
                          onOpen={(performance) => {
                            pick(festival)
                            onOpenSet(performance)
                          }}
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))
        )}
      </div>
    </>
  )
}
