import type { Pin } from '../../data/schema'

/** Directions to a pin in Kakao Map — its documented "길찾기" link (name, latitude, longitude); "(대략)" (a rough spot) is left off the name in any language. */
export const routeUrl = (pin: Pick<Pin, 'name' | 'lat' | 'lng'>): string =>
  `https://map.kakao.com/link/to/${encodeURIComponent(pin.name.replace(/\s*[(（](대략|大致位置|おおよそ|approx\.)[)）]$/, ''))},${pin.lat},${pin.lng}`
