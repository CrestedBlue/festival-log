// The big area map of the Seoul Hero Rock Festival (layer 1 only — no site map drawn yet): 문화비축기지 in Mapo,
// origin at its middle, out to 월드컵경기장역 (6호선).
// Inside the OSM extract (OSM API, 2026-12-21: 37.561–37.578 N, 126.882–126.906 E).
import { makeFrame } from '../lib/frame.mjs'
import { CACHE, OSM_JSON } from './paths.mjs'

export const bigFrame = makeFrame({
  lat0: 37.5716, lng0: 126.8945, ppm: 2, name: 'big',
  box: { west: -700, east: 900, south: -1100, north: 700 },
  tileBox: { south: 37.561, west: 126.882, north: 37.578, east: 126.906 },
  cache: CACHE, osmJson: OSM_JSON,
})
