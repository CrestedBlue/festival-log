// The COUNTDOWN FANTASY map (lib/venue-map.mjs): the official 2026-2027 festival map's halls, stages and areas on the
// real halls of KINTEX's second exhibition centre (places.mjs), in its dark look — near-black ground, grey halls with
// white walls, the stages in their timetable colours, the booths' orange, the wristband red and the luggage green —
// over the big area map with the stations (the frames, stations and landmarks are the WONDERLIVET map's, the same
// building). Then the places the catalog pins, in latitude and longitude, for series/cdf.ts.
//   node scripts/map/layers/cdf/map.mjs [--preview]   → map-src/cdf/layers/out/, src/assets/maps/cdf/, src/assets/maps/cdf.json
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { frame, bigFrame } from '../wonderlivet/frame.mjs'
import { STATIONS } from '../wonderlivet/stations.mjs'
import { LOBBY } from '../wonderlivet/halls.mjs'
import { LANDMARKS } from '../wonderlivet/landmarks.mjs'
import { buildVenueMap } from '../lib/venue-map.mjs'
import { AREAS, BLOCKS, PINS } from './places.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')
const OUT = path.join(ROOT, 'map-src/cdf/layers/out')
const CACHE = path.join(ROOT, 'node_modules/.cache/festival-map/cdf')
fs.mkdirSync(CACHE, { recursive: true })

const BUILDING = '#1d1f1e', LOBBY_FLOOR = '#2b2e2c', HALL = '#454846', WALL = '#e8ece9'
const BOOTH = '#7a5424', WRISTBAND = '#8e3a30', LUGGAGE = '#24703a'
const metres = (key) => AREAS[key][1].map((px) => BLOCKS[AREAS[key][0]](px))
const centre = (pts) => frame.toLL([pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length])
const zone = (name, label, colour, more = {}) => ({ name, label, colour, solid: true, unnamed: true, ll: metres(name).map((p) => frame.toLL(p)), ...more })
const HALL_NAMES = [['hall6', '6홀'], ['hall7a', '7A홀'], ['hall7b', '7B홀'], ['hall8', '8홀'], ['hall10a', '10A홀'], ['hall9', '9홀']]
// the theme's stage colours (series/cdf.ts)
const STAGES = [['stageStation', 'STATION STARDUST', 'station', '#0b7f8c'], ['stageVivid', 'VIVID PLANET 27', 'vivid', '#d6480a'], ['stageWhitemoon', 'WHITEMOON LOUNGE', 'whitemoon', '#6a6f7d']]

await buildVenueMap({ root: ROOT, code: 'cdf', out: OUT, cache: CACHE, frame, bigFrame,
  venue: { osm: ['6921083'], fill: BUILDING, path: BUILDING },
  zones: [
    { name: 'lobby', label: '로비', colour: LOBBY_FLOOR, solid: true, unnamed: true, ll: LOBBY.map((p) => frame.toLL(p)) },
    ...HALL_NAMES.map(([name, label]) => zone(name, label, HALL, { edge: WALL })),
    zone('wristband', '티켓부스', WRISTBAND),
    zone('luggage', '물품보관소', LUGGAGE),
    zone('fnbSide', '푸드존', BOOTH),
    zone('fnbEnd', '푸드존', BOOTH),
    zone('eating', '취식존', BOOTH, { unnamed: false }),
    ...STAGES.map(([name, text, , colour]) => zone(name, text, colour)),
  ],
  stages: STAGES.map(([name, text, stage, colour]) => ({ text, stage, colour, at: centre(metres(name)) })),
  // the halls' names in the middle of their floor (7A's and 7B's lower, clear of the booths)
  places: HALL_NAMES.map(([name, text]) => {
    const [a, b, c, d] = metres(name)
    const down = name === 'hall7a' || name === 'hall7b' ? 0.62 : name === 'hall10a' ? 0.82 : 0.5
    const mid = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
    return { text, colour: WALL, at: frame.toLL(mid(mid(a, b, 0.5), mid(d, c, 0.5), down)) }
  }),
  // the venue map moved a little west: STATION STARDUST, near its west edge, had its name cut off on a phone
  openOn: [[37.662582, 126.73852], [37.666894, 126.745328]],
  stations: STATIONS,
  landmarks: LANDMARKS,
  attribution: '지도: 카운트다운 판타지 2026-2027 페스티벌 맵을 킨텍스 제2전시장에 맞춰 다시 그림 · 지형: © OpenStreetMap 기여자',
})

// The places the catalog pins, [lat, lng] (series/cdf.ts), and a check file for the preview.
const places = Object.fromEntries(Object.entries(PINS).map(([key, [block, px]]) => [key, frame.toLL(BLOCKS[block](px)).map((v) => +v.toFixed(6))]))
fs.writeFileSync(path.join(CACHE, 'places.json'), `${JSON.stringify(places, null, 2)}\n`)
for (const [key, [lat, lng]] of Object.entries(places)) console.log(key.padEnd(24), lat, lng)

// Check image only (cache): the venue map up close with the places the catalog pins (preview-venue.jpg).
if (process.argv.includes('--preview')) {
  const { sharp, BOX } = frame
  const ground = await sharp(path.join(OUT, 'layer1-ground-north-up.svg'), { density: 72 * 3 }).png().toBuffer()
  const { width, height } = await sharp(ground).metadata()
  const PX = width / (BOX.east - BOX.west)
  const dots = Object.entries(places).map(([key, ll]) => {
    const [e, n] = frame.toM(ll), x = (e - BOX.west) * PX, y = (BOX.north - n) * PX
    return `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#000" stroke-width="2"/><text x="${x + 11}" y="${y + 7}" font-size="20" font-family="Arial" font-weight="700" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${key}</text>`
  }).join('')
  await sharp(ground).flatten({ background: '#f3e9ce' }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${dots}</svg>`) }])
    .jpeg({ quality: 86 }).toFile(path.join(CACHE, 'preview-venue.jpg'))
  console.log('preview', path.join(CACHE, 'preview-venue.jpg'), width, height)
}
