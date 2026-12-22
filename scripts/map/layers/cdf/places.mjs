// What the COUNTDOWN FANTASY 2026-2027 festival map (map-src/cdf/official-map-2026.jpg, official Instagram 2026-12-22; the sleep zone
// and hall 8's bar moved from the 12-08 one)
// shows, in its pixels as read on a 1725-pixel-wide view (the file is 2250 wide). The map is a flat plan with the 킨텍스역
// end on the left: the top row is the south-east row of halls (6, 7A, 7B, 8), the bottom one halls 10A and 9. Each row
// is laid onto the real halls (../wonderlivet/halls.mjs) in metres along and across its row, scaled to the halls (the
// drawing is not to scale).
import { ROWS } from '../wonderlivet/halls.mjs'

const lerp = (v, [v0, v1], [a, b]) => a + ((v - v0) / (v1 - v0)) * (b - a)
/** Official px → local metres, by the block it is drawn in. */
export const BLOCKS = {
  // halls 7·8 (x 446–1633, y 406–827) onto their 252 × 90 m; hall 6, left of them, follows on the same scale
  top: ([x, y]) => ROWS.se(lerp(x, [446, 1633], [262, 10]), lerp(y, [406, 827], [15, 105])),
  // hall 10A: the half of hall 10 beside hall 9
  h10a: ([x, y]) => ROWS.h10(lerp(x, [621, 944], [74, 140]), lerp(y, [930, 1411], [112, 13])),
  h9: ([x, y]) => ROWS.h9(lerp(x, [988, 1633], [140, 8]), lerp(y, [930, 1411], [112, 13])),
}

const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** The areas the map draws: [block, corners]. The stages are drawn as a name only: a strip where the name is. */
export const AREAS = {
  hall6: ['top', box(82, 406, 379, 656)],
  hall7a: ['top', box(446, 406, 743, 827)],
  hall7b: ['top', box(743, 406, 1040, 827)],
  hall8: ['top', box(1040, 406, 1633, 827)],
  hall10a: ['h10a', box(621, 930, 944, 1411)],
  hall9: ['h9', box(988, 930, 1633, 1411)],
  wristband: ['top', box(231, 449, 278, 643)],
  luggage: ['top', box(318, 449, 365, 643)],
  fnbSide: ['h10a', box(631, 1115, 678, 1352)],
  fnbEnd: ['h10a', box(678, 1353, 864, 1400)],
  eating: ['h10a', box(711, 1085, 909, 1268)],
  stageStation: ['h9', box(1490, 1040, 1622, 1330)],
  stageVivid: ['top', box(1490, 465, 1622, 765)],
  stageWhitemoon: ['top', box(480, 420, 710, 520)],
}

/** The icons the catalog pins: key → [block, official px]. */
export const PINS = {
  gate6: ['top', [141, 646]],
  wristband: ['top', [255, 620]],
  luggage: ['top', [341, 620]],
  info: ['top', [341, 723]],
  gate7b: ['top', [832, 815]],
  gate8a: ['top', [1296, 813]],
  gate10a: ['h10a', [732, 937]],
  gate9b: ['h9', [1287, 937]],
  bar7a: ['top', [704, 664]],
  sleep: ['top', [1079, 443]],
  contents: ['top', [783, 443]],
  mintShop: ['top', [888, 443]],
  artZone: ['top', [931, 443]],
  artistBooth: ['top', [995, 443]],
  photo7bWest: ['top', [783, 570]],
  photo7bEast: ['top', [995, 593]],
  medical7b: ['top', [896, 734]],
  bar8: ['top', [1079, 593]],
  smoking: ['top', [1677, 877]],
  photo10a: ['h10a', [654, 1027]],
  bar10a: ['h10a', [654, 1091]],
  fnb: ['h10a', [654, 1375]],
  eating: ['h10a', [808, 1158]],
  bar9: ['h9', [1042, 1375]],
  medical9: ['h9', [1099, 1375]],
  restroom6: ['top', [244, 424]],
  restroom7a: ['top', [558, 795]],
  restroom7b: ['top', [985, 795]],
  restroom8North: ['top', [1249, 443]],
  restroom8West: ['top', [1148, 795]],
  restroom8East: ['top', [1589, 795]],
  restroom10aNorth: ['h10a', [902, 964]],
  restroom10aSouth: ['h10a', [911, 1376]],
  restroom9West: ['h9', [1025, 962]],
  restroom9East: ['h9', [1595, 962]],
  restroom9South: ['h9', [1222, 1376]],
}
