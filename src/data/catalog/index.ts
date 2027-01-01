import { seriesMapFor, type FestivalMap } from '../../features/map/festivalMaps'
import type { ClosableTab } from '../../lib/route'
import type { Festival } from '../schema'
import type { LineupImage } from './lineup'
import type { NoticeBlock } from './noticeBlock'
import type { TicketSeller } from './tickets'
import { BML_2026_NOTICE_BLOCKS, BML_2026_NOTICES, BML_2026_TICKETS, createBml2026 } from './bml2026'
import { BUSAN_ROCK_2026_NOTICE_BLOCKS, BUSAN_ROCK_2026_NOTICES, BUSAN_ROCK_2026_TICKETS, createBusanRock2026 } from './busanRock2026'
import { CDF_2026_LINEUP, CDF_2026_NOTICE_BLOCKS, CDF_2026_NOTICES, CDF_2026_TICKETS, createCdf2026 } from './cdf2026'
import { FMS_2027_LINEUP, FMS_2027_NOTICE_BLOCKS, FMS_2027_NOTICES, FMS_2027_TICKETS, createFms2027 } from './fms2027'
import { GRAND_MINT_2026_NOTICE_BLOCKS, GRAND_MINT_2026_NOTICES, GRAND_MINT_2026_TICKETS, createGrandMint2026 } from './grandMint2026'
import { HERO_ROCK_2026_LINEUP, HERO_ROCK_2026_NOTICE_BLOCKS, HERO_ROCK_2026_NOTICES, HERO_ROCK_2026_TICKETS, createHeroRock2026 } from './heroRock2026'
import { HERO_ROCK_SEOUL_2026_NOTICE_BLOCKS, HERO_ROCK_SEOUL_2026_NOTICES, createHeroRockSeoul2026 } from './heroRockSeoul2026'
import { JUMF_2026_NOTICE_BLOCKS, JUMF_2026_NOTICES, JUMF_2026_TICKETS, createJumf2026 } from './jumf2026'
import { LETS_ROCK_2026_NOTICE_BLOCKS, LETS_ROCK_2026_NOTICES, LETS_ROCK_2026_TICKETS, createLetsRock2026 } from './letsRock2026'
import { MISTLETOE_2026_NOTICE_BLOCKS, MISTLETOE_2026_NOTICES, MISTLETOE_2026_TICKETS, createMistletoe2026 } from './mistletoe2026'
import { OUF_2026_NOTICE_BLOCKS, OUF_2026_NOTICES, OUF_2026_TICKETS, createOuf2026 } from './ouf2026'
import { PENTAPORT_2025_NOTICES, createPentaport2025 } from './pentaport2025'
import { PENTAPORT_2025_NOTICE_BLOCKS } from './pentaportNoticeBlocks'
import { PENTAPORT_2026_NOTICE_BLOCKS, PENTAPORT_2026_NOTICES, createPentaport2026 } from './pentaport2026'
import { PENTAPORT_2027_NOTICES, createPentaport2027 } from './pentaport2027'
import { SJF_2027_NOTICES, SJF_2027_TICKETS, createSjf2027 } from './sjf2027'
import { SJF_2026_NOTICE_BLOCKS, SJF_2026_NOTICES, SJF_2026_TICKETS, createSjf2026 } from './sjf2026'
import { THE_GLOW_2026_NOTICE_BLOCKS, THE_GLOW_2026_NOTICES, THE_GLOW_2026_TICKETS, createTheGlow2026 } from './theGlow2026'
import { THE_GLOW_2027_NOTICES, createTheGlow2027 } from './theGlow2027'
import {
  WONDERLIVET_2026_NOTICE_BLOCKS,
  WONDERLIVET_2026_NOTICES,
  WONDERLIVET_2026_TICKETS,
  createWonderlivet2026,
} from './wonderlivet2026'
import {
  BML_2026_ID,
  BML_2026_KEY,
  BML_SERIES,
  BUSAN_ROCK_2026_ID,
  BUSAN_ROCK_2026_KEY,
  BUSAN_ROCK_SERIES,
  CDF_2026_ID,
  CDF_2026_KEY,
  CDF_SERIES,
  FMS_2027_ID,
  FMS_2027_KEY,
  FMS_SERIES,
  GRAND_MINT_2026_ID,
  GRAND_MINT_2026_KEY,
  GRAND_MINT_SERIES,
  HERO_ROCK_2026_ID,
  HERO_ROCK_2026_KEY,
  HERO_ROCK_SERIES,
  HERO_ROCK_SEOUL_2026_ID,
  HERO_ROCK_SEOUL_2026_KEY,
  HERO_ROCK_SEOUL_SERIES,
  JUMF_2026_ID,
  JUMF_2026_KEY,
  JUMF_SERIES,
  LETS_ROCK_2026_ID,
  LETS_ROCK_2026_KEY,
  LETS_ROCK_SERIES,
  MISTLETOE_2026_ID,
  MISTLETOE_2026_KEY,
  MISTLETOE_SERIES,
  OUF_2026_ID,
  OUF_2026_KEY,
  OUF_SERIES,
  PENTAPORT_2026_ID,
  PENTAPORT_2026_KEY,
  PENTAPORT_2025_ID,
  PENTAPORT_2025_KEY,
  PENTAPORT_2027_ID,
  PENTAPORT_2027_KEY,
  PENTAPORT_SERIES,
  SJF_2026_ID,
  SJF_2026_KEY,
  SJF_2027_ID,
  SJF_2027_KEY,
  SJF_SERIES,
  THE_GLOW_2026_ID,
  THE_GLOW_2026_KEY,
  THE_GLOW_2027_ID,
  THE_GLOW_2027_KEY,
  THE_GLOW_SERIES,
  WONDERLIVET_2026_ID,
  WONDERLIVET_2026_KEY,
  WONDERLIVET_SERIES,
} from './ids'

/** A festival the admin maintains in the app (no admin UI: edit these files and push). */
export interface CatalogEntry {
  id: string
  /** Ids this festival had in older app versions (used when migrating saved data). */
  legacyIds: readonly string[]
  /** Festival code: the same every year (e.g. "herorock"). */
  series: string
  /** Yearly code: festival code + year (e.g. "herorock2026"). Prefixes the stage/performance/pin ids. */
  key: string
  create: () => Festival
  /** Things to know before going (admin). */
  notices: readonly string[]
  /** Topics drawn as a picture beside a speech-bubble box, above the plain notices on the info tab (admin). */
  noticeBlocks?: readonly NoticeBlock[]
  /** Line-up posters, shown on the timetable tab until the timetable is out (admin). */
  lineup: readonly LineupImage[]
  /** Official ticket sellers of this edition, shown as chips by the info tab's ticket title (admin). */
  tickets: readonly TicketSeller[]
  /**
   * Tabs not open yet (absent: all open). A new edition comes in with `['timetable', 'map']` until this year's are
   * out; the collection takes each out when it brings it in (COLLECT.md) — the line-up or the timetable opens the
   * timetable, this year's official map (the same layout as the app's, or redrawn) opens the map.
   */
  closedTabs?: readonly ClosableTab[]
  /**
   * When this edition last got new content (timetable, line-up, notices, map, pins), YYYY-MM-DD. Moving it
   * on puts a red dot on the festival for users who have it on their list (data/updates.ts) — bump it with every
   * such change (COLLECT.md).
   */
  updatedAt: string
}

export const CATALOG: readonly CatalogEntry[] = [
  {
    id: GRAND_MINT_2026_ID,
    legacyIds: [GRAND_MINT_2026_KEY],
    series: GRAND_MINT_SERIES,
    key: GRAND_MINT_2026_KEY,
    create: createGrandMint2026,
    notices: GRAND_MINT_2026_NOTICES,
    noticeBlocks: GRAND_MINT_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: GRAND_MINT_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: HERO_ROCK_2026_ID,
    legacyIds: [],
    series: HERO_ROCK_SERIES,
    key: HERO_ROCK_2026_KEY,
    create: createHeroRock2026,
    notices: HERO_ROCK_2026_NOTICES,
    noticeBlocks: HERO_ROCK_2026_NOTICE_BLOCKS,
    lineup: HERO_ROCK_2026_LINEUP,
    tickets: HERO_ROCK_2026_TICKETS,
    updatedAt: '2026-12-28',
  },
  {
    id: HERO_ROCK_SEOUL_2026_ID,
    legacyIds: [],
    series: HERO_ROCK_SEOUL_SERIES,
    key: HERO_ROCK_SEOUL_2026_KEY,
    create: createHeroRockSeoul2026,
    notices: HERO_ROCK_SEOUL_2026_NOTICES,
    noticeBlocks: HERO_ROCK_SEOUL_2026_NOTICE_BLOCKS,
    lineup: [],
    // past edition: ticket page not confirmed
    tickets: [],
    updatedAt: '2026-12-21',
  },
  {
    id: PENTAPORT_2026_ID,
    legacyIds: [],
    series: PENTAPORT_SERIES,
    key: PENTAPORT_2026_KEY,
    create: createPentaport2026,
    notices: PENTAPORT_2026_NOTICES,
    noticeBlocks: PENTAPORT_2026_NOTICE_BLOCKS,
    lineup: [],
    // The official site's ticket page was emptied after the festival: no seller confirmed yet.
    tickets: [],
    updatedAt: '2026-11-26',
  },
  {
    id: PENTAPORT_2027_ID,
    legacyIds: [],
    series: PENTAPORT_SERIES,
    key: PENTAPORT_2027_KEY,
    create: createPentaport2027,
    notices: PENTAPORT_2027_NOTICES,
    lineup: [],
    tickets: [],
    // only the dates are out (COLLECT.md: a new edition opens these when the line-up / this year's map come in)
    closedTabs: ['timetable', 'map'],
    updatedAt: '2026-11-08',
  },
  {
    id: PENTAPORT_2025_ID,
    legacyIds: [],
    series: PENTAPORT_SERIES,
    key: PENTAPORT_2025_KEY,
    create: createPentaport2025,
    notices: PENTAPORT_2025_NOTICES,
    noticeBlocks: PENTAPORT_2025_NOTICE_BLOCKS,
    lineup: [],
    tickets: [],
    updatedAt: '2026-11-04',
  },
  {
    id: JUMF_2026_ID,
    legacyIds: [],
    series: JUMF_SERIES,
    key: JUMF_2026_KEY,
    create: createJumf2026,
    notices: JUMF_2026_NOTICES,
    noticeBlocks: JUMF_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: JUMF_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: WONDERLIVET_2026_ID,
    legacyIds: [],
    series: WONDERLIVET_SERIES,
    key: WONDERLIVET_2026_KEY,
    create: createWonderlivet2026,
    notices: WONDERLIVET_2026_NOTICES,
    noticeBlocks: WONDERLIVET_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: WONDERLIVET_2026_TICKETS,
    updatedAt: '2026-12-01',
  },
  {
    id: MISTLETOE_2026_ID,
    legacyIds: [],
    series: MISTLETOE_SERIES,
    key: MISTLETOE_2026_KEY,
    create: createMistletoe2026,
    notices: MISTLETOE_2026_NOTICES,
    noticeBlocks: MISTLETOE_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: MISTLETOE_2026_TICKETS,
    updatedAt: '2026-11-27',
  },
  {
    id: OUF_2026_ID,
    legacyIds: [],
    series: OUF_SERIES,
    key: OUF_2026_KEY,
    create: createOuf2026,
    notices: OUF_2026_NOTICES,
    noticeBlocks: OUF_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: OUF_2026_TICKETS,
    updatedAt: '2026-12-18',
  },
  {
    id: CDF_2026_ID,
    legacyIds: [],
    series: CDF_SERIES,
    key: CDF_2026_KEY,
    create: createCdf2026,
    notices: CDF_2026_NOTICES,
    noticeBlocks: CDF_2026_NOTICE_BLOCKS,
    lineup: CDF_2026_LINEUP,
    tickets: CDF_2026_TICKETS,
    updatedAt: '2026-12-31',
  },
  {
    id: BML_2026_ID,
    legacyIds: [],
    series: BML_SERIES,
    key: BML_2026_KEY,
    create: createBml2026,
    notices: BML_2026_NOTICES,
    noticeBlocks: BML_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: BML_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: SJF_2027_ID,
    legacyIds: [],
    series: SJF_SERIES,
    key: SJF_2027_KEY,
    create: createSjf2027,
    notices: SJF_2027_NOTICES,
    lineup: [],
    tickets: SJF_2027_TICKETS,
    // only the dates and venue are out (COLLECT.md: a new edition opens these when the line-up / this year's map come in)
    closedTabs: ['timetable', 'map'],
    updatedAt: '2026-12-24',
  },
  {
    id: SJF_2026_ID,
    legacyIds: [],
    series: SJF_SERIES,
    key: SJF_2026_KEY,
    create: createSjf2026,
    notices: SJF_2026_NOTICES,
    noticeBlocks: SJF_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: SJF_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: LETS_ROCK_2026_ID,
    legacyIds: [],
    series: LETS_ROCK_SERIES,
    key: LETS_ROCK_2026_KEY,
    create: createLetsRock2026,
    notices: LETS_ROCK_2026_NOTICES,
    noticeBlocks: LETS_ROCK_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: LETS_ROCK_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: BUSAN_ROCK_2026_ID,
    legacyIds: [],
    series: BUSAN_ROCK_SERIES,
    key: BUSAN_ROCK_2026_KEY,
    create: createBusanRock2026,
    notices: BUSAN_ROCK_2026_NOTICES,
    noticeBlocks: BUSAN_ROCK_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: BUSAN_ROCK_2026_TICKETS,
    updatedAt: '2026-11-04',
  },
  {
    id: THE_GLOW_2027_ID,
    legacyIds: [],
    series: THE_GLOW_SERIES,
    key: THE_GLOW_2027_KEY,
    create: createTheGlow2027,
    notices: THE_GLOW_2027_NOTICES,
    lineup: [],
    // Melon Ticket is named as the seller, but its page is not out yet
    tickets: [],
    // only the dates and venue are out (COLLECT.md: a new edition opens these when the line-up / this year's map come in)
    closedTabs: ['timetable', 'map'],
    updatedAt: '2027-01-01',
  },
  {
    id: THE_GLOW_2026_ID,
    legacyIds: [],
    series: THE_GLOW_SERIES,
    key: THE_GLOW_2026_KEY,
    create: createTheGlow2026,
    notices: THE_GLOW_2026_NOTICES,
    noticeBlocks: THE_GLOW_2026_NOTICE_BLOCKS,
    lineup: [],
    tickets: THE_GLOW_2026_TICKETS,
    updatedAt: '2026-11-08',
  },
  {
    id: FMS_2027_ID,
    legacyIds: [],
    series: FMS_SERIES,
    key: FMS_2027_KEY,
    create: createFms2027,
    notices: FMS_2027_NOTICES,
    noticeBlocks: FMS_2027_NOTICE_BLOCKS,
    lineup: FMS_2027_LINEUP,
    tickets: FMS_2027_TICKETS,
    updatedAt: '2026-12-30',
  },
]

export const catalogEntry = (festivalId: string): CatalogEntry | undefined => CATALOG.find((e) => e.id === festivalId)

export const catalogEntryForLegacyId = (legacyId: string): CatalogEntry | undefined =>
  CATALOG.find((e) => e.id === legacyId || e.legacyIds.includes(legacyId))

/** A catalog festival's illustrated map, found through its festival code (shared by every year). */
export const festivalMapFor = (festivalId: string): FestivalMap | null => {
  const entry = catalogEntry(festivalId)
  return entry ? seriesMapFor(entry.series) : null
}
