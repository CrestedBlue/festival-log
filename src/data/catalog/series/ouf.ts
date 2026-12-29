import oufArt from '../../../assets/art/ouf.webp'
import oufMark from '../../../assets/mark/ouf.webp'
import { OUF_SERIES as CODE } from '../ids'
import { bigMapPins, type Place, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

/**
 * OUF (원유니버스페스티벌): two days at Paradise City on Yeongjong island, Incheon (2026-07-25/26; the festival's
 * 7/18 timetable post and Festival Life name the place — the June poster's 서울 문화비축기지 was dropped). On its own big
 * area map (scripts/map/layers/ouf/): the resort (OpenStreetMap area "파라다이스시티") and the two stations around it
 * with their numbered exits. Where the stage stands inside the resort is not announced, so the venue pin is the
 * resort's middle. Distances are straight lines from it.
 */
const VENUE = { name: '파라다이스시티', lat: 37.4375, lng: 126.4562 }
const RESORT: Place = { id: 'zone-venue', name: VENUE.name, caption: '파라다이스시티', kind: 'stage', detail: '인천 중구 영종해안남로321번길 186' }
const NEAR_STATIONS = '가까운 역'
const station = (id: string, name: string, line: string, distance: string): StationPlace => ({
  id, name: `${name} (${line})`, group: NEAR_STATIONS, detail: `행사장까지 직선 약 ${distance}`, kind: 'etc', station: name, line,
})
const STATIONS: Record<string, StationPlace> = {
  paradiseCity: station('zone-paradise-city-station', '파라다이스시티역', '인천공항 자기부상철도', '350 m'),
  airportT1: station('zone-airport-t1-station', '인천공항1터미널역', '공항철도', '1.1 km'),
}

export const OUF: FestivalSeries = {
  code: CODE,
  name: '원유니버스페스티벌',
  latinName: 'One Universe Festival',
  venue: VENUE,
  pins: () => bigMapPins(CODE, RESORT, STATIONS),
  // The official Instagram (read 2026-12-17: the 7/18 timetable post; the profile says "See you Next year!", no 2027 date yet).
  sources: [{ method: '인스타', value: '@oneuniversefestival', lastScrapedPostDate: '2026-12-29' }],
  // The poster's blue (scripts/art/build-ouf.mjs); one stage.
  theme: {
    accent: '#2647bb',
    art: oufArt,
    mark: oufMark,
    stages: { main: { color: '#2647bb', icon: 'star' } },
  },
}
