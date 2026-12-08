import { describe, expect, test } from 'vitest'
import { performanceSpan } from '../../lib/schedule'
import { FestivalSchema } from '../schema'
import { CDF_2026_LINEUP, CDF_2026_NOTICES, CDF_2026_TICKETS, createCdf2026 } from './cdf2026'
import { CDF_2026_ID, CDF_2026_KEY, CDF_SERIES } from './ids'
import { catalogEntry, festivalMapFor } from './index'

describe('createCdf2026', () => {
  const festival = createCdf2026()

  test('is a schema-valid one-night festival on New Year\'s Eve', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect(festival.id).toBe(CDF_2026_ID)
    expect(festival.name).toBe('카운트다운 판타지 2026-2027')
    expect([festival.startDate, festival.endDate]).toEqual(['2026-12-31', '2026-12-31'])
  })

  test('is in halls 6–10 of KINTEX\'s second exhibition centre', () => {
    expect(festival.venue.name).toBe('킨텍스 제2전시장 6·7·8·9·10홀')
    expect(festival.venue.lat).toBeCloseTo(37.6647, 3)
    expect(festival.venue.lng).toBeCloseTo(126.7419, 3)
  })

  test('has the official timetable: 31 acts on three stages, and the contents and events beside them', () => {
    expect(festival.stages.map((s) => s.name)).toEqual(['STATION STARDUST', 'VIVID PLANET 27', 'WHITEMOON LOUNGE', 'CONTENTS & EVENT'])
    const acts = festival.performances.filter((p) => !p.id.includes('-event-'))
    expect(festival.stages.slice(0, 3).map((s) => acts.filter((p) => p.stageId === s.id).length)).toEqual([10, 10, 11])
    expect(festival.performances.length - acts.length).toBe(8)
    expect(acts.find((p) => p.artist === '혁오')).toMatchObject({ start: '23:20', end: '00:20', day: '2026-12-31' })
    expect(acts.find((p) => p.artist === 'DJ Funkin Cat')).toMatchObject({ start: '04:00', end: '05:00' })
    for (const stage of festival.stages) {
      const spans = festival.performances.filter((p) => p.stageId === stage.id).map(performanceSpan)
      expect(spans.every((span, i) => i === 0 || spans[i - 1]!.end <= span.start)).toBe(true)
    }
  })

  test('pins the festival map\'s places and the stations near the venue on its own map', () => {
    const names = festival.pins.map((p) => p.name)
    for (const name of ['티켓부스', '인포메이션', '물품보관소', '7B 게이트', '의료부스', '화장실', '킨텍스역 (GTX-A)', '대화역 (3호선)']) expect(names).toContain(name)
    expect(festival.pins.every((p) => p.id.startsWith(`${CDF_SERIES}-`))).toBe(true)
    expect(festivalMapFor(CDF_2026_ID)?.attribution).toContain('카운트다운 판타지')
  })

  test('has notices from the official posts and the NOL ticket page', () => {
    expect(CDF_2026_NOTICES.length).toBeGreaterThan(0)
    expect(CDF_2026_NOTICES.join(' ')).toContain('13:20')
  })

  test('has the line-up posters in announcement order, every act named for screen readers', () => {
    expect(CDF_2026_LINEUP.map((l) => l.label)).toEqual(['1차 라인업', '2차 라인업', '최종 라인업'])
    const [first, second] = CDF_2026_LINEUP
    expect(first).toMatchObject({ width: 700, height: 875 })
    for (const act of ['극동아시아타이거즈', 'LOW HIGH LOW', 'FTISLAND', '포져군단', '혁오']) expect(first?.alt).toContain(act)
    expect(second).toMatchObject({ width: 700, height: 875 })
    for (const act of ['까치산', 'Dragon Pony', 'CNBLUE', '지소쿠리클럽', '캔트비블루', '터치드', '혁오']) expect(second?.alt).toContain(act)
  })

  test('is sold by the four sellers the official posts name', () => {
    expect(CDF_2026_TICKETS.map((s) => s.name)).toEqual(['NOL 티켓', 'YES24', '네이버 예약', '2TM'])
  })

  test('is in the catalog under its own festival code', () => {
    expect(catalogEntry(CDF_2026_ID)).toMatchObject({ series: CDF_SERIES, key: CDF_2026_KEY, lineup: CDF_2026_LINEUP })
    expect(CDF_2026_KEY).toBe('cdf2026')
  })
})
