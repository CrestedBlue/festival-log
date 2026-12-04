import { describe, expect, test } from 'vitest'
import { pinSizeForZoom, userPinSizeForZoom } from './pinSize'

describe('pinSizeForZoom', () => {
  test('shows small dots at the opening zoom so zone labels stay readable', () => {
    expect(pinSizeForZoom(16.5)).toEqual({ size: 12, showIcon: false })
  })

  test('grows into icons as the map zooms in', () => {
    expect(pinSizeForZoom(17.25)).toEqual({ size: 24, showIcon: true })
    expect(pinSizeForZoom(18.5)).toEqual({ size: 30, showIcon: true })
  })
})

describe('userPinSizeForZoom', () => {
  test('keeps my own pins as icons when zoomed out, so a new pin is seen where it went', () => {
    expect(userPinSizeForZoom(16.5)).toEqual({ size: 24, showIcon: true })
  })

  test('grows like the other pins when zoomed in', () => {
    expect(userPinSizeForZoom(18.5)).toEqual({ size: 30, showIcon: true })
  })
})
