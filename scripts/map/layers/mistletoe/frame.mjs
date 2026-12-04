// The big area map of mistletoe (layer 1 only — a club gig has no site map): 201P (201punks) in the alleys north of
// Sinchon station, origin at the club, out to 신촌역 (2호선), 이대역 and 신촌역 (경의중앙선). Inside the OSM extract
// (Overpass, 2026-12-04: 37.5495–37.5655 N, 126.9285–126.9475 E).
import { makeFrame } from '../lib/frame.mjs'
import { CACHE, OSM_JSON } from './paths.mjs'

export const bigFrame = makeFrame({
  lat0: 37.5580433, lng0: 126.9358068, ppm: 2, name: 'big',
  box: { west: -600, east: 1000, south: -900, north: 800 },
  tileBox: { south: 37.5495, west: 126.9285, north: 37.5655, east: 126.9475 },
  cache: CACHE, osmJson: OSM_JSON,
})
