import { describe, expect, test } from 'vitest'
import { FestivalSchema } from '../schema'
import { FMS_2027_LINEUP, createFms2027 } from './fms2027'
import { festivalMapFor } from './index'

describe('createFms2027', () => {
  const festival = createFms2027()

  test('is a schema-valid two-day festival at KINTEX, with no timetable yet', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect([festival.startDate, festival.endDate]).toEqual(['2027-01-30', '2027-01-31'])
    expect(festival.venue.name).toBe('킨텍스 제2전시장')
    expect(festival.performances).toEqual([])
  })

  test('has the 18 acts of the 2nd line-up poster', () => {
    const alt = FMS_2027_LINEUP.at(-1)!.alt
    expect(alt.split('2027년')[0]!.split(/[:,.] /).length).toBeGreaterThanOrEqual(18)
    for (const name of ['공원', '페퍼톤스', '드래곤포니', 'LUCY', '엔플라잉']) expect(alt).toContain(name)
  })

  test('draws its pins with the KINTEX map icons', () => {
    const map = festivalMapFor(festival.id)
    expect(festival.pins.every((p) => p.id.startsWith('fms-') && p.mapIcon && map?.icons[p.mapIcon])).toBe(true)
  })
})
