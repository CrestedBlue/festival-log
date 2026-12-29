import { namesOfArtist } from '../../data/catalog/artists'
import { localizeArtist } from '../../data/localize'
import { catalogFestival } from '../../data/resolve'
import type { Festival, Performance } from '../../data/schema'
import { t } from '../../i18n'
import { sortByStart } from '../../lib/schedule'

const normalize = (text: string) => text.replace(/\s+/g, '').toLowerCase()

/**
 * The artists a line-up poster's text names: its alt text reads "…포스터: A, B, C 외. dates, venue", so the names are
 * what comes after the colon, up to " 외" or the end of the first sentence.
 */
function lineupNames(lineup: readonly string[]): string[] {
  return lineup.flatMap((text) => {
    const names = text.slice(text.indexOf(':') + 1).split(/\s외[.\s]|\.\s/)[0] ?? ''
    return names.split(',').map((name) => name.trim()).filter(Boolean)
  })
}

interface ArtistMatch {
  artist: string
  /** The other name it was found by, when not its own. */
  alias: string | null
}

/** An artist the query finds, by its own name or by another one it goes by. */
function matchArtist(artist: string, q: string): ArtistMatch | null {
  if (normalize(artist).includes(q)) return { artist, alias: null }
  const alias = namesOfArtist(artist).find((name) => normalize(name).includes(q))
  return alias ? { artist, alias } : null
}

/** The artists of a festival the query finds: from its timetable, else from its line-up posters. */
function matchingArtists(festival: Festival, q: string, lineup: readonly string[]): ArtistMatch[] {
  const find = (artists: readonly string[]) => [...new Set(artists)].flatMap((artist) => matchArtist(artist, q) ?? [])
  const fromSets = find(festival.performances.map((p) => p.artist))
  return fromSets.length > 0 ? fromSets : find(lineupNames(lineup).map(localizeArtist))
}

/**
 * Name or venue (also the Korean ones, in another language) or an artist (in its timetable, or on its line-up posters:
 * their alt texts in `lineup`) contains the query, ignoring spaces and letter case.
 */
export function matchesQuery(festival: Festival, query: string, lineup: readonly string[] = []): boolean {
  const q = normalize(query)
  const original = catalogFestival(festival.id)
  const names = [festival.name, festival.venue.name, original?.name ?? '', original?.venue.name ?? '']
  return names.some((name) => normalize(name).includes(q)) || matchingArtists(festival, q, lineup).length > 0
}

/**
 * What a search found among the festival's artists, for its row ("NELL 출연", "Roselia·Ro Ro 외 1팀 출연", with the
 * other name it was found by: "THORNAPPLE (쏜애플) 출연"); null if none.
 */
export function artistHit(festival: Festival, query: string, lineup: readonly string[] = []): string | null {
  const q = normalize(query)
  if (q === '') return null
  const found = matchingArtists(festival, q, lineup)
  if (found.length === 0) return null
  const shown = found.slice(0, 2).map(({ artist, alias }) => (alias ? `${artist} (${alias})` : artist))
  const more = found.length - 2
  return t.manage.playing(shown.join('·'), more)
}

export interface FoundSet {
  performance: Performance
  /** The artist, with the other name it was found by ("THORNAPPLE (쏜애플)"). */
  name: string
  stage: string
}

/** The sets of the artists a search found, earliest first; none for an empty search or before the timetable is out. */
export function foundSets(festival: Festival, query: string): FoundSet[] {
  const q = normalize(query)
  if (q === '') return []
  return sortByStart(festival.performances).flatMap((performance) => {
    const match = matchArtist(performance.artist, q)
    if (!match) return []
    return {
      performance,
      name: match.alias ? `${match.artist} (${match.alias})` : match.artist,
      stage: festival.stages.find((s) => s.id === performance.stageId)?.name ?? '',
    }
  })
}

export interface MonthGroup {
  label: string
  festivals: Festival[]
}

/** Festivals by start month, latest month first (with the year in the label when several years are listed:
 *  `withYear`), the earliest date first inside a month (the user, 2026-12-04); festivals whose dates are not out
 *  come last. */
export function groupByMonth(festivals: readonly Festival[], { withYear = false } = {}): MonthGroup[] {
  const byLatest = [...festivals].sort((a, b) => b.startDate.localeCompare(a.startDate))
  const groups = new Map<string, Festival[]>()
  for (const festival of byLatest.filter((f) => !f.datesTbd)) {
    const month = Number(festival.startDate.slice(5, 7))
    const label = withYear ? t.manage.yearMonth(festival.startDate.slice(0, 4), month) : t.manage.month(month)
    groups.set(label, [...(groups.get(label) ?? []), festival])
  }
  const tbd = byLatest.filter((f) => f.datesTbd)
  return [
    ...[...groups.entries()].map(([label, list]) => ({ label, festivals: list.reverse() })),
    ...(tbd.length > 0 ? [{ label: t.datesTbd, festivals: tbd }] : []),
  ]
}

/** The letter standing in for a festival's mark when it has none: its name's first, past a leading year. */
export const nameInitial = (name: string): string => name.replace(/^[\d\s.'’-]+/, '').charAt(0).toUpperCase() || '?'

/** How close a festival is shown as coming: within 30 days of its start. */
const SOON_DAYS = 30
const DAY_MS = 86_400_000

/** "D-14" for a festival starting within 30 days, "D-DAY" on its first day; null otherwise (or dates not out). */
export function dDay(festival: Festival, today: string): string | null {
  if (festival.datesTbd) return null
  const days = Math.round((Date.parse(festival.startDate) - Date.parse(today)) / DAY_MS)
  if (days < 0 || days > SOON_DAYS) return null
  return days === 0 ? 'D-DAY' : `D-${days}`
}

export const hasEnded = (festival: Festival, today: string): boolean => !festival.datesTbd && festival.endDate < today
