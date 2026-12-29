import mistletoeArt from '../../../assets/art/mistletoe.webp'
import mistletoeMark from '../../../assets/mark/mistletoe.webp'
import { MISTLETOE_SERIES as CODE } from '../ids'
import { bigMapPins, type Place, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

/**
 * mistletoe: a Christmas live gig at 201P (201punks), a small club in the basement of 창천동 52-56 by Sinchon station
 * (2026-12-05, two sets). On its own big area map (scripts/map/layers/mistletoe/, the user 2026-12-04: "지도
 * 새로그리기" — it was the plain tile map): the club's building (OpenStreetMap "201punks", 연세로7안길) and the stations
 * around it with their numbered exits. Distances are straight lines from the club.
 */
const VENUE = { name: '201P (신촌 201punks)', lat: 37.5580433, lng: 126.9358068 }
const CLUB: Place = { id: 'zone-venue', name: VENUE.name, caption: '201P', kind: 'stage', detail: '창천동 52-56 지하 1층 · 주차 어려움' }
const NEAR_STATIONS = '가까운 역'
// `exitsAs`: what its exits are listed under — the two 신촌역 are different stations ("경의중앙선 신촌역 1번 출구")
const station = (id: string, name: string, line: string, distance: string, exitsAs = name): StationPlace => ({
  id, name: `${name} (${line})`, group: NEAR_STATIONS, detail: `공연장까지 직선 약 ${distance}`, kind: 'etc', station: exitsAs, line,
})
const STATIONS: Record<string, StationPlace> = {
  sinchon: station('zone-sinchon-station', '신촌역', '2호선', '330 m'),
  sinchonGyeongui: station('zone-sinchon-gyeongui-station', '신촌역', '경의중앙선', '630 m', '경의중앙선 신촌역'),
  ewha: station('zone-ewha-station', '이대역', '2호선', '900 m'),
}

export const MISTLETOE: FestivalSeries = {
  code: CODE,
  name: 'mistletoe',
  latinName: 'mistletoe',
  venue: VENUE,
  pins: () => bigMapPins(CODE, CLUB, STATIONS),
  // The ticket page (201p.me/39/?idx=399, read 2026-11-27) is the only source. No Instagram: the @201punks that
  // OpenStreetMap lists does not exist (checked 2026-11-27), so none is shown.
  sources: [
    { method: '공홈', value: 'https://201p.me/39/?idx=399', lastScrapedPostDate: '2026-11-27' },
  ],
  // From the 2026 poster (scripts/art/build-mistletoe.mjs): its red lettering on a cream circle, the red deepened for
  // the main color (cream text on it). The one stage is the club, in the poster's pine green.
  theme: {
    accent: '#c41a22',
    art: mistletoeArt,
    mark: mistletoeMark,
    stages: { club: { color: '#2f6b3a', icon: 'star' } },
  },
}
