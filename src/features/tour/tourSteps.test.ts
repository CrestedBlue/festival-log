import { describe, expect, test } from 'vitest'
import { makeFestival } from '../../data/testFixtures'
import { tourFestival, tourSteps } from './tourSteps'

describe('tourFestival', () => {
  const past = makeFestival({ id: 'past', startDate: '2026-11-20', endDate: '2026-11-22' })
  const soon = makeFestival({ id: 'soon', startDate: '2026-12-05', endDate: '2026-12-05' })
  const later = makeFestival({ id: 'later', startDate: '2026-12-18', endDate: '2026-12-20' })
  const tbd = makeFestival({ id: 'tbd', datesTbd: true, startDate: '2026-12-04', endDate: '2026-12-04' })

  test('picks the festival starting soonest that has not ended', () => {
    expect(tourFestival([later, past, tbd, soon], '2026-12-04')?.id).toBe('soon')
  })

  test('counts one that is on today as coming', () => {
    expect(tourFestival([later, soon], '2026-12-05')?.id).toBe('soon')
  })

  test('looks past the year for the next one', () => {
    const nextYear = makeFestival({ id: 'next', startDate: '2027-07-30', endDate: '2027-08-01' })
    expect(tourFestival([past, nextYear], '2026-12-04')?.id).toBe('next')
  })

  test('takes the one that ended last when every festival has ended', () => {
    const older = makeFestival({ id: 'older', startDate: '2026-10-02', endDate: '2026-10-04' })
    expect(tourFestival([older, past, tbd], '2026-12-04')?.id).toBe('past')
  })

  test('has none without dated festivals', () => {
    expect(tourFestival([tbd], '2026-12-04')).toBeNull()
  })
})

describe('tourSteps', () => {
  test('adds the festival, then walks its timetable, map and info tabs', () => {
    const steps = tourSteps('f1', { closedTabs: [], hasTimetable: true })
    expect(steps.map((s) => s.tab)).toEqual(['manage', 'timetable', 'map', 'info'])
    expect(steps[0]?.spotlights).toEqual(['[data-festival-id="f1"]'])
    expect(steps[0]?.items.map((i) => i.text)).toEqual(['내 페스티벌에 담기'])
    expect(steps[1]?.items.map((i) => i.text)).toEqual(['날짜 바꾸기', '보고 싶은 공연 찜', '하루 타임테이블 이미지 공유'])
  })

  test('leaves out the tabs the edition keeps closed', () => {
    expect(tourSteps('f1', { closedTabs: ['timetable', 'map'], hasTimetable: false }).map((s) => s.tab)).toEqual(['manage', 'info'])
  })

  test('shows the line-up instead while the timetable is not out', () => {
    const step = tourSteps('f1', { closedTabs: [], hasTimetable: false })[1]
    expect(step?.title).toBe('라인업')
    expect(step?.items).toEqual([{ target: '.lineup', text: '라인업 · 타임테이블은 공개되면 열림' }])
  })
})
