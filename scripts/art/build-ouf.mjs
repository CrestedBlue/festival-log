// One Universe Festival's title picture: the white "ONE UNIVERSE" lettering with "ONE UNIVERSE FESTIVAL" under it, from
// the logo at the top of the official site (art-src/ouf/logo-site.png, white on transparent), on a circle of the 2026
// poster's blue. The sponsor marks above and below the lettering (Peaches., adidas) are cropped away, so the picture
// stays the same every year.
// Run: node scripts/art/build-ouf.mjs
import sharp from 'sharp'

const SRC = 'art-src/ouf/logo-site.png'
const OUT = 'src/assets/art/ouf.webp'
// The lettering and its caption inside the 1324×441 logo.
const CROP = { left: 95, top: 78, width: 1135, height: 240 }
const BLUE = '#2647bb'
// Same 290×200 frame as the other title pictures, twice the size for sharp phone screens. The circle stays left of the
// lower right corner, where the "my plan" star sits.
const SCALE = 2
const W = 290 * SCALE
const H = 200 * SCALE
const CIRCLE = { cx: 110 * SCALE, cy: 92 * SCALE, r: 90 * SCALE }
const LOGO_WIDTH = 160 * SCALE

const logo = await sharp(SRC).extract(CROP).resize({ width: LOGO_WIDTH, kernel: 'lanczos3' }).png().toBuffer()
const logoHeight = (await sharp(logo).metadata()).height ?? 0

const circle = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><circle cx="${CIRCLE.cx}" cy="${CIRCLE.cy}" r="${CIRCLE.r}" fill="${BLUE}"/></svg>`,
)
await sharp(circle)
  .composite([{ input: logo, left: Math.round(CIRCLE.cx - LOGO_WIDTH / 2), top: Math.round(CIRCLE.cy - logoHeight / 2) }])
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(OUT)
console.log(`wrote ${OUT}`)
