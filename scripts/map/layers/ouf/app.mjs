// The OUF map for the app (lib/big-app.mjs): the big area map alone, with Paradise City and the two stations as icons,
// the stations' names, the two big buildings by them, and bus stops.
//   node scripts/map/layers/ouf/app.mjs   (after big-layer1.mjs) → src/assets/maps/ouf/*, src/assets/maps/ouf.json
import { bigFrame } from './frame.mjs'
import { STATIONS } from './stations.mjs'
import { VENUE } from './venue.mjs'
import { OUT, ROOT } from './paths.mjs'
import { writeBigOnlyAppMap } from '../lib/big-app.mjs'

await writeBigOnlyAppMap({ root: ROOT, code: 'ouf', frame: bigFrame, out: OUT, venue: VENUE, stations: STATIONS,
  // [name, OSM ways or relations]
  landmarks: [['인천국제공항 제1여객터미널', ['3917466']], ['그랜드 하얏트 인천', ['447703436']]],
  openOn: ['paradiseCity'],
  attribution: '지도: 원유니버스페스티벌 공연장(파라다이스시티)을 표시함 · 지형: © OpenStreetMap 기여자',
})
