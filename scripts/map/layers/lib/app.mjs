// Bundles a festival's layered map for the app: each layer SVG is copied on its own (layers are never merged) into
// src/assets/maps/<code>/, and src/assets/maps/<code>.json says where each one lies (bounds), plus the whole map's
// bounds, the opening view, marks (the layer 3 pins), icons, labels, credits.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const RASTER_QUALITY = 90
// The big area map's ground (layer 1) as a picture when it is a heavy drawing: phones pan over a picture faster than
// they redraw tens of thousands of points (the user, 2026-12-04: GMF's 41,646 points slow on Android, its 2,048 px WebP
// fast; Pentaport's 4,121 points were fine as SVG). A light drawing stays SVG: sharp however far in.
const RASTER_ABOVE_POINTS = 12000
const GROUND_RASTER = { width: 2048 }
const pointsIn = (svg) => (svg.match(/[\d.]+,[\d.]+/g) ?? []).length

/** The big map's ground layer: `big-layer1.webp` (a picture) when its drawing is heavy, else `big-layer1.svg`. */
export function groundLayer(src, bounds) {
  const heavy = pointsIn(fs.readFileSync(src, 'utf8')) > RASTER_ABOVE_POINTS
  return heavy ? { src, file: 'big-layer1.webp', bounds, raster: GROUND_RASTER } : { src, file: 'big-layer1.svg', bounds }
}

const round = ([lat, lng]) => [+lat.toFixed(6), +lng.toFixed(6)]
/** [[south, west], [north, east]] around the points ([lat, lng]). */
export const boundsAround = (points) => [[Math.min(...points.map((p) => p[0])), Math.min(...points.map((p) => p[1]))], [Math.max(...points.map((p) => p[0])), Math.max(...points.map((p) => p[1]))]].map(round)
const inside = ({ lat, lng }, [[south, west], [north, east]]) => lat >= south && lat <= north && lng >= west && lng <= east
/** City bus stops (OSM `busStops`) on the map (`bounds`) as names the app writes by a bus icon, close in (lowest of the names). */
export const busStopLabels = (OSM, bounds) => (OSM.busStops ?? []).filter((stop) => stop.name && inside(stop, bounds))
  .map((stop) => ({ text: stop.name, kind: 'bus', icon: 'bus', minZoom: 16.5, lat: +stop.lat.toFixed(6), lng: +stop.lng.toFixed(6) }))
/** A layer's bounds from its north-up-bounds.json. */
export const boundsOf = (file) => JSON.parse(fs.readFileSync(file)).bounds

/**
 * root: repository root; code: festival code; layers: [{ src: SVG path, file: name in the app, bounds, strip? }], bottom
 * first — `strip` lists group ids left out of the app's copy (drawn by the app instead, e.g. layer 2's name labels);
 * `raster: { width }` bundles the layer as a WebP picture that wide instead of the SVG (`file` ends in .webp): a phone
 * pans over a picture faster than it redraws a big drawing (the user, 2026-12-04: Android, GMF), at the cost of blur
 * when zoomed far in;
 * icons: key → SVG text of the markers the app draws (icons/<key>.svg); labels: names the app writes on the map
 * ({ text, kind, lat, lng, minZoom, icon?, colour? }); marks may carry `spot` ({ lat, lng }: where the map shows the
 * pin). The other fields go into the JSON as they are (see src/features/map/festivalMaps.ts).
 */
export async function writeAppMap({ root, code, layers, initialView, marks = [], icons = {}, labels = [], attribution, background, maxZoom, fillOnOpen = true, zoomOutFills = false }) {
  const dir = path.join(root, 'src/assets/maps', code)
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  for (const { src, file, strip = [], raster } of layers) {
    // the image is stretched onto its bounds, so it must not keep its own aspect ratio
    let svg = fs.readFileSync(src, 'utf8').replace(/<svg /, '<svg preserveAspectRatio="none" ')
    for (const id of strip) {
      const before = svg
      svg = svg.replace(new RegExp(`<g id="${id}"[^\\n]*\\n`), '')
      if (svg === before) throw new Error(`${file}: no group ${id} to leave out`)
    }
    if (!raster) {
      fs.writeFileSync(path.join(dir, file), svg)
      continue
    }
    if (!file.endsWith('.webp')) throw new Error(`${file}: a raster layer is bundled as .webp`)
    const [width, height] = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(svg).slice(1).map(Number)
    const size = { width: raster.width, height: Math.round((raster.width * height) / width) }
    const svgWidth = Number(/<svg[^>]*\swidth="([\d.]+)"/.exec(svg)?.[1] ?? width)
    await sharp(Buffer.from(svg), { density: (72 * size.width) / svgWidth + 1 })
      .resize(size.width, size.height, { fit: 'fill' })
      .webp({ quality: RASTER_QUALITY })
      .toFile(path.join(dir, file))
  }
  fs.mkdirSync(path.join(dir, 'icons'), { recursive: true })
  for (const [key, svg] of Object.entries(icons)) fs.writeFileSync(path.join(dir, 'icons', `${key}.svg`), svg)
  const all = layers.flatMap((l) => l.bounds)
  const outside = labels.filter((label) => !inside(label, boundsAround(all)))
  if (outside.length) throw new Error(`labels off the map: ${outside.map((l) => l.text).join(', ')}`)
  const meta = { attribution, background, maxZoom, fillOnOpen, zoomOutFills, bounds: boundsAround(all), initialView, layers: layers.map(({ file, bounds }) => ({ file, bounds })),
    icons: Object.fromEntries(Object.keys(icons).map((key) => [key, `icons/${key}.svg`])), labels, marks }
  fs.writeFileSync(path.join(root, 'src/assets/maps', `${code}.json`), `${JSON.stringify(meta, null, 2)}\n`)
  console.log('app map', code, '| layers', layers.map((l) => l.file).join(', '), '| icons', Object.keys(icons).length, '| labels', labels.length, '| marks', marks.length)
}
