import { describe, expect, test } from 'vitest'
import { makeFestival } from '../../data/testFixtures'
import { artistHit, dDay, foundSets, groupByMonth, hasEnded, matchesQuery, nameInitial } from './browse'

const hero = makeFestival({
  id: 'hero',
  name: '2026 히어로 락 페스티벌 - 인천',
  startDate: '2026-12-18',
  endDate: '2026-12-20',
  venue: { name: '송도컨벤시아', lat: 37.3888, lng: 126.6467 },
  performances: [],
})
const winter = makeFestival({ id: 'winter', name: 'Winter Mint', startDate: '2026-12-05', endDate: '2026-12-05', performances: [] })
const gmf = makeFestival({ id: 'gmf', name: '그랜드 민트 페스티벌 2026', startDate: '2026-10-17', endDate: '2026-10-18' })
const tbd = makeFestival({ id: 'tbd', datesTbd: true, startDate: '2026-12-31', endDate: '2026-12-31', performances: [] })

describe('matchesQuery', () => {
  test('finds festivals by name or venue, ignoring spaces and letter case', () => {
    expect(matchesQuery(hero, '히어로')).toBe(true)
    expect(matchesQuery(hero, '송도 컨벤')).toBe(true)
    expect(matchesQuery(winter, 'MINT')).toBe(true)
    expect(matchesQuery(gmf, '송도')).toBe(false)
  })

  test('an empty query matches everything', () => {
    expect(matchesQuery(gmf, '  ')).toBe(true)
  })

  test('finds festivals by an artist in the timetable or on the line-up poster, ignoring spaces and letter case', () => {
    const withSets = makeFestival({ performances: [{ id: 'p1', stageId: 's1', day: '2026-10-17', artist: 'Kyary Pamyu Pamyu', start: '18:00', end: '19:00' }] })
    expect(matchesQuery(withSets, 'kyary pamyu')).toBe(true)
    expect(matchesQuery(hero, '국카스텐', ['1차 라인업 포스터: YB, 부활, 국카스텐, LACUNA COIL']) ).toBe(true)
    expect(matchesQuery(hero, '자우림', ['1차 라인업 포스터: YB, 부활, 국카스텐'])).toBe(false)
  })
})

describe('other names of artists', () => {
  const sets = (artists: string[]) => makeFestival({ performances: artists.map((artist, i) => ({ id: `p${i}`, stageId: 's1', day: '2026-10-17', artist, start: '18:00', end: '19:00' })) })

  test('finds an artist by its name in the other script or a short name fans use', () => {
    expect(matchesQuery(sets(['THORNAPPLE']), '쏜애플')).toBe(true)
    expect(matchesQuery(sets(['극동아시아타이거즈']), '극아타')).toBe(true)
    expect(matchesQuery(hero, 'guckkasten', ['1차 라인업 포스터: YB, 부활, 국카스텐, LACUNA COIL 외. 2026년'])).toBe(true)
  })

  test('says which other name it was found by', () => {
    expect(artistHit(sets(['THORNAPPLE']), '쏜애플')).toBe('THORNAPPLE (쏜애플) 출연')
    expect(artistHit(sets(['극동아시아타이거즈', '쏜애플']), '극아타')).toBe('극동아시아타이거즈 (극아타) 출연')
    expect(artistHit(sets(['쏜애플']), '쏜애')).toBe('쏜애플 출연')
  })
})

describe('artistHit', () => {
  const sets = (artists: string[]) => makeFestival({ performances: artists.map((artist, i) => ({ id: `p${i}`, stageId: 's1', day: '2026-10-17', artist, start: '18:00', end: '19:00' })) })

  test('names the artists a search found in the timetable, a couple of them and how many more', () => {
    expect(artistHit(sets(['NELL', 'QWER', 'YB']), 'nell')).toBe('NELL 출연')
    expect(artistHit(sets(['Roselia', 'MyGO!!!!!', 'Ro Ro', 'Rock']), 'ro')).toBe('Roselia·Ro Ro 외 1팀 출연')
  })

  test('names the line-up poster entry when there is no timetable yet', () => {
    expect(artistHit(hero, '국카', ['1차 라인업 포스터: YB, 부활, 국카스텐, LACUNA COIL 외. 2026년 12월'])).toBe('국카스텐 출연')
  })

  test('says nothing when the festival matched by its name or place, or for an empty search', () => {
    expect(artistHit(hero, '송도')).toBeNull()
    expect(artistHit(sets(['NELL']), ' ')).toBeNull()
  })
})

describe('foundSets', () => {
  const festival = makeFestival({
    stages: [{ id: 's1', name: '메인', color: '#ff4d2e' }, { id: 's2', name: '서브', color: '#2e4dff' }],
    performances: [
      { id: 'late', stageId: 's2', day: '2026-10-18', artist: 'THORNAPPLE', start: '00:30', end: '01:10' },
      { id: 'early', stageId: 's1', day: '2026-10-18', artist: 'THORNAPPLE', start: '19:00', end: '20:00' },
      { id: 'other', stageId: 's1', day: '2026-10-17', artist: 'NELL', start: '18:00', end: '19:00' },
    ],
  })

  test('gives each set of the artist with its stage, earliest first (past midnight is still the same night)', () => {
    expect(foundSets(festival, 'thorn apple').map((s) => [s.performance.id, s.name, s.stage])).toEqual([
      ['early', 'THORNAPPLE', '메인'],
      ['late', 'THORNAPPLE', '서브'],
    ])
  })

  test('names the other name it was found by', () => {
    expect(foundSets(festival, '쏜애플')[0]?.name).toBe('THORNAPPLE (쏜애플)')
  })

  test('finds nothing for an empty search, a place or an unknown artist', () => {
    expect(foundSets(festival, ' ')).toEqual([])
    expect(foundSets(festival, '난지')).toEqual([])
    expect(foundSets(festival, '자우림')).toEqual([])
  })
})

describe('groupByMonth', () => {
  test('names the year with the month when festivals of every year are listed together', () => {
    const older = makeFestival({ id: 'old', startDate: '2025-12-06', endDate: '2025-12-07' })
    expect(groupByMonth([gmf, older, hero], { withYear: true }).map((g) => g.label)).toEqual(['2026년 12월', '2026년 10월', '2025년 12월'])
  })

  test('groups by month, latest month first and earliest date first inside it, with undecided dates last', () => {
    const groups = groupByMonth([gmf, tbd, winter, hero])
    expect(groups.map((g) => [g.label, g.festivals.map((f) => f.id)])).toEqual([
      ['12월', ['winter', 'hero']],
      ['10월', ['gmf']],
      ['날짜 미정', ['tbd']],
    ])
  })
})

describe('dDay', () => {
  test('counts down the 30 days before a festival starts', () => {
    expect(dDay(winter, '2026-12-04')).toBe('D-1')
    expect(dDay(hero, '2026-12-04')).toBe('D-14')
    expect(dDay(hero, '2026-11-18')).toBe('D-30')
    expect(dDay(hero, '2026-12-18')).toBe('D-DAY')
  })

  test('shows nothing further out, once it has started, or without dates', () => {
    expect(dDay(hero, '2026-11-17')).toBeNull()
    expect(dDay(hero, '2026-12-19')).toBeNull()
    expect(dDay(tbd, '2026-12-30')).toBeNull()
  })
})

describe('nameInitial', () => {
  test("is the name's first letter, past a leading year", () => {
    expect(nameInitial('그랜드 민트 페스티벌 2026')).toBe('그')
    expect(nameInitial('2026 히어로 락 페스티벌 - 인천')).toBe('히')
    expect(nameInitial("'26 winter mint")).toBe('W')
  })

  test('has something to show for a name of digits only', () => {
    expect(nameInitial('2026')).toBe('?')
  })
})

describe('hasEnded', () => {
  test('is true only once the last day is over', () => {
    expect(hasEnded(gmf, '2026-10-18')).toBe(false)
    expect(hasEnded(gmf, '2026-10-19')).toBe(true)
    expect(hasEnded(hero, '2026-10-20')).toBe(false)
    expect(hasEnded(tbd, '2027-01-05')).toBe(false)
  })
})
