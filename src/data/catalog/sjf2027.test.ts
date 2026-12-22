import { describe, expect, test } from 'vitest'
import { FestivalSchema } from '../schema'
import { SJF_2027_ID, SJF_2027_KEY, SJF_SERIES } from './ids'
import { catalogEntry } from './index'
import { SJF_2027_NOTICES, SJF_2027_TICKETS, createSjf2027 } from './sjf2027'
import { createSjf2026 } from './sjf2026'

describe('createSjf2027', () => {
  const festival = createSjf2027()

  test('is a schema-valid three-day festival from 21 to 23 May 2027', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect(festival.id).toBe(SJF_2027_ID)
    expect(festival.name).toBe('서울재즈페스티벌 2027')
    expect([festival.startDate, festival.endDate]).toEqual(['2027-05-21', '2027-05-23'])
  })

  test("keeps the festival's venue and pins, with no stages or performances yet", () => {
    const last = createSjf2026()
    expect(festival.venue).toEqual(last.venue)
    expect(festival.pins.map((p) => p.id)).toEqual(last.pins.map((p) => p.id))
    expect(festival.stages).toEqual([])
    expect(festival.performances).toEqual([])
    expect(SJF_2027_NOTICES.join(' ')).toContain('5월 21일(금)–23일(일)')
  })

  test('is in the catalog with its timetable and map tabs closed', () => {
    expect(catalogEntry(SJF_2027_ID)).toMatchObject({ series: SJF_SERIES, key: SJF_2027_KEY, lineup: [], tickets: SJF_2027_TICKETS, closedTabs: ['timetable', 'map'] })
    expect(SJF_2027_KEY).toBe('sjf2027')
  })
})
