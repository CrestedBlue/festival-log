import heroRockArt from '../../../assets/art/herorock.webp'
import heroRockMark from '../../../assets/mark/herorock.webp'
import { RANK } from '../../../features/map/pinGroups'
import type { Pin } from '../../schema'
import { HERO_ROCK_SERIES as CODE } from '../ids'
import { stationPins, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

// The map (scripts/map/layers/herorock/map.mjs) lays the official 2026 festival map (Instagram, 2026-12-15) onto the
// halls of 송도컨벤시아 and names the stages, so the stages are not listed as pins. The pins are where the festival map's
// icons are (a flat plan, not to scale: within some metres); the coordinates come from the map script (it prints them;
// check image preview-venue.jpg). The stations and their numbered exits come from the map (OpenStreetMap). Which exit to
// take is not announced by the festival. Distances are straight lines from the venue.
type Place = Omit<Pin, 'id' | 'lat' | 'lng'>
const at = (key: string, place: Place, lat: number, lng: number): Pin => ({ id: `${CODE}-${key}`, ...place, lat, lng })
const BAR: Place = { name: '주류 부스', group: '주류 부스', kind: 'food', mapIcon: 'bar' }
const FOOD_REST: Place = { name: '푸드&휴식공간', group: '휴식공간', kind: 'eating' }
const SMOKING: Place = { name: '흡연구역 (대략)', group: '흡연구역', kind: 'smoking' }
const RESTROOM: Place = { name: '화장실', group: '화장실', kind: 'toilet' }

const PINS: readonly Pin[] = [
  at('ticket', { name: '티켓존', kind: 'wristband', mapIcon: 'ticket', rank: RANK.entrance, detail: '금 10:30 · 토·일 9:30 · 현장판매부스·초대권 부스' }, 37.388937, 126.64776),
  at('gate', { name: '입장 게이트', kind: 'etc', mapIcon: 'gate', rank: RANK.entrance, detail: '금 11:00 · 토·일 10:00' }, 37.389283, 126.647027),
  at('lockers', { name: '물품보관소', kind: 'luggage', detail: '티켓부스 왼편 2층' }, 37.388821, 126.648012),
  at('info', { name: '안내·분실물센터', kind: 'info', detail: 'F&B 부스 줄' }, 37.388828, 126.646249),
  at('medical', { name: '의료부스', kind: 'firstaid', detail: 'FOH 뒤 부스 줄' }, 37.388756, 126.646795),
  at('md', { name: '오피셜 MD', kind: 'shop', detail: 'FOH 뒤편' }, 37.388993, 126.647018),
  at('artist-zone', { name: 'HERO 아티스트존', kind: 'artist', detail: '아티스트별 MD·프로그램 · 운영 여부 상이' }, 37.38892, 126.646949),
  at('photo', { name: '포토부스', kind: 'photo', detail: 'FOH 뒤 부스 줄' }, 37.388848, 126.646881),
  at('water', { name: '워터바', kind: 'water', mapIcon: 'waterBar', detail: '깃발러 이벤트 생수 교환' }, 37.388663, 126.646518),
  at('bar-front', { ...BAR, detail: 'FOH 뒤 부스 줄' }, 37.388681, 126.646724),
  at('bar-back', { ...BAR, detail: 'F&B 부스 줄 · 성인인증 손목밴드 필요' }, 37.389296, 126.646689),
  at('coffee', { name: '커피·음료', kind: 'food', detail: 'F&B 부스 줄' }, 37.389213, 126.646612),
  at('fnb', { name: 'F&B 존', kind: 'food', detail: '카드·현금' }, 37.389067, 126.646474),
  at('rest-centre', { ...FOOD_REST, detail: '공연장 가운데' }, 37.389107, 126.646835),
  at('rest-side', { ...FOOD_REST, detail: '공연장 옆' }, 37.388507, 126.6466),
  at('rest-lobby', { name: '로비 휴식공간', group: '휴식공간', kind: 'etc', detail: '음식물 섭취 불가 · 음료 반입 가능' }, 37.389283, 126.647325),
  at('rest-hero', { name: '히어로 휴식공간', group: '휴식공간', kind: 'etc', detail: '스크린 관람 · 음식물·음료 반입 불가(생수 가능)' }, 37.389739, 126.646255),
  at('smoking-north', { ...SMOKING, detail: '로비 북동쪽 바깥' }, 37.388955, 126.648214),
  at('smoking-west', { ...SMOKING, detail: '히어로 휴식공간 쪽 바깥' }, 37.389804, 126.64582),
  at('restroom-north', { ...RESTROOM, detail: '공연장 로비 쪽' }, 37.389018, 126.647359),
  at('restroom-gate', { ...RESTROOM, detail: '입장 게이트 옆' }, 37.389173, 126.647098),
  at('restroom-east', { ...RESTROOM, detail: '무대 가까운 안쪽 벽' }, 37.388416, 126.646881),
  at('restroom-west', { ...RESTROOM, detail: 'F&B 쪽 안쪽 벽' }, 37.388699, 126.646407),
]

const station = (id: string, name: string, distance: string): StationPlace => ({
  id, name: `${name} (인천 1호선)`, group: '가까운 역', detail: `행사장까지 직선 약 ${distance}`, kind: 'etc', station: name, line: '인천 1호선',
})
const STATIONS: Record<string, StationPlace> = {
  incheonUniv: station('zone-incheon-univ-station', '인천대입구역', '700 m'),
  centralPark: station('zone-central-park-station', '센트럴파크역', '1.2 km'),
  knowledgeInfo: station('zone-knowledge-info-station', '지식정보단지역', '1.2 km'),
}

/** Hero Rock Festival Incheon at Songdo Convensia (exhibition halls 1–4), on its venue map over the big area map. */
export const HERO_ROCK: FestivalSeries = {
  code: CODE,
  name: '히어로 락 페스티벌 - 인천',
  latinName: 'Hero Rock Festival - Incheon',
  venue: { name: '송도컨벤시아', lat: 37.388776, lng: 126.646738 },
  pins: () => [...PINS, ...stationPins(CODE, STATIONS)],
  // 2026 data came from Melon Ticket and a poster the user sent. The newest 12 posts were read on 2026-10-27: the 2nd line-up (10/26) and the ticket posts; the rest are artist clips (10/27's too, read 2026-10-29).
  sources: [{ method: '인스타', value: '@herorockfestival', lastScrapedPostDate: '2026-12-29' }],
  // From its Instagram and the 2026 poster (2026-10-21): bronze gold from the logo and dates, the logo on a black
  // circle as on the profile picture (scripts/art/build-herorock.mjs). Stage colours from the 2026 timetable (blue
  // CONDITION, pink MOONBEAR, deepened to carry white); icons from the poster's motifs (star; the moon, for MOONBEAR, as
  // the nearest shape there is) — chosen here, for the user to confirm (TODO, 디자인).
  theme: {
    accent: '#7d5a1c',
    art: heroRockArt,
    mark: heroRockMark,
    stages: {
      condition: { color: '#2f6fb5', icon: 'star' },
      moonbear: { color: '#c25a78', icon: 'sunset' },
    },
  },
}
