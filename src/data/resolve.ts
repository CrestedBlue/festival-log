import { catalogEntry } from './catalog'
import type { LineupImage } from './catalog/lineup'
import type { NoticeBlock } from './catalog/noticeBlock'
import { SERIES } from './catalog/series'
import type { CollectionSource, FestivalTheme, StageLook } from './catalog/series/types'
import type { TicketSeller } from './catalog/tickets'
import type { ClosableTab } from '../lib/route'
import type { Festival, UserData } from './schema'
import { orderNoticeBlocks } from './catalog/noticeArt'
import { localizeBlock, localizeFestival, localizeNotice } from './localize'

export interface ResolvedFestival {
  source: 'catalog' | 'archived'
  /** Catalog festivals come with the user's own pins appended. */
  festival: Festival
  notices: readonly string[]
  /** Topics drawn as a picture beside a speech-bubble box, above the plain notices (catalog only). */
  noticeBlocks: readonly NoticeBlock[]
  /** Line-up posters while there is no timetable (catalog only). */
  lineup: readonly LineupImage[]
  /** The festival's official channels (Instagram, website), shown on the info tab (catalog only). */
  sources: readonly CollectionSource[]
  /** This edition's official ticket sellers, chips by the info tab's ticket title (catalog only). */
  tickets: readonly TicketSeller[]
  /** The festival's own design: main color, title picture, stage looks (catalog only). */
  theme: FestivalTheme | null
  /** Festival code and year, shown above the title as "GMF 2026" (catalog only). */
  edition: { series: string; year: string } | null
  /** Tabs this edition has not opened yet: its timetable or map is not out (catalog only). */
  closedTabs: readonly ClosableTab[]
}

const built = new Map<string, Festival>()
// Catalog festivals are immutable app data: build each once per session.
export const catalogFestival = (id: string): Festival | null => {
  const entry = catalogEntry(id)
  if (!entry) return null
  if (!built.has(id)) built.set(id, entry.create())
  return built.get(id) ?? null
}

const NO_STAGES: Readonly<Record<string, StageLook>> = {}
/** How a catalog festival's stages look (colour and icon, by stage key), for the map's stage names; none for others. */
export const festivalStageLooks = (festivalId: string): Readonly<Record<string, StageLook>> => {
  const entry = catalogEntry(festivalId)
  return (entry && SERIES[entry.series]?.theme.stages) ?? NO_STAGES
}

/** The festival's logo for the festival lists; null for festivals saved from older versions (no design of their own). */
export const festivalMark = (festivalId: string): string | null => {
  const entry = catalogEntry(festivalId)
  return (entry && SERIES[entry.series]?.theme.mark) ?? null
}

export function resolveFestival(data: UserData, festivalId: string): ResolvedFestival | null {
  const original = catalogFestival(festivalId)
  const fromCatalog = original && localizeFestival(original)
  const entry = catalogEntry(festivalId)
  if (fromCatalog && entry) {
    const own = data.userPins[festivalId] ?? []
    const series = SERIES[entry.series]
    return {
      source: 'catalog',
      festival: own.length ? { ...fromCatalog, pins: [...fromCatalog.pins, ...own] } : fromCatalog,
      notices: entry.notices.map(localizeNotice),
      noticeBlocks: orderNoticeBlocks(entry.noticeBlocks ?? []).map(localizeBlock),
      lineup: entry.lineup,
      sources: series?.sources ?? [],
      tickets: entry.tickets,
      theme: series?.theme ?? null,
      // The yearly code is the festival code plus the year ("gmf2026").
      edition: { series: entry.series, year: entry.key.slice(entry.series.length) },
      closedTabs: entry.closedTabs ?? [],
    }
  }
  const archived = data.archivedFestivals.find((f) => f.id === festivalId)
  return archived
    ? { source: 'archived', festival: archived, notices: [], noticeBlocks: [], lineup: [], sources: [], tickets: [], theme: null, edition: null, closedTabs: [] }
    : null
}

/** The festival being looked at: the active one, on my list or only opened from the catalog (viewFestival); else my first. */
export function activeFestival(data: UserData): ResolvedFestival | null {
  const ids = data.activeFestivalId ? [data.activeFestivalId, ...data.myFestivalIds] : data.myFestivalIds
  for (const id of ids) {
    // one opened from the catalog shows too; a festival that left my list falls through (its data is gone)
    if (!data.myFestivalIds.includes(id) && !catalogEntry(id)) continue
    const resolved = resolveFestival(data, id)
    if (resolved) return resolved
  }
  return null
}
