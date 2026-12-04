// The stations on the big area map: lib/big-layer1.mjs draws their boxes along the track, the app writes their names
// and draws them and their numbered exits as icons. near: [e, n] metres around the exits from the club; track: the
// 경의중앙선 is tagged rail in OpenStreetMap ("경의선"), so its track is picked by name.
const LINE_2 = { text: '2', colour: '#00a84d' }
export const STATIONS = [
  { key: 'sinchon', name: '신촌역', near: [90, -300], lines: [LINE_2], outline: '#00843d' },
  { key: 'ewha', name: '이대역', near: [885, -140], lines: [LINE_2], outline: '#00843d' },
  { key: 'sinchonGyeongui', name: '신촌역', near: [610, 150], lines: [{ text: '경의중앙', colour: '#77c4a3' }], track: '경의선', outline: '#4f9e82' },
]
