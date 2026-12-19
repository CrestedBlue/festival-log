import { describe, expect, it } from 'vitest'
import { liveScrollStart } from './liveScroll'

const sp = (start: number, end: number) => ({ start, end })
const day = [sp(1040, 1080), sp(1080, 1120), sp(1120, 1160), sp(1160, 1200), sp(1200, 1240)]

describe('liveScrollStart', () => {
  it('starts two start times above the set playing now', () => {
    expect(liveScrollStart(day, 1130)).toBe(1040)
    expect(liveScrollStart(day, 1210)).toBe(1120)
  })

  it('stops at the first set when fewer than two are above', () => {
    expect(liveScrollStart(day, 1050)).toBe(1040)
    expect(liveScrollStart(day, 1090)).toBe(1040)
  })

  it('counts a start time shared by two stages once', () => {
    const spans = [sp(600, 640), sp(600, 640), sp(640, 680), sp(680, 720), sp(680, 720)]
    expect(liveScrollStart(spans, 690)).toBe(600)
  })

  it('anchors on the earliest of several sets playing at once', () => {
    const spans = [sp(600, 640), sp(640, 700), sp(660, 720), sp(700, 760)]
    expect(liveScrollStart(spans, 670)).toBe(600)
  })

  it('is null between sets, when over, or not today', () => {
    expect(liveScrollStart([sp(600, 640), sp(660, 700)], 650)).toBeNull()
    expect(liveScrollStart(day, 2000)).toBeNull()
    expect(liveScrollStart(day, null)).toBeNull()
  })
})
