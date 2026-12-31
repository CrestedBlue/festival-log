import cdfArt from '../../../assets/art/cdf.webp'
import cdfMark from '../../../assets/mark/cdf.webp'
import { RANK } from '../../../features/map/pinGroups'
import type { Pin } from '../../schema'
import { CDF_SERIES as CODE } from '../ids'
import { stationPins, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

/**
 * COUNTDOWN FANTASY (카운트다운 판타지): Mint Paper's band festival on New Year's Eve, from the afternoon of 31 December
 * until dawn on 1 January, indoors at KINTEX in Goyang — halls 6–10 of the second exhibition centre (2026-2027; the first posters said
 * halls 7·8, posts from 2026-11-24 said 6–9, and the final line-up poster and posts since 2026-12-01 say "KINTEX HALL 6,7,8,9,10").
 * The map (scripts/map/layers/cdf/map.mjs) lays the official 2026-2027 festival map (Instagram, 2026-12-08) onto the
 * real halls of the same building as Wonderlivet (that map's halls.mjs) and names the stages, so the stages are not
 * listed as pins. The pins are where the festival map's icons are (it is a flat plan, not to scale: within some metres);
 * the coordinates come from the map script (it prints them; check image preview-venue.jpg). The stations of the
 * directions and their numbered exits come from the map (OpenStreetMap).
 */
type Place = Omit<Pin, 'id' | 'lat' | 'lng'>
const at = (key: string, place: Place, lat: number, lng: number): Pin => ({ id: `${CODE}-${key}`, ...place, lat, lng })
const GATE: Place = { name: '게이트', kind: 'etc', mapIcon: 'gate', rank: RANK.entrance }
const BAR: Place = { name: '주류 부스', group: '주류 부스', kind: 'food', mapIcon: 'bar' }
const PHOTO: Place = { name: '포토존', group: '포토존', kind: 'photo' }
const MEDICAL: Place = { name: '의료부스', group: '의료부스', kind: 'firstaid' }
const RESTROOM: Place = { name: '화장실', group: '화장실', kind: 'toilet' }

const PINS: readonly Pin[] = [
  at('gate-6', { ...GATE, name: '6홀 입구', detail: '티켓부스·물품보관소가 있는 6홀' }, 37.665646, 126.744055),
  at('wristband', { name: '티켓부스', kind: 'wristband', rank: RANK.entrance, detail: '6홀 · 12:30–05:30 · 티켓 확인 후 손목밴드 착용' }, 37.665433, 126.743975),
  at('gate-7b', { ...GATE, name: '7B 게이트', detail: '1층 · WHITEMOON LOUNGE, VIVID PLANET 27 일반 입장' }, 37.664657, 126.742879),
  at('gate-8a', { ...GATE, name: '8A 게이트', detail: 'VIVID PLANET 27 · 우선입장 2층 · 첫 무대 뒤 1층도 열림' }, 37.663885, 126.742333),
  at('gate-10a', { ...GATE, name: '10A 게이트', detail: '1층 · 푸드존 · STATION STARDUST 일반 입장은 이 홀을 통과' }, 37.665498, 126.741501),
  at('gate-9b', { ...GATE, name: '9B 게이트', detail: 'STATION STARDUST · 우선입장 2층 · 첫 무대 뒤 1층도 열림' }, 37.66449, 126.74077),
  at('info', { name: '인포메이션', kind: 'info', detail: '6홀 앞 로비 · 13:00부터 · 현장 판매, 분실물 접수' }, 37.665386, 126.743655),
  at('lockers', { name: '물품보관소', kind: 'luggage', detail: '6홀 · 12:30–05:30 · 보관료 5,000원, 재보관 1,000원' }, 37.66529, 126.743873),
  at('medical-7b', { ...MEDICAL, detail: '7B홀' }, 37.664475, 126.742974),
  at('medical-9', { ...MEDICAL, detail: '9홀 · STATION STARDUST 쪽' }, 37.665255, 126.740206),
  at('fnb', { name: '식음료 부스', kind: 'food', detail: '10A홀 · 12:30–03:00' }, 37.665913, 126.7406),
  at('eating', { name: '취식존', kind: 'eating', detail: '10A홀 · 음식은 지정 구역에서만, 스테이지 반입 불가' }, 37.665507, 126.740959),
  at('bar-7a', { ...BAR, detail: '7A홀' }, 37.664728, 126.74335),
  at('bar-8', { ...BAR, detail: '8홀' }, 37.664039, 126.743056),
  at('bar-10a', { ...BAR, detail: '10A홀' }, 37.665732, 126.741222),
  at('bar-9', { ...BAR, detail: '9홀' }, 37.66534, 126.740284),
  at('contents', { name: '콘텐츠존', kind: 'etc', mapIcon: 'promotionBooth', detail: '7B홀 · 13:20–05:00 · 사전 접수 13:20부터' }, 37.66439, 126.743724),
  at('mint-shop', { name: '민트샵', kind: 'shop', detail: '7B홀 · 13:20–05:00 · 공식 MD, 아티스트 MD' }, 37.664215, 126.7436),
  at('art-zone', { name: '아트존', kind: 'vinyl', detail: '7B홀 · 바이닐·액세서리' }, 37.664144, 126.743549),
  at('artist-booth', { name: '아티스트 부스', kind: 'artist', detail: '7B홀 · 아티스트·레이블 부스, 운영 시간은 부스별 상이' }, 37.664038, 126.743473),
  at('photo-7b-west', { ...PHOTO, detail: '7B홀' }, 37.664509, 126.743455),
  at('photo-7b-east', { ...PHOTO, detail: '7B홀' }, 37.664178, 126.743155),
  at('photo-10a', { ...PHOTO, detail: '10A홀' }, 37.665691, 126.741362),
  at('sleep', { name: '슬립존', kind: 'etc', detail: '8홀 · 13:20–04:30' }, 37.663898, 126.743373),
  at('smoking', { name: '흡연 구역 (대략)', kind: 'smoking', detail: '8홀과 9홀 사이 로비 끝 바깥' }, 37.663312, 126.741746),
  at('restroom-6', { ...RESTROOM, detail: '6홀 안' }, 37.665267, 126.744403),
  at('restroom-7a', { ...RESTROOM, detail: '7A홀' }, 37.665094, 126.743246),
  at('restroom-7b', { ...RESTROOM, detail: '7B홀' }, 37.664385, 126.74274),
  at('restroom-8-north', { ...RESTROOM, detail: '8홀' }, 37.663616, 126.743172),
  at('restroom-8-west', { ...RESTROOM, detail: '8홀 · 로비 쪽' }, 37.664114, 126.742547),
  at('restroom-8-east', { ...RESTROOM, detail: '8홀 · 로비 쪽' }, 37.663382, 126.742024),
  at('restroom-10a-north', { ...RESTROOM, detail: '10A홀' }, 37.66522, 126.741313),
  at('restroom-10a-south', { ...RESTROOM, detail: '10A홀' }, 37.665468, 126.740403),
  at('restroom-9-west', { ...RESTROOM, detail: '9홀 · 로비 쪽' }, 37.664908, 126.74108),
  at('restroom-9-east', { ...RESTROOM, detail: '9홀 · 로비 쪽' }, 37.664059, 126.740303),
  at('restroom-9-south', { ...RESTROOM, detail: '9홀' }, 37.665073, 126.740037),
]

const STATIONS: Record<string, StationPlace> = {
  kintex: { id: 'zone-kintex-station', name: '킨텍스역 (GTX-A)', kind: 'etc', detail: '행사장까지 직선 약 500 m', station: '킨텍스역', line: 'GTX-A' },
  daehwa: { id: 'zone-daehwa-station', name: '대화역 (3호선)', kind: 'etc', detail: '행사장까지 직선 약 1.3 km', station: '대화역', line: '3호선' },
}

export const CDF: FestivalSeries = {
  code: CODE,
  name: '카운트다운 판타지',
  latinName: 'Countdown Fantasy',
  venue: { name: '킨텍스 제2전시장 6·7·8·9·10홀', lat: 37.664738, lng: 126.74187 },
  pins: () => [...PINS, ...stationPins(CODE, STATIONS)],
  // Every 2026-2027 post up to the show-times post of 2026-10-21 was read (2026-10-28); the ones before 9/22 are the
  // last edition's. The 10/29 posts (group tickets, sponsor and MD calls; read 2026-10-30) add nothing for visitors.
  // The 11/26 post (priority-entry tickets: VIVID PLANET 27 in hall 8, STATION STARDUST in hall 9) was read 2026-11-27.
  sources: [{ method: '인스타', value: '@countdownfantasy', lastScrapedPostDate: '2027-01-01' }],
  // From the 2026-2027 line-up poster (2026-10-28): its logo on the night sky, lifted onto a night-blue circle
  // (scripts/art/build-cdf.mjs), and the poster's neon green darkened for the main color (cream text on it).
  // Stage colors are the 2026-2027 timetable's (cyan, orange, white, neon green), darkened so light text reads on them;
  // icons: a star (stardust), the radar's orbit (planet), the half disc (moon), a dot — waiting for the user's look.
  theme: {
    accent: '#17762a',
    art: cdfArt,
    mark: cdfMark,
    stages: {
      station: { color: '#0b7f8c', icon: 'star' },
      vivid: { color: '#d6480a', icon: 'radar' },
      whitemoon: { color: '#6a6f7d', icon: 'sunset' },
      contents: { color: '#1c8a31', icon: 'dot' },
    },
  },
}
