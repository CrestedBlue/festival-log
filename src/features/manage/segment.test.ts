import { describe, expect, test } from 'vitest'
import { isDrag, segmentAfterDrag, segmentAt, segmentPosition } from './segment'

describe('segmentPosition', () => {
  test('follows the finger by its share of the width', () => {
    expect(segmentPosition(0, 40, 160)).toBe(0.25)
    expect(segmentPosition(1, -40, 160)).toBe(0.75)
  })

  test('stops at both ends', () => {
    expect(segmentPosition(0, -30, 160)).toBe(0)
    expect(segmentPosition(0, 500, 160)).toBe(1)
  })

  test('stays put when the width is unknown', () => {
    expect(segmentPosition(1, -30, 0)).toBe(1)
  })
})

describe('segmentAfterDrag', () => {
  test('settles on the nearer side after a slow drag', () => {
    expect(segmentAfterDrag(0.4, 0.1)).toBe(0)
    expect(segmentAfterDrag(0.6, -0.1)).toBe(1)
  })

  test('goes the way of a flick wherever it was let go', () => {
    expect(segmentAfterDrag(0.2, 0.8)).toBe(1)
    expect(segmentAfterDrag(0.8, -0.8)).toBe(0)
  })
})

describe('taps', () => {
  test('a finger that slides a little is still tapping', () => {
    expect(isDrag(7)).toBe(false)
    expect(isDrag(-12)).toBe(false)
    expect(isDrag(-20)).toBe(true)
  })

  test('a tap picks the side it lands on', () => {
    expect(segmentAt(100, 16, 340)).toBe(0)
    expect(segmentAt(280, 16, 340)).toBe(1)
  })
})
