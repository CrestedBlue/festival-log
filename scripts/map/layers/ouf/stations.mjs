// The stations on the big area map: lib/big-layer1.mjs draws their boxes along the track, the app writes their names
// and draws them and their numbered exits as icons. near: [e, n] metres around the exits from the resort's middle;
// track: the OSM name of the line's track (the airport line and the maglev are not subway there).
export const STATIONS = [
  { key: 'paradiseCity', name: '파라다이스시티역', near: [330, 0], lines: [{ text: '자기부상', colour: '#e0861a' }], track: '인천공항 자기부상철도', outline: '#b66a10' },
  { key: 'airportT1', name: '인천공항1터미널역', near: [-250, 1070], lines: [{ text: '공항철도', colour: '#0065b3' }], track: '인천국제공항선', outline: '#004a85' },
]
