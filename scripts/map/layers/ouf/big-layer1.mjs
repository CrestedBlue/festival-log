// Layer 1 (ground) of OUF's big area map (lib/big-layer1.mjs): Paradise City — drawn as a block in the poster blue — and
// the walks from the stations.
//   node scripts/map/layers/ouf/big-layer1.mjs   → out/big-layer1-ground-north-up.svg, out/big-north-up-bounds.json
import { bigFrame } from './frame.mjs'
import { STATIONS } from './stations.mjs'
import { OUT, CACHE } from './paths.mjs'
import { VENUE } from './venue.mjs'
import { drawBigLayer1 } from '../lib/big-layer1.mjs'

await drawBigLayer1({ frame: bigFrame, venue: VENUE, out: OUT, cache: CACHE, stations: STATIONS })
