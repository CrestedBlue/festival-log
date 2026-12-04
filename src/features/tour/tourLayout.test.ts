import { describe, expect, test } from 'vitest'
import { cardTop } from './tourLayout'

describe('cardTop', () => {
  const box = (top: number, height: number) => ({ top, left: 0, width: 300, height })

  test('sits in the middle when nothing is lit there', () => {
    expect(cardTop([box(0, 100)], 200, 800, 16)).toBe(296)
  })

  test('moves off a lit box in the middle', () => {
    const top = cardTop([box(250, 300)], 200, 800, 16)
    expect(top + 200 <= 250 || top >= 550).toBe(true)
  })

  test('keeps a gap from a lit box next to it', () => {
    const top = cardTop([box(250, 100)], 200, 800, 16, 20)
    expect(top >= 370 || top + 200 <= 230).toBe(true)
  })

  test('stays on screen when everything is lit', () => {
    const top = cardTop([box(0, 800)], 200, 800, 16)
    expect(top).toBeGreaterThanOrEqual(16)
    expect(top + 200).toBeLessThanOrEqual(784)
  })
})
