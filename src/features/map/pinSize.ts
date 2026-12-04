// Zoom thresholds for illustrated maps: at the opening zoom (~16.5) pins are dots so the zone labels
// stay readable; zooming in turns them into icons.
const ICON_FROM_ZOOM = 16.9
const LARGE_FROM_ZOOM = 17.75

export function pinSizeForZoom(zoom: number): { size: number; showIcon: boolean } {
  if (zoom < ICON_FROM_ZOOM) return { size: 12, showIcon: false }
  if (zoom < LARGE_FROM_ZOOM) return { size: 24, showIcon: true }
  return { size: 30, showIcon: true }
}

const USER_PIN_MIN = 24

/** The user's own pins are few and theirs: never a dot, so a pin just added shows where it went. */
export function userPinSizeForZoom(zoom: number): { size: number; showIcon: boolean } {
  return { size: Math.max(USER_PIN_MIN, pinSizeForZoom(zoom).size), showIcon: true }
}
