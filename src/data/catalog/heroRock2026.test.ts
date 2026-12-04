import { describe, expect, test } from 'vitest'
import { FestivalSchema } from '../schema'
import { HERO_ROCK_2026_ID, HERO_ROCK_SERIES } from './ids'
import { HERO_ROCK_2026_LINEUP, HERO_ROCK_2026_NOTICE_BLOCKS, HERO_ROCK_2026_NOTICES, createHeroRock2026 } from './heroRock2026'
import { festivalMapFor } from './index'

describe('createHeroRock2026', () => {
  const festival = createHeroRock2026()

  test('is a schema-valid three-day festival on the dates Melon Ticket lists', () => {
    expect(FestivalSchema.safeParse(festival).success).toBe(true)
    expect(festival.id).toBe(HERO_ROCK_2026_ID)
    expect(festival.name).toBe('2026 히어로 락 페스티벌 - 인천')
    expect([festival.startDate, festival.endDate]).toEqual(['2026-12-18', '2026-12-20'])
    expect(festival.datesTbd).toBeUndefined()
  })

  test('is at Songdo Convensia', () => {
    expect(festival.venue.name).toBe('송도컨벤시아')
    expect(festival.venue.lat).toBeCloseTo(37.3888, 3)
    expect(festival.venue.lng).toBeCloseTo(126.6467, 3)
  })

  test('has the final timetable: two stages, 16 · 16 · 17 acts within the announced show hours', () => {
    expect(festival.stages.map((s) => s.name)).toEqual(['CONDITION X HERO STAGE', 'MOONBEAR X HERO STAGE'])
    const day = (d: string) => festival.performances.filter((p) => p.day === d)
    expect([day('2026-12-18'), day('2026-12-19'), day('2026-12-20')].map((d) => d.length)).toEqual([16, 16, 17])
    // the post: 금 11:30–22:20 · 토 10:30–22:30 · 일 10:30–22:00
    const span = (d: string) => [day(d).map((p) => p.start).sort()[0], day(d).map((p) => p.end).sort().at(-1)]
    expect(span('2026-12-18')).toEqual(['11:30', '22:20'])
    expect(span('2026-12-19')).toEqual(['10:30', '22:30'])
    expect(span('2026-12-20')).toEqual(['10:30', '22:00'])
    expect(festival.performances.find((p) => p.artist === 'YB')).toMatchObject({ day: '2026-12-19', start: '21:30', end: '22:30', stageId: 'herorock2026-condition' })
    expect(festival.performances.find((p) => p.artist === '쏜애플')).toMatchObject({ day: '2026-12-18', start: '20:40', end: '21:30', stageId: 'herorock2026-moonbear' })
  })

  test('has every act of the final line-up poster on the timetable', () => {
    const final = HERO_ROCK_2026_LINEUP.at(-1)!.alt
    for (const p of festival.performances) expect(final).toContain(p.artist)
  })

  test('pins only what is announced: the venue, and the stations near it as one row, drawn as the map\'s icons', () => {
    expect(festival.pins.filter((p) => !p.group?.endsWith(' 출구')).map((p) => [p.name, p.group ?? null])).toEqual([
      ['송도컨벤시아', null],
      ['인천대입구역 (인천 1호선)', '가까운 역'],
      ['센트럴파크역 (인천 1호선)', '가까운 역'],
      ['지식정보단지역 (인천 1호선)', '가까운 역'],
    ])
    expect(festival.pins.every((p) => p.detail)).toBe(true)
    const map = festivalMapFor(HERO_ROCK_2026_ID)
    expect(festival.pins.every((p) => p.mapIcon && map?.icons[p.mapIcon])).toBe(true)
    expect(festival.pins.every((p) => p.id.startsWith(`${HERO_ROCK_SERIES}-`))).toBe(true)
  })

  test('pins every numbered exit of the stations (OpenStreetMap), one list row per station', () => {
    const exits = festival.pins.filter((p) => p.group?.endsWith(' 출구'))
    const count = (group: string) => exits.filter((p) => p.group === group).length
    expect([count('인천대입구역 출구'), count('센트럴파크역 출구'), count('지식정보단지역 출구')]).toEqual([5, 4, 3])
    expect(exits.find((p) => p.name === '인천대입구역 4번 출구')).toMatchObject({ mapIcon: 'exit-4', detail: '인천 1호선' })
    expect(new Set(exits.map((p) => p.id)).size).toBe(exits.length)
  })

  test('has notices from the ticket page', () => {
    expect(HERO_ROCK_2026_NOTICE_BLOCKS.length + HERO_ROCK_2026_NOTICES.length).toBeGreaterThan(0)
  })

  test('has the line-up posters in announcement order, described for screen readers', () => {
    expect(HERO_ROCK_2026_LINEUP.map((l) => l.label)).toEqual(['1차 라인업', '2차 라인업', '최종 라인업'])
    const [first, second, final] = HERO_ROCK_2026_LINEUP
    expect(first).toMatchObject({ width: 700, height: 880 })
    expect(first?.alt).toContain('YB')
    expect(first?.alt).toContain('극동아시아타이거즈')
    expect(second).toMatchObject({ width: 700, height: 875 })
    expect(second?.alt).toContain('12월 18일(금): 부활')
    expect(second?.alt).toContain('아디오스오디오')
    expect(final).toMatchObject({ width: 700, height: 875 })
    for (const name of ['레이지본', '레드씨', '루아멜', '퓨처피어클럽', '가이즈', '결', '제로지', '해티스', '내귀에도청장치', '라쿠나', '더베인', '아월', '드래곤포니', '피싱걸스']) expect(final?.alt).toContain(name)
  })
})
