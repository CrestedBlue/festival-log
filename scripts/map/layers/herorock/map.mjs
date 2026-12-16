// The Hero Rock map (lib/venue-map.mjs): the official 2026 festival map's hall, lobby and areas on 송도컨벤시아
// (places.mjs), in its look — navy ground with gold lines, the stages in their timetable colours — over the big area map
// with the stations. Then the places the catalog pins, in latitude and longitude, for series/heroRock.ts.
//   node scripts/map/layers/herorock/map.mjs [--preview]   → map-src/herorock/layers/out/, src/assets/maps/herorock/, src/assets/maps/herorock.json
import fs from 'node:fs'
import path from 'node:path'
import { frame, bigFrame } from './frame.mjs'
import { STATIONS } from './stations.mjs'
import { OUT, CACHE, ROOT } from './paths.mjs'
import { buildVenueMap } from '../lib/venue-map.mjs'
import { AREAS, PINS, fromPx } from './places.mjs'

fs.mkdirSync(CACHE, { recursive: true })

const BUILDING = '#141a38', LOBBY = '#242c57', HALL = '#1b2248', AREA = '#3a4a80', GOLD = '#d9b36c', BOOTH = '#b98f4e'
const metres = (key) => AREAS[key].map(fromPx)
const centre = (pts) => frame.toLL([pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length])
const zone = (name, label, colour, more = {}) => ({ name, label, colour, solid: true, unnamed: true, ll: metres(name).map((p) => frame.toLL(p)), ...more })
// the theme's stage colours (series/heroRock.ts)
const STAGES = [['stageCondition', 'CONDITION', 'condition', '#2f6fb5'], ['stageMoonbear', 'MOONBEAR', 'moonbear', '#c25a78']]

await buildVenueMap({ root: ROOT, code: 'herorock', out: OUT, cache: CACHE, frame, bigFrame,
  venue: { osm: ['228781845'], fill: BUILDING, path: BUILDING },
  zones: [
    zone('lobby', '로비', LOBBY),
    zone('hall', '공연장', HALL, { edge: GOLD }),
    zone('lobbyRest', '로비 휴식공간', AREA, { unnamed: false }),
    zone('ticket', '티켓존', AREA, { edge: GOLD }),
    zone('restCentre', '푸드&휴식공간', AREA, { edge: GOLD, unnamed: false }),
    zone('restSide', '푸드&휴식공간', AREA),
    zone('heroRest', '히어로 휴식공간', AREA, { edge: GOLD, unnamed: false }),
    zone('boothsMid', '부스', BOOTH),
    zone('boothsSouth', '부스', BOOTH),
    zone('boothsBack', 'F&B', BOOTH, { unnamed: false }),
    zone('foh', 'FOH', '#0d1128', { edge: GOLD, unnamed: false }),
    ...STAGES.map(([name, text, , colour]) => zone(name, text, colour)),
  ],
  stages: STAGES.map(([name, text, stage, colour]) => ({ text, stage, colour, at: centre(metres(name)) })),
  stations: STATIONS,
  landmarks: [ // [name, OSM ways or relations]
    ['송도 센트럴파크', ['8520267']], ['포스코타워-송도', ['312895052']], ['트라이볼', ['313555557']],
    ['경원재 앰배서더 인천', ['1035501454']], ['쉐라톤 인천호텔', ['13253049']], ['송도커낼워크', ['384282250']],
  ],
  attribution: '지도: 2026 히어로 락 페스티벌 맵을 송도컨벤시아 전시장에 맞춰 다시 그림 · 지형: © OpenStreetMap 기여자',
})

// The places the catalog pins, [lat, lng] (series/heroRock.ts), and a check file for the preview.
const places = Object.fromEntries(Object.entries(PINS).map(([key, px]) => [key, frame.toLL(fromPx(px)).map((n) => +n.toFixed(6))]))
fs.writeFileSync(path.join(CACHE, 'places.json'), `${JSON.stringify(places, null, 2)}\n`)
for (const [key, [lat, lng]] of Object.entries(places)) console.log(key.padEnd(16), lat, lng)

// Check image only (cache): the venue map up close with the places the catalog pins (preview-venue.jpg).
if (process.argv.includes('--preview')) {
  const { sharp, BOX } = frame
  const ground = await sharp(path.join(OUT, 'layer1-ground-north-up.svg'), { density: 72 * 2 }).png().toBuffer()
  const { width, height } = await sharp(ground).metadata()
  const PX = width / (BOX.east - BOX.west)
  const dots = Object.entries(places).map(([key, ll]) => {
    const [e, n] = frame.toM(ll), x = (e - BOX.west) * PX, y = (BOX.north - n) * PX
    return `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#000" stroke-width="2"/><text x="${x + 9}" y="${y + 5}" font-size="15" font-family="Arial" font-weight="700" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${key}</text>`
  }).join('')
  await sharp(ground).flatten({ background: '#f3e9ce' }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${dots}</svg>`) }])
    .jpeg({ quality: 88 }).toFile(path.join(CACHE, 'preview-venue.jpg'))
  console.log('preview', path.join(CACHE, 'preview-venue.jpg'))
}
