// The mistletoe map for the app (lib/big-app.mjs): the big area map alone, with the club and the stations as icons,
// the stations' names, the universities and the hospital around it, and bus stops.
//   node scripts/map/layers/mistletoe/app.mjs   (after big-layer1.mjs) → src/assets/maps/mistletoe/*, src/assets/maps/mistletoe.json
import { bigFrame } from './frame.mjs'
import { STATIONS } from './stations.mjs'
import { VENUE } from './venue.mjs'
import { OUT, ROOT } from './paths.mjs'
import { writeBigOnlyAppMap } from '../lib/big-app.mjs'

await writeBigOnlyAppMap({ root: ROOT, code: 'mistletoe', frame: bigFrame, out: OUT, venue: VENUE, stations: STATIONS,
  // [name, OSM ways or relations]. The two campuses are named on a part of them inside the map (their whole outlines
  // centre beyond it): Yonsei on its main field, Ewha on its campus complex.
  landmarks: [
    ['연세대학교', ['205583613']], ['이화여자대학교', ['349149573']], ['세브란스병원', ['369559505']], ['서강대학교', ['224132976']],
  ],
  openOn: ['sinchon'],
  attribution: '지도: mistletoe 공연장(201P)을 표시함 · 지형: © OpenStreetMap 기여자',
})
