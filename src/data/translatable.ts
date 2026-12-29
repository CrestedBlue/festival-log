import { seriesMapFor } from '../features/map/festivalMaps'
import type { CatalogEntry } from './catalog'
import { latinArtist } from './catalog/artists'
import { bodyLines } from './catalog/noticeBlock'
import { isTranslatedLabel } from './localize'
import type { Festival } from './schema'
import { translationKey } from '../i18n'
import { venueWithoutHalls } from '../lib/mapSearch'

const inKorean = (texts: readonly (string | undefined)[]): string[] => [...new Set(texts.flatMap((text) => (text && /[가-힣]/.test(translationKey(text)) ? [translationKey(text)] : [])))]

/** The names an edition shows: its venue, notices' topics, timetable entries without a Latin name, pins, places on the map and ticket sellers. */
export const namesOf = (entry: CatalogEntry, festival: Festival): string[] =>
  inKorean([
    venueWithoutHalls(festival.venue.name),
    ...(entry.noticeBlocks ?? []).map((block) => block.title),
    ...festival.performances.map((p) => p.artist).filter((artist) => !latinArtist(artist)),
    ...festival.pins.flatMap((pin) => [pin.name, pin.group, pin.caption]),
    ...(seriesMapFor(entry.series)?.labels ?? []).filter(isTranslatedLabel).flatMap((label) => [label.text, ...(label.badges ?? []).map((b) => b.text)]),
    ...entry.tickets.map((seller) => seller.name),
  ])

/** Everything of an edition that is looked up in the app's language (localize.ts), as it stands in Korean. */
export const translatableTexts = (entry: CatalogEntry, festival: Festival): string[] =>
  inKorean([
    ...namesOf(entry, festival),
    ...entry.notices.flatMap((notice) => notice.split('\n')),
    ...(entry.noticeBlocks ?? []).flatMap(bodyLines),
    ...festival.pins.map((pin) => pin.detail),
    seriesMapFor(entry.series)?.attribution,
  ])
