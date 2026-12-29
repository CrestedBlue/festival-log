import heroRockArt from '../../../assets/art/herorock.webp'
import heroRockMark from '../../../assets/mark/herorock.webp'
import { HERO_ROCK_SEOUL_SERIES as CODE } from '../ids'
import { bigMapPins, type Place, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

/**
 * Hero Rock Festival Seoul (April, with Tree Hundred in 2026), at 문화비축기지 in Mapo. Another venue than Incheon's, so
 * its own festival code; the same organiser, account and design. On its own big area map
 * (scripts/map/layers/herorockseoul/); the official site map is not drawn yet. Distances are straight lines.
 */
const VENUE = { name: '문화비축기지', lat: 37.5716, lng: 126.8953 }
const PARK: Place = { id: 'zone-venue', name: VENUE.name, caption: '문화비축기지', kind: 'stage', detail: '서울 마포구 증산로 87' }
const STATIONS: Record<string, StationPlace> = {
  worldCup: {
    id: 'zone-world-cup-stadium-station', name: '월드컵경기장역 (6호선)', group: '가까운 역', detail: '행사장까지 직선 약 400 m',
    kind: 'etc', station: '월드컵경기장역', line: '6호선',
  },
}

export const HERO_ROCK_SEOUL: FestivalSeries = {
  code: CODE,
  name: '히어로 락 페스티벌 - 서울',
  latinName: 'Hero Rock Festival - Seoul',
  venue: VENUE,
  pins: () => bigMapPins(CODE, PARK, STATIONS),
  // Shared with Incheon; the April 2026 timetable post (2026-04-12) was read on 2026-12-21.
  sources: [{ method: '인스타', value: '@herorockfestival', lastScrapedPostDate: '2026-12-29' }],
  // Incheon's bronze and logo. Stage colors are the April timetable's headings (blue, blue, green, pink), the two blue
  // ones told apart.
  theme: {
    accent: '#7d5a1c',
    art: heroRockArt,
    mark: heroRockMark,
    stages: {
      cuervo: { color: '#1f6fc0', icon: 'star' },
      nutra: { color: '#12808f', icon: 'bolt' },
      tree: { color: '#1e8a4c', icon: 'leaf' },
      queen: { color: '#c2548e', icon: 'sunset' },
    },
  },
}
