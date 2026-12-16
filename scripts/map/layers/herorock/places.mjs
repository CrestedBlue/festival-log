// What the 2026 Hero Rock FESTIVAL MAP (map-src/herorock/official-map-2026.jpg, official Instagram 2026-12-15) shows, in
// its pixels (1440 × 1800), laid onto the real building. The map is a flat plan of exhibition halls 1–4 of 송도컨벤시아
// used as one hall, with the lobby on the left: the stages (top) are at the hall 4 end, south-east, and the lobby is on
// the north-east side with gates 1–5. Read against the Convensia's own floor plan
// (songdoconvensia.com › 시설안내 › 전시): halls 45 + 45 + 44 + 45 = 179 m along, 89 m across, the lobby's five door bays
// 45 m apart — which are the five flat stretches of the building's zigzag north-east wall (OSM way 228781845).
import { frame } from './frame.mjs'

const ring = frame.OSM.ways.find((w) => w.id === '228781845').pts.map((p) => frame.toM(p))
const mid = (i) => [(ring[i][0] + ring[i + 1][0]) / 2, (ring[i][1] + ring[i + 1][1]) / 2]
const first = mid(5), middle = mid(11), last = mid(17) // the door bays at the two ends and in the middle
const length = Math.hypot(last[0] - first[0], last[1] - first[1])
const u = [(last[0] - first[0]) / length, (last[1] - first[1]) / length] // along the building, towards the stages
const v = [u[1], -u[0]] // inwards, from the lobby wall towards the loading dock
const LOBBY_M = 24 // from the doors to the halls' wall

/** Metres → local [e, n]: a along the halls from hall 1's far wall (0) to hall 4's (179); b from the lobby wall of the
 *  halls (0) across them (89), negative in the lobby. */
export const at = (a, b) => [0, 1].map((k) => middle[k] + u[k] * (a - 92) + v[k] * (LOBBY_M + b))

/** Piecewise linear through [official px, metres] points (the drawing is not to scale outside the hall). */
const through = (points) => (x) => {
  let i = 1
  while (i < points.length - 1 && x > points[i][0]) i++
  const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]]
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)
}
const along = through([[157, 179], [1430, 0]]) // the hall's top and bottom walls
const across = through([[60, -36], [180, -24], [395, 0], [925, 89], [1080, 100]]) // its side walls, the doors, outside
/** Official px → local metres. */
export const fromPx = ([x, y]) => at(along(y), across(x))

const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** The areas the map draws, by their corners in official px. */
export const AREAS = {
  lobby: box(180, 150, 395, 1640),
  hall: box(395, 157, 925, 1430),
  ticket: box(258, 258, 362, 487),
  lobbyRest: box(226, 492, 358, 1222),
  stageCondition: box(428, 270, 655, 415),
  stageMoonbear: box(678, 270, 908, 415),
  foh: box(602, 652, 758, 748),
  boothsMid: box(532, 758, 820, 785),
  boothsSouth: box(870, 855, 900, 1028),
  boothsBack: box(457, 1069, 896, 1095),
  restCentre: box(433, 797, 862, 1048),
  restSide: box(933, 550, 995, 1105),
  heroRest: box(362, 1435, 632, 1592),
}

/** The icons the catalog pins, in official px (a booth's: its row, under the bubble that names it). */
export const PINS = {
  ticket: [323, 372],
  lockers: [296, 190],
  gate: [395, 905],
  lobbyRest: [253, 755],
  md: [552, 772],
  artistZone: [612, 772],
  photo: [672, 772],
  medical: [748, 772],
  bar: [810, 772],
  water: [885, 867],
  restCentre: [549, 918],
  restSide: [964, 752],
  barBack: [495, 1081],
  coffee: [563, 1081],
  fnb: [684, 1081],
  info: [882, 1081],
  heroRest: [397, 1510],
  smokingNorth: [83, 152],
  smokingWest: [500, 1760], // drawn outside; here just past the north-west wall
  restroomNorth: [431, 612],
  restroomGate: [431, 817],
  restroomEast: [901, 567],
  restroomWest: [901, 940],
}
