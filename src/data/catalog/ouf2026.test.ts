import { describe, expect, test } from 'vitest'
import { FestivalSchema } from '../schema'
import { OUF_2026_ID, OUF_2026_KEY, OUF_SERIES } from './ids'
import { catalogEntry, festivalMapFor } from './index'
import { OUF_2026_TICKETS, createOuf2026 } from './ouf2026'

describe('createOuf2026', () => {
  const festival = createOuf2026()
  const acts = festival.performances.filter((p) => !p.id.includes('-event-'))

  test('is a schema-valid two-day festival at Paradise City', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect([festival.startDate, festival.endDate]).toEqual(['2026-07-25', '2026-07-26'])
    expect(festival.venue.name).toBe('파라다이스시티')
    expect(festival.stages.map((s) => s.name)).toEqual(['ONE UNIVERSE STAGE'])
  })

  test('has 14 + 13 acts and the Peaches Time event between IDIOTAPE and THE ROSE', () => {
    expect(acts.filter((p) => p.day === '2026-07-25')).toHaveLength(14)
    expect(acts.filter((p) => p.day === '2026-07-26')).toHaveLength(13)
    const events = festival.performances.filter((p) => p.id.includes('-event-'))
    expect(events.map((p) => [p.start, p.end])).toEqual([['17:30', '17:50']])
    expect(acts.find((p) => p.artist === 'THE XX')).toMatchObject({ start: '20:45', end: '22:00' })
  })

  test('has its own big area map with both stations and their exits', () => {
    expect(festivalMapFor(OUF_2026_ID)?.layers).toHaveLength(1)
    const names = festival.pins.map((p) => p.name)
    expect(names).toContain('파라다이스시티')
    expect(names).toContain('인천공항1터미널역 (공항철도)')
    expect(festival.pins.some((p) => p.group === '파라다이스시티역 출구')).toBe(true)
  })

  test('is sold at Melon Ticket and NOL, and is in the catalog under its own code', () => {
    expect(OUF_2026_TICKETS.map((t) => t.name)).toEqual(['멜론티켓', 'NOL 티켓'])
    expect(catalogEntry(OUF_2026_ID)).toMatchObject({ series: OUF_SERIES, key: OUF_2026_KEY })
  })
})
