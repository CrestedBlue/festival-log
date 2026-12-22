// FIRST MUSIC STATION's title picture: the white "FIRST MUSIC STATION" lettering from the top of the official 2027
// 2nd line-up poster (art-src/fms/lineup2.jpg, NOL ticket page 26016908), lifted off its dark ground onto a circle of
// the poster's red. The year above it is cropped away, so the picture stays the same every year.
// Run: node scripts/art/build-fms.mjs
import sharp from 'sharp'

const SRC = 'art-src/fms/lineup2.jpg'
const OUT = 'src/assets/art/fms.webp'
const CROP = { left: 246, top: 113, width: 350, height: 125 }
const RED = '#a80a35'
// Same 290×200 frame as the other title pictures, twice the size for sharp phone screens.
const SCALE = 2
const W = 290 * SCALE
const H = 200 * SCALE
const CIRCLE = { cx: 110 * SCALE, cy: 92 * SCALE, r: 90 * SCALE }
const LOGO_WIDTH = 166 * SCALE

// white lettering only: the alpha rises with the darkest channel (the dark red ground and pink rim stay out)
const { data, info } = await sharp(SRC).extract(CROP).resize({ width: LOGO_WIDTH, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const rgba = Buffer.alloc(info.width * info.height * 4, 255)
for (let i = 0; i < info.width * info.height; i++) {
  const darkest = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2])
  rgba[i * 4 + 3] = Math.max(0, Math.min(255, (darkest - 160) * 3))
}
const logo = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()

const circle = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><circle cx="${CIRCLE.cx}" cy="${CIRCLE.cy}" r="${CIRCLE.r}" fill="${RED}"/></svg>`,
)
await sharp(circle)
  .composite([{ input: logo, left: Math.round(CIRCLE.cx - info.width / 2), top: Math.round(CIRCLE.cy - info.height / 2) }])
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(OUT)
console.log(`wrote ${OUT}`)
