import { describe, expect, test } from 'vitest'
import { isInsideBounds } from '../../lib/geo'
import { FestivalSchema } from '../schema'
import { createHeroRockSeoul2026 } from './heroRockSeoul2026'
import { HERO_ROCK_SEOUL_2026_ID, HERO_ROCK_SEOUL_SERIES } from './ids'
import { festivalMapFor } from './index'

describe('createHeroRockSeoul2026', () => {
  const festival = createHeroRockSeoul2026()

  test('is a schema-valid two-day festival at 문화비축기지', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect(festival.id).toBe(HERO_ROCK_SEOUL_2026_ID)
    expect([festival.startDate, festival.endDate]).toEqual(['2026-04-25', '2026-04-26'])
    expect(festival.venue.name).toBe('문화비축기지')
  })

  test('lists 58 acts, 29 a day, on the four stages of the official timetable', () => {
    expect(festival.stages).toHaveLength(4)
    for (const day of ['2026-04-25', '2026-04-26']) expect(festival.performances.filter((p) => p.day === day)).toHaveLength(29)
    expect(festival.performances.find((p) => p.artist === '국카스텐')).toMatchObject({ day: '2026-04-26', start: '20:00', end: '20:50' })
  })

  test('keeps sets on one stage from overlapping', () => {
    for (const stage of festival.stages) {
      for (const day of ['2026-04-25', '2026-04-26']) {
        const sets = festival.performances.filter((p) => p.stageId === stage.id && p.day === day).sort((a, b) => a.start.localeCompare(b.start))
        sets.slice(1).forEach((set, i) => expect(set.start >= (sets[i]?.end ?? '')).toBe(true))
      }
    }
  })

  test('has its pins on its own map', () => {
    const map = festivalMapFor(HERO_ROCK_SEOUL_2026_ID)
    expect(festival.pins.every((p) => p.id.startsWith(`${HERO_ROCK_SEOUL_SERIES}-`))).toBe(true)
    for (const pin of festival.pins) expect(map && isInsideBounds(pin, map.bounds), pin.name).toBe(true)
  })
})
