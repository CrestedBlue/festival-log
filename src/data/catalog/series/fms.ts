import fmsArt from '../../../assets/art/fms.webp'
import fmsMark from '../../../assets/mark/fms.webp'
import { FMS_SERIES as CODE } from '../ids'
import { bigMapPins, type Place, type StationPlace } from './bigMapPins'
import type { FestivalSeries } from './types'

/**
 * FIRST MUSIC STATION (퍼스트 뮤직 스테이션, FMS): an indoor festival at the end of January at KINTEX in Goyang, first
 * held in 2026. The 2027 directions name the second exhibition centre; the halls are not out yet, and neither is its
 * festival map, so the app shows the KINTEX area map (scripts/map/layers/wonderlivet/) with the venue and stations.
 */
const VENUE: Place = { id: 'zone-venue', name: '킨텍스 제2전시장 · 공연장', caption: '킨텍스 제2전시장', kind: 'stage', detail: '손목밴드 부스에서 손목밴드를 착용하고 입장' }
const STATIONS: Record<string, StationPlace> = {
  kintex: { id: 'zone-kintex-station', name: '킨텍스역 (GTX-A)', kind: 'etc', detail: '4·5번 출구 · 행사장까지 직선 약 500 m', station: '킨텍스역', line: 'GTX-A' },
  daehwa: { id: 'zone-daehwa-station', name: '대화역 (3호선)', kind: 'etc', detail: '3번 출구 · 행사장까지 직선 약 1.3 km', station: '대화역', line: '3호선' },
}

export const FMS: FestivalSeries = {
  code: CODE,
  name: '퍼스트 뮤직 스테이션',
  latinName: 'First Music Station',
  venue: { name: '킨텍스 제2전시장', lat: 37.664738, lng: 126.74187 },
  pins: () => bigMapPins(CODE, VENUE, STATIONS),
  // The official account's 1st and 2nd line-up posts and the NOL ticket page were read on 2026-12-22.
  sources: [{ method: '인스타', value: '@firstmusicstation', lastScrapedPostDate: '2026-12-29' }],
  // The 2027 poster's red for the main color; the title picture is its white lettering on that red
  // (scripts/art/build-fms.mjs). No stages until the timetable is out (2027-01-04).
  theme: { accent: '#a80a35', art: fmsArt, mark: fmsMark, stages: {} },
}
