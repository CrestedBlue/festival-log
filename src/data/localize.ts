import { language, tr } from '../i18n'
import { venueWithoutHalls } from '../lib/mapSearch'
import type { FestivalMap, MapLabel } from '../features/map/festivalMaps'
import { catalogEntry } from './catalog'
import { latinArtist } from './catalog/artists'
import { bodyLines, type NoticeBlock } from './catalog/noticeBlock'
import { SERIES } from './catalog/series'
import type { Festival, Pin } from './schema'

/*
 * The catalog in the app's language. Festivals and artists go by their own names in Latin letters (the user,
 * 2026-12-29); stages and bus stops stay as they are written at the place; the rest is looked up text by text
 * (i18n `tr`).
 */

export const localizeNotice = (notice: string): string => notice.split('\n').map(tr).join('\n')

/** The title that opens the first line is dropped before looking the line up: it is already on the row (bodyLines). */
export const localizeBlock = (block: NoticeBlock): NoticeBlock =>
  language === 'ko' ? block : { ...block, title: tr(block.title), lines: bodyLines(block).map(tr) }

const localizePin = (pin: Pin): Pin => ({
  ...pin,
  name: tr(pin.name),
  ...(pin.group && { group: tr(pin.group) }),
  ...(pin.detail && { detail: tr(pin.detail) }),
  ...(pin.caption && { caption: tr(pin.caption) }),
})

/** Bus stops and stages keep the name on their sign. */
export const isTranslatedLabel = (label: MapLabel): boolean => label.kind !== 'bus' && label.kind !== 'stage'

const localizeLabel = (label: MapLabel): MapLabel => {
  if (!isTranslatedLabel(label)) return label
  return { ...label, text: tr(label.text), ...(label.badges && { badges: label.badges.map((b) => ({ ...b, text: tr(b.text) })) }) }
}

/** One localized copy of each: the map and the lists compare them by identity. */
function once<T extends object>(localize: (value: T) => T): (value: T) => T {
  const done = new WeakMap<T, T>()
  return (value) => {
    if (language === 'ko') return value
    const known = done.get(value)
    if (known) return known
    const localized = localize(value)
    done.set(value, localized)
    return localized
  }
}

/** An artist by its Latin name; what else is on a timetable (a signing, a contest) is translated. */
export const localizeArtist = (artist: string): string => (language === 'ko' ? artist : (latinArtist(artist) ?? tr(artist)))

/** "2026 부산국제록페스티벌" → "Busan International Rock Festival 2026"; a name without Korean letters stays. */
function localizeFestivalName({ id, name }: Festival): string {
  const series = SERIES[catalogEntry(id)?.series ?? '']
  if (!series || !/[가-힣]/.test(name)) return name
  return [series.latinName, ...(name.match(/\d{4}(?:-\d{4})?/) ?? [])].join(' ')
}

export const localizeFestival = once(
  (festival: Festival): Festival => ({
    ...festival,
    name: localizeFestivalName(festival),
    // the hall numbers go: the lists and the info tab leave them out in Korean too
    venue: { ...festival.venue, name: tr(venueWithoutHalls(festival.venue.name)) },
    performances: festival.performances.map((p) => ({ ...p, artist: localizeArtist(p.artist) })),
    pins: festival.pins.map(localizePin),
  }),
)

export const localizeMap = once((map: FestivalMap): FestivalMap => ({ ...map, attribution: tr(map.attribution), labels: map.labels.map(localizeLabel) }))
