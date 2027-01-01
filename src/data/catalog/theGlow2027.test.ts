import { describe, expect, test } from 'vitest'
import { FestivalSchema } from '../schema'
import { THE_GLOW_2027_ID, THE_GLOW_2027_KEY, THE_GLOW_SERIES } from './ids'
import { catalogEntry } from './index'
import { createTheGlow2026 } from './theGlow2026'
import { THE_GLOW_2027_NOTICES, createTheGlow2027 } from './theGlow2027'

describe('createTheGlow2027', () => {
  const festival = createTheGlow2027()

  test('is a schema-valid two-day festival on 27 and 28 March 2027', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect(festival.id).toBe(THE_GLOW_2027_ID)
    expect(festival.name).toBe('더 글로우 2027')
    expect([festival.startDate, festival.endDate]).toEqual(['2027-03-27', '2027-03-28'])
  })

  test("keeps the festival's venue and pins, with no stages or performances yet", () => {
    const last = createTheGlow2026()
    expect(festival.venue).toEqual(last.venue)
    expect(festival.venue.name).toBe('킨텍스 제2전시장 7·8·9·10홀')
    expect(festival.pins.map((p) => p.id)).toEqual(last.pins.map((p) => p.id))
    expect(festival.stages).toEqual([])
    expect(festival.performances).toEqual([])
    expect(THE_GLOW_2027_NOTICES.join(' ')).toContain('3월 27일(토)–28일(일)')
  })

  test('is in the catalog with its timetable and map tabs closed', () => {
    expect(catalogEntry(THE_GLOW_2027_ID)).toMatchObject({ series: THE_GLOW_SERIES, key: THE_GLOW_2027_KEY, lineup: [], tickets: [], closedTabs: ['timetable', 'map'] })
    expect(THE_GLOW_2027_KEY).toBe('theglow2027')
  })
})
