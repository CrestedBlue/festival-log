import { useCallback, useEffect, useState } from 'react'
import { CATALOG } from '../../data/catalog'
import { resolveFestival } from '../../data/resolve'
import { dismissNotice } from '../../data/store'
import type { Festival, UserData } from '../../data/schema'
import type { Tab } from '../../lib/route'
import { addFestival } from '../manage/addFestival'
import { TOUR_DONE_KEY, tourFestival, tourSteps, type TourStep } from './tourSteps'

interface TourState {
  festival: Festival
  steps: TourStep[]
  index: number
}

function isDone(): boolean {
  try {
    return window.localStorage.getItem(TOUR_DONE_KEY) === '1'
  } catch {
    return true // without storage it could never be dismissed for good: don't start it
  }
}

function markDone(): void {
  try {
    window.localStorage.setItem(TOUR_DONE_KEY, '1')
  } catch (error) {
    console.warn('[festival-log] could not remember the tour as done', error)
  }
}

/** A first visit (nothing on my list, the tour never finished) with a festival coming: the tour for it; else null. */
function startTour(data: UserData, today: string): TourState | null {
  if (data.myFestivalIds.length > 0 || isDone()) return null
  const resolved = CATALOG.flatMap((entry) => resolveFestival(data, entry.id) ?? [])
  const festival = tourFestival(
    resolved.map((r) => r.festival),
    today,
  )
  if (!festival) return null
  const closedTabs = resolved.find((r) => r.festival.id === festival.id)?.closedTabs ?? []
  return { festival, steps: tourSteps(festival.id, { closedTabs, hasTimetable: festival.performances.length > 0 }), index: 0 }
}

interface Navigation {
  go: (tab: Tab) => void
  setParams: (tab: Tab, params: Record<string, string | undefined>) => void
}

/**
 * The first-visit tour: which screen is up, and its buttons. Each screen opens its tab; the first one's main button
 * adds the festival; the last one's goes back to the catalog. Finishing or skipping it marks it done on this device.
 */
export function useTour(data: UserData, today: string, { go, setParams }: Navigation) {
  const [tour, setTour] = useState(() => startTour(data, today))
  const step = tour ? tour.steps[tour.index] : undefined

  useEffect(() => {
    if (!step) return
    if (step.tab === 'manage') setParams('manage', { view: 'browse' })
    else go(step.tab)
  }, [step, go, setParams])

  const finish = useCallback(() => {
    markDone()
    setTour(null)
  }, [])

  const next = useCallback(() => {
    if (!tour) return
    if (tour.index === 0) {
      addFestival(tour.festival)
      dismissNotice() // the next card says it already; the banner would sit over the timetable it explains
    }
    if (tour.index < tour.steps.length - 1) {
      setTour({ ...tour, index: tour.index + 1 })
      return
    }
    finish()
    // back where it started, to pick more festivals (the user, 2026-12-04)
    setParams('manage', { view: 'browse' })
  }, [tour, finish, setParams])

  if (!tour || !step) return null
  const last = tour.index === tour.steps.length - 1
  return {
    step,
    index: tour.index,
    count: tour.steps.length,
    primary: tour.index === 0 ? '추가' : last ? '시작' : '다음',
    next,
    skip: finish,
  }
}
