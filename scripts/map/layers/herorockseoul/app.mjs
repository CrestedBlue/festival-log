// The Seoul Hero Rock map for the app (lib/big-app.mjs): the big area map alone, with 문화비축기지 and the station as
// icons, the station's name, the stadium beside it, and bus stops.
//   node scripts/map/layers/herorockseoul/app.mjs   (after big-layer1.mjs) → src/assets/maps/herorockseoul/*, .json
import { bigFrame } from './frame.mjs'
import { STATIONS } from './stations.mjs'
import { VENUE } from './venue.mjs'
import { OUT, ROOT } from './paths.mjs'
import { writeBigOnlyAppMap } from '../lib/big-app.mjs'

await writeBigOnlyAppMap({ root: ROOT, code: 'herorockseoul', frame: bigFrame, out: OUT, venue: VENUE, stations: STATIONS,
  // [name, OSM ways or relations]
  landmarks: [['서울월드컵경기장', ['168102974']]],
  openOn: ['worldCup'],
  attribution: '지도: 히어로 락 페스티벌 공연장(문화비축기지)을 표시함 · 지형: © OpenStreetMap 기여자',
})
