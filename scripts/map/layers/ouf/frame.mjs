// The big area map of the One Universe Festival (OUF; layer 1 only — one stage, no site map): Paradise City on
// Yeongjong island, origin at the resort's middle, out to 파라다이스시티역 (자기부상철도) and 인천공항1터미널역 (공항철도).
// Inside the OSM extract (Overpass, 2026-12-17: 37.428–37.455 N, 126.440–126.470 E).
import { makeFrame } from '../lib/frame.mjs'
import { CACHE, OSM_JSON } from './paths.mjs'

export const bigFrame = makeFrame({
  lat0: 37.4373, lng0: 126.456, ppm: 2, name: 'big',
  box: { west: -700, east: 900, south: -800, north: 1700 },
  tileBox: { south: 37.428, west: 126.44, north: 37.455, east: 126.47 },
  cache: CACHE, osmJson: OSM_JSON,
})
